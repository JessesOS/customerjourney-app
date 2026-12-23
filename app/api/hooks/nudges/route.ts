import { sendNudges } from "@/lib/clientEmails";
import { setting } from "@/lib/settings";

/**
 * The daily reminder run. Called by the Worker's own cron (worker/index.ts),
 * with the hook secret. On staging only, a test may pass { now, clientId } to
 * pretend it's another day; prod ignores both.
 */
export async function POST(request: Request) {
  const secret = setting("PORTAL_HOOK_SECRET");
  if (!secret) return Response.json({ ok: false, error: "Not configured." }, { status: 503 });
  if (request.headers.get("x-portal-hook-secret") !== secret) return Response.json({ ok: false, error: "Forbidden" }, { status: 401 });
  const url = new URL(request.url);
  let now = Date.now();
  let only: string | undefined;
  if (/staging|localhost|127\.0\.0\.1/.test(url.hostname)) {
    const b = (await request.json().catch(() => ({}))) as { now?: unknown; clientId?: unknown };
    if (typeof b.now === "string" && !Number.isNaN(Date.parse(b.now))) now = Date.parse(b.now);
    if (typeof b.clientId === "string") only = b.clientId;
  }
  return Response.json({ ok: true, results: await sendNudges(url.origin, now, only) });
}
