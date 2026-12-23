import type { ClientEmails } from "@/products/types";

// Who may be emailed and when a reminder is due. Pure, so scripts/check-client-emails.ts can prove it.

type Nudge = NonNullable<ClientEmails["nudge"]>;
const DAY = 86_400_000;

/** D1 stamps are UTC, as "2026-12-22 02:42:25" or ISO. */
export function stampMs(s: string | null | undefined): number {
  if (!s) return 0;
  const ms = Date.parse(s.includes("T") ? s : `${s.replace(" ", "T")}Z`);
  return Number.isNaN(ms) ? 0 : ms;
}

export type NudgeState = {
  now: number;
  journeyState: string;
  completed: ReadonlySet<string>;
  /** Their last tick, form save or upload. */
  lastActivityAt: string | null;
  /** When each earlier reminder went out. */
  sentAt: string[];
};

/** Which reminder to send now (0 = the first) and the steps still open, or why not. */
export function nudgeDue(rule: Nudge, s: NudgeState): { send: number; open: string[] } | { skip: string } {
  if (s.journeyState !== "active") return { skip: `journey is ${s.journeyState}` };
  if (s.now < Date.parse(rule.from)) return { skip: `not before ${rule.from}` };
  const open = rule.steps.filter((id) => !s.completed.has(id));
  if (!open.length) return { skip: "nothing left to remind about" };
  if (s.sentAt.length >= rule.texts.length) return { skip: "all reminders sent" };
  const last = Math.max(stampMs(s.lastActivityAt), ...s.sentAt.map(stampMs));
  // An hour's grace, so a daily run doesn't slip a day.
  if (s.now - last < rule.quietDays * DAY - 3_600_000) return { skip: "active or reminded recently" };
  return { send: s.sentAt.length, open };
}

/** A product whose emails are locked to one client record: who gets them on prod. Anyone else of that type gets nothing. */
export function lockedRecipients(emails: Pick<ClientEmails, "to" | "clientId">, clientId: string): string[] | null {
  return emails.clientId && clientId === emails.clientId && emails.to.length ? emails.to : null;
}
