import { and, eq, like } from "drizzle-orm";
import { getDb } from "@/db";
import { portalActivity } from "@/db/schema";
import { latestSignerEmail } from "@/lib/agreementStore";
import { EMAIL_KIND } from "@/lib/activityStore";
import { sendEmail, teamEmail, type EmailResult } from "@/lib/email";
import { getCompletedMilestoneIds, getLastActivityAt, listPortalClients } from "@/lib/portalClientStore";
import { lockedRecipients, nudgeDue } from "@/lib/nudgeRule";
import { clientEmailsFor, portalJourneyFor } from "@/lib/productRegistry";

// Automatic emails to a client's people (AT Network first, Jesse 2026-10-29):
// "stage done" once per stage, and who hears about something new to look at.
// Who: the product's clientEmails.to, but only for a client who has signed the
// agreement, or the one client record named in clientEmails.clientId (a demo
// never emails anyone). On staging every client email goes
// to the team instead, marked with who it would have gone to. Nothing throws.

type Client = { id: string; name: string; clientType: string; portalToken: string };

const isStaging = (origin: string) => /staging|localhost|127\.0\.0\.1/.test(new URL(origin).hostname);

export function portalLink(origin: string, client: Client, stepId?: string) {
  return `${origin}/portal/${client.portalToken}${stepId ? `?task=${stepId}` : ""}`;
}

/** Who a client email goes to. Products without clientEmails: the signer only (the old rule). */
export async function clientRecipients(origin: string, client: Client): Promise<{ to: string[]; bcc: string[]; staging: boolean } | null> {
  const emails = clientEmailsFor(client.clientType);
  const listed = emails?.to ?? [];
  if (emails?.clientId) {
    if (isStaging(origin)) return { to: [teamEmail()], bcc: [], staging: true };
    const locked = lockedRecipients(emails, client.id);
    return locked ? { to: locked, bcc: [teamEmail()], staging: false } : null;
  }
  const signer = await latestSignerEmail(client.id);
  if (!signer) return null;
  const to = listed.length ? listed : [signer];
  if (isStaging(origin)) return { to: [teamEmail()], bcc: [], staging: true };
  return { to, bcc: listed.length ? [teamEmail()] : [], staging: false };
}

/** Sends to the client's people (see clientRecipients). */
export async function sendToClient(origin: string, client: Client, subject: string, text: string): Promise<EmailResult> {
  const r = await clientRecipients(origin, client);
  if (!r) return "skipped";
  const would = r.staging ? `[Staging: on prod this goes to ${(clientEmailsFor(client.clientType)?.to ?? ["the signer"]).join(", ")}]\n\n` : "";
  return sendEmail({ from: clientEmailsFor(client.clientType)?.from, to: r.to[0], extraTo: r.to.slice(1), bcc: r.bcc, subject: r.staging ? `[staging] ${subject}` : subject, text: would + text, replyTo: teamEmail() });
}

async function alreadySent(clientId: string, ref: string): Promise<boolean> {
  try {
    const row = await getDb().select({ id: portalActivity.id }).from(portalActivity)
      .where(and(eq(portalActivity.clientId, clientId), eq(portalActivity.kind, EMAIL_KIND), eq(portalActivity.ref, ref))).limit(1);
    return row.length > 0;
  } catch {
    return true; // No activity table: don't risk sending twice.
  }
}

async function markSent(clientId: string, ref: string) {
  await getDb().insert(portalActivity).values({ clientId, kind: EMAIL_KIND, ref, person: "system", createdAt: new Date().toISOString() });
}

/** The client finished a step in their portal: tell the team, once per step. */
export async function emailTeamOfStep(origin: string, client: Client, stepId: string): Promise<EmailResult> {
  try {
    if (!clientEmailsFor(client.clientType)?.teamOnStep) return "skipped";
    if (!(await clientRecipients(origin, client))) return "skipped"; // A demo on prod stays silent.
    const ref = `team-step:${stepId}`;
    if (await alreadySent(client.id, ref)) return "skipped";
    await markSent(client.id, ref);
    const steps = portalJourneyFor(client.clientType).stages.flatMap((s) => s.milestones);
    const done = await getCompletedMilestoneIds(client.id);
    const title = steps.find((m) => m.id === stepId)?.title ?? stepId;
    return await sendEmail({
      to: teamEmail(),
      subject: `${isStaging(origin) ? "[staging] " : ""}${client.name} finished "${title}"`,
      text: `${client.name} just finished "${title}" in their portal. That's ${steps.filter((m) => done.has(m.id)).length} of ${steps.length} steps done.\n\nSee it on their board: ${origin}/admin/clients/${client.id}/board`,
    });
  } catch (error) {
    console.error("team step email failed:", error);
    return "failed";
  }
}

/** A step was just ticked: if that reached one of the product's stopping points, send its email (once). */
async function emailIfStepsDone(origin: string, client: Client, stepId: string): Promise<EmailResult> {
  try {
    const point = clientEmailsFor(client.clientType)?.stepsDone?.find((p) => p.steps.includes(stepId));
    if (!point) return "skipped";
    const done = await getCompletedMilestoneIds(client.id);
    if (!point.steps.every((id) => done.has(id))) return "skipped";
    const ref = `steps-done:${point.ref}`;
    if (await alreadySent(client.id, ref) || !(await clientRecipients(origin, client))) return "skipped";
    await markSent(client.id, ref);
    return await sendToClient(origin, client, point.subject, point.text.replaceAll("{portal}", portalLink(origin, client)));
  } catch (error) {
    console.error("stopping point email failed:", error);
    return "failed";
  }
}

/** The daily run (worker/index.ts, scheduled): a reminder to each client who has gone quiet. Says what it did for each. */
export async function sendNudges(origin: string, now: number, onlyClient?: string): Promise<{ client: string; outcome: string }[]> {
  const out: { client: string; outcome: string }[] = [];
  for (const client of await listPortalClients()) {
    if (onlyClient && client.id !== onlyClient) continue;
    const rule = clientEmailsFor(client.clientType)?.nudge;
    if (!rule) continue;
    try {
      if (!(await clientRecipients(origin, client))) { out.push({ client: client.id, outcome: "not the client these emails are for" }); continue; }
      const sent = await getDb().select({ at: portalActivity.createdAt }).from(portalActivity)
        .where(and(eq(portalActivity.clientId, client.id), eq(portalActivity.kind, EMAIL_KIND), like(portalActivity.ref, "nudge:%")));
      const due = nudgeDue(rule, { now, journeyState: client.journeyState, completed: await getCompletedMilestoneIds(client.id), lastActivityAt: await getLastActivityAt(client.id), sentAt: sent.map((r) => r.at) });
      if ("skip" in due) { out.push({ client: client.id, outcome: due.skip }); continue; }
      const steps = portalJourneyFor(client.clientType).stages.flatMap((s) => s.milestones);
      const list = due.open.map((id) => `- ${steps.find((m) => m.id === id)?.title ?? id}`).join("\n");
      await getDb().insert(portalActivity).values({ clientId: client.id, kind: EMAIL_KIND, ref: `nudge:${due.send + 1}`, person: "system", createdAt: new Date(now).toISOString() });
      const text = rule.texts[due.send].replaceAll("{steps}", list).replaceAll("{portal}", portalLink(origin, client));
      out.push({ client: client.id, outcome: `reminder ${due.send + 1}: ${await sendToClient(origin, client, rule.subject, text)}` });
    } catch (error) {
      console.error("nudge failed:", error);
      out.push({ client: client.id, outcome: "failed" });
    }
  }
  return out;
}

/** A step was just ticked: if that finished its stage, send the stage's email (once). */
export async function emailIfStageDone(origin: string, client: Client, stepId: string): Promise<EmailResult> {
  await emailIfStepsDone(origin, client, stepId);
  try {
    const messages = clientEmailsFor(client.clientType)?.stageDone;
    if (!messages) return "skipped";
    const stage = portalJourneyFor(client.clientType).stages.find((s) => s.milestones.some((m) => m.id === stepId));
    const message = stage && messages[stage.id];
    if (!stage || !message) return "skipped";
    const done = await getCompletedMilestoneIds(client.id);
    if (!stage.milestones.every((m) => done.has(m.id))) return "skipped";
    const ref = `stage-done:${stage.id}`;
    if (await alreadySent(client.id, ref)) return "skipped";
    if (!(await clientRecipients(origin, client))) return "skipped";
    await markSent(client.id, ref); // Before sending: two ticks at once must not send twice.
    const link = portalLink(origin, client);
    return await sendToClient(origin, client, message.subject, message.text.replaceAll("{portal}", link));
  } catch (error) {
    console.error("stage email failed:", error);
    return "failed";
  }
}
