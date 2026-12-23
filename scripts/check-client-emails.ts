/**
 * Proof of when client reminders go out, and that every product's automatic
 * emails only name real steps and stages.
 *
 *   npm run check:client-emails
 */
import { lockedRecipients, nudgeDue } from "../lib/nudgeRule";
import { acceptedClientTypes, clientEmailsFor, portalJourneyFor } from "../lib/productRegistry";

let bad = 0;
const t = (name: string, ok: boolean, extra = "") => { if (!ok) { bad++; console.log("FAIL", name, extra); } };

for (const type of acceptedClientTypes({ drafts: true })) {
  const e = clientEmailsFor(type);
  if (!e) continue;
  const stages = portalJourneyFor(type).stages;
  const steps = new Set(stages.flatMap((s) => s.milestones.map((m) => m.id)));
  for (const id of Object.keys(e.stageDone ?? {})) t(`${type}: stage ${id} exists`, stages.some((s) => s.id === id && s.milestones.length > 0));
  for (const id of [...(e.stepsDone ?? []).flatMap((p) => p.steps), ...(e.nudge?.steps ?? [])]) t(`${type}: step ${id} exists`, steps.has(id));
  if (e.from) t(`${type}: sender is on allconvos.ai`, /<[^<>@\s]+@allconvos\.ai>$/.test(e.from));
  const words = [...Object.values(e.stageDone ?? {}), ...(e.stepsDone ?? [])].map((m) => m.subject + m.text).concat(e.nudge ? [e.nudge.subject, ...e.nudge.texts] : []);
  for (const w of words) t(`${type}: no prices, no RT Digital`, !/\$\d|RT Digital/i.test(w), w.slice(0, 60));
  t(`${type}: emails never reach the browser`, !JSON.stringify(portalJourneyFor(type)).includes(e.to[0]));
}

const frf = clientEmailsFor("fence-refresh");
t("Aaron gets his own", lockedRecipients(frf!, "c0fe1930-17f0-4d69-8803-c47163541f30")?.join() === "refresh@fencerefresh.au");
t("a demo of his portal gets nothing", lockedRecipients(frf!, "some-demo-client") === null);

const rule = frf?.nudge;
if (!rule) throw new Error("fence-refresh has no nudge");
const at = (s: string) => Date.parse(s);
const base = { journeyState: "active", completed: new Set<string>(), lastActivityAt: null, sentAt: [] as string[] };
const run = (o: Partial<Parameters<typeof nudgeDue>[1]> & { now: number }) => nudgeDue(rule, { ...base, ...o });
const sends = (r: ReturnType<typeof run>) => ("send" in r ? r.send : -1);
const jan4 = "2027-01-04T00:00:05Z";
t("nothing over the break", sends(run({ now: at("2026-12-31T00:00:00Z") })) === -1);
t("first one on 4 January", sends(run({ now: at(jan4) })) === 0);
t("not if he was active yesterday", sends(run({ now: at(jan4), lastActivityAt: "2027-01-03 05:00:00" })) === -1);
t("not the next day", sends(run({ now: at("2027-01-05T00:00:05Z"), sentAt: [jan4] })) === -1);
t("second after three quiet days", sends(run({ now: at("2027-01-07T00:00:01Z"), sentAt: [jan4] })) === 1);
t("never a fourth", sends(run({ now: at("2027-03-01T00:00:00Z"), sentAt: [jan4, "2027-01-07T00:00:00Z", "2027-01-11T00:00:00Z"] })) === -1);
t("stops once those steps are done", sends(run({ now: at(jan4), completed: new Set(rule.steps) })) === -1);
t("paused clients are left alone", sends(run({ now: at(jan4), journeyState: "paused" })) === -1);
const one = run({ now: at(jan4), completed: new Set(rule.steps.slice(1)) });
t("only lists what's open", "open" in one && one.open.join() === rule.steps[0]);

console.log(bad ? `${bad} FAILED` : "PASS check:client-emails");
process.exit(bad ? 1 : 0);
