# Automatic client emails

The portal sends these itself, through Resend. No GoHighLevel, no Zapier. Wording and settings live in the product's
`portal.features.clientEmails` (`products/types.ts`). Fence Refresh: `products/fence-refresh/emails.ts`.

| Email | To | What sets it off |
|---|---|---|
| Step finished (`teamOnStep`) | Jesse | The client ticks a step or submits a form. Once per step. The team's own ticks don't count. |
| Stopping point (`stepsDone`) | Client | Every listed step is done. Once. |
| Stage finished (`stageDone`) | Client | Every step in the stage is done, whoever ticked the last one. Once. |
| Reminder (`nudge`) | Client | A daily timer finds them quiet for `quietDays`. One per text, then it stops for good. |

- **How it knows:** each tick saves to the database, and the same code then checks what's finished and sends
  (`lib/clientEmails.ts`). The reminder runs from the Worker's own timer (`crons` in `scripts/deploy-envs.mjs`,
  `scheduled` in `worker/index.ts`), weekdays at 10 am Brisbane, through `/api/hooks/nudges`. The rule is `lib/nudgeRule.ts`.
- **Who gets it:** `clientId` locks a product's emails to one client record on prod, so a demo of the same product never
  emails the real person. Without it, only a client who signed the agreement gets email (AT Network).
- **Staging:** every email goes to the team inbox, marked `[staging]`, and there is no timer.
- **What was sent:** `portal_activity`, kind `email`. That row is also what stops a second send. It's written before the
  send, so an email Resend refuses is not tried again.
- **Checks:** `npm run check:client-emails`. To test a reminder on staging, POST `/api/hooks/nudges` with the
  `x-portal-hook-secret` header and `{"now":"2027-01-04T00:00:05Z","clientId":"<id>"}`. Prod ignores both values.
- **Pause someone's reminders:** set their journey to paused, but that also shows them the holding page.
- Replies go to the `from` address (Jesse), on allconvos.ai only.
