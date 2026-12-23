import { getPortalClientByToken, markMilestoneComplete } from "@/lib/portalClientStore";
import { allMilestoneTemplates } from "@/lib/allJourneys";
import { recordStepApproval } from "@/lib/commsStore";
import { alertTeamOfSignoff } from "@/lib/alerts";
import { portalJourneyFor } from "@/lib/productRegistry";
import { recordActivity } from "@/lib/activityStore";
import { emailIfStageDone, emailTeamOfStep } from "@/lib/clientEmails";

const validMilestoneIds = new Set(allMilestoneTemplates.map((m) => m.id));

export async function POST(request: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;

  try {
    const client = await getPortalClientByToken(token);
    if (!client) {
      return Response.json({ ok: false, error: "Unknown portal token." }, { status: 404 });
    }

    const body = (await request.json()) as { milestoneId?: string; note?: string };
    const milestoneId = body.milestoneId;

    if (!milestoneId || !validMilestoneIds.has(milestoneId)) {
      return Response.json({ ok: false, error: "Unknown milestone id." }, { status: 400 });
    }

    // 12,000 characters, so a spoken interview transcript (ob-0) is not cut short.
    const note = typeof body.note === "string" ? body.note.trim().slice(0, 12000) : undefined;
    await markMilestoneComplete(client.id, milestoneId, note);
    await recordActivity(request, client, "tick", milestoneId);
    // A sign-off step: the typed name becomes an Approval record on the step's thread (AT Network first).
    if (note) {
      await recordStepApproval(client, milestoneId, note);
      if (portalJourneyFor(client.clientType).approvalSteps?.includes(milestoneId)) {
        await alertTeamOfSignoff(new URL(request.url).origin, client, milestoneId, note.split("\n")[0].slice(0, 80));
      }
    }
    await emailTeamOfStep(new URL(request.url).origin, client, milestoneId);
    await emailIfStageDone(new URL(request.url).origin, client, milestoneId);

    return Response.json({ ok: true });
  } catch (error) {
    return Response.json(
      { ok: false, error: error instanceof Error ? error.message : "Could not save milestone completion." },
      { status: 500 },
    );
  }
}
