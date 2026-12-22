# Option D build log: folding the CSM back office into this app

Plan: `~/.claude/plans/temporal-waddling-wave.md` (approved by Jesse 2026-10-16).
This file records progress, decisions and anything the next session must know.

## Decisions (Jesse, 2026-10-16)

- **Option D:** one repo, one session, one database. Each product is defined once (client steps plus the team tasks behind them). No sync.
- **This round stops at a working team board on staging** for Jesse to review. Then go-live.
- **Per-person email login** via Cloudflare Access on an `allconvos.ai` subdomain. Jesse's access code keeps working.
- **Product wording lives as files in GitHub**, changed by asking Claude. Each live client stays pinned to the version they started on.
- **GHL pipeline view and GHL import are dropped for now.** New clients still arrive via `/api/hooks/ghl/provision`.
- **Start clean:** carry over the task lists and team roles only, no CSM client records.
- **Old CSM:** export its database, then take its public address offline.
- **Fin** (`bss-meta`) stays exactly as he is. No team board for him unless Jesse asks.

## Status

### Phase 0: safety and prep

**Done:**
- CSM database exported to `~/Master/_private/backups/csm-dashboard/csm-dashboard-db-2026-10-16.sql` (git-ignored).
  - Checked: 21 clients, 1,252 task rows, 23 events, 9 automatic snapshots, 7 training lessons (placeholders, no videos).
  - No saved "master" task list, so CSM's code files are the source.
- CSM frozen: banner in `csm-dashboard/CLAUDE.md` (commit a0da9c6). The CSM session confirmed it has stopped.
- `npm run check:fin`: baseline proof of Fin's portal (`scripts/fixtures/fin-bss-meta-journey.json`).
- Security batch, **live 2026-10-16** (version b9498d0f, Jesse's OK; previous version a3694869):
  - localhost check by exact hostname;
  - `GET /api/live-scale-bridge`, `GET /api/live-scale-sync` and `POST /api/project-chat` need admin;
  - `/` replaced by a neutral page.
- BSS sync retired, **live 2026-10-16** (same deploy):
  - removed: both pushes, `/api/csm-sync/*`, `lib/csmSync.ts`, and the `CSM_DASHBOARD` binding;
  - `setting()` moved to `lib/settings.ts`.
- Environment-aware deploys: `scripts/deploy-envs.mjs`, `scripts/patch-wrangler.mjs --env staging` and `scripts/d1-migrate.mjs`.
  - The prod config is byte-identical to before (apart from the retired binding).
  - Staging can't touch prod.
- Staging is up: `https://scale-onboarding-portal-staging.jesse-b4e.workers.dev`.
  - Its own D1, built from 0000–0014, with the same tables as prod.
  - Its own R2 bucket.
  - Staging-only `ADMIN_ACCESS_TOKEN` / `PORTAL_HOOK_SECRET`, saved in `.env.staging.local`.

**Waiting on Jesse:**
1. ~~OK to deploy the security batch and the sync retirement to prod.~~ Done 2026-10-16.
2. ~~Switch off CSM's public address.~~ Done 2026-10-17 via the Cloudflare API (workers.dev + previews off; worker and D1 kept; reversible by re-enabling the subdomain).
3. ~~Rotate the Fish Audio key.~~ Jesse: not needed, the key is unused. Then delete the stray `.env.local<key>` file in the repo root.
4. Create a Zero Trust organisation (Free) and turn on Access for the **staging** worker's workers.dev address. Add the team's emails, and copy the AUD tag into `scripts/deploy-envs.mjs`.
5. Move allconvos.ai DNS from Porkbun to Cloudflare. Needed before go-live, not before staging.
6. The team list: names, sign-in emails, roles, admins.

### Phase 1: product files (branch `team-board`)

Done 2026-10-17 (commit 5108957). Product files for Scale (all variants incl. bss-meta) and Respond, BSS (reference, paused) and a Website add-on (draft). 184 team tasks placed behind client steps. `npm run products:check` passes 6/6 (portal journeys generated from the files equal today's exactly). Sheets and the conversion report are in `docs/products/`. **Waiting on Jesse:** the 8 decisions in the conversion report (unplaced tasks, LaunchBay wording, Respond go-live day, ob-crm timing, stage mismatches, brand names, account-name check, person-named roles).

### Phase 2: team board on staging (branch `team-board`)

Built 2026-10-17. See `docs/team-board.md`.

- Migration 0015 (team tables, CREATE only), applied to **staging** only.
- Sign-in: Cloudflare Access token check plus the access code. `npm run check:team-auth`: 19/19.
- APIs under `/api/admin/team/**` and the screens under `/admin`: Board, client board, task drawer, My tasks, Team. The Clients page has a Team board link.
- Behind the `TEAM_BOARD` flag. With it off (prod), every team route is 404 and the Clients page is unchanged (tested).
- Staging deployed (version ce3f7997) with 5 fake clients, one per product, plus a test teammate.
- Protected-path diff vs `main` is empty, and `check:fin` passes.

**Waiting on Jesse:**
1. Review staging.
2. Zero Trust and Access on the staging worker (per-person login).
3. His sign-in email as `OWNER_EMAIL`.
4. The team list.
5. The allconvos.ai DNS move, before go-live.

### Phase 3: the portal reads product files (branch `team-board`)

Built 2026-10-17. **Nothing deployed:** prod and staging are untouched, no remote database was touched. The client portal, the admin and the board now all read each client type's journey from `products/`, through `lib/productRegistry.ts`. No client wording changed. How it works: `docs/products/README.md`.

**Commits:**
1. `0a006b2` C1: freeze every client type's portal (`npm run check:journeys`) before the switch.
2. `43b7a43` C2: shared journey types (`lib/journeyTypes.ts`) and the pure stage builder (`lib/journeyBuild.ts`).
3. `84009ff` C3: product files carry the portal settings; BSS converted into `products/bss`; the registry; `products/index.ts` generated.
4. `15778f4` C4a: server routes and the admin read journeys, days and labels from the registry.
5. `48db4f4` C4b: the client portal reads its journey from the registry; `lib/respondJourney.ts` and `lib/bssJourney.ts` deleted; the old `lib/*` journey files are compat shims for `check:fin` only.
6. `8ff3212` + `ff514d3` C5: custom products (`defineCustomProduct`), drafts behind `PRODUCT_DRAFTS`, the custom-product proof in `products:check`.
7. C6: this log.

**Decisions:**
- **D1 Freeze first, switch later.** Fixtures for 7 client types (meta, google, meta-google, bss-meta, respond, bss, and an unknown type) store outputs: templates, renders, decisions and hashes of server-rendered markup. They were written once in C1 and never re-saved.
- **D2 One answer per client type.** `portalJourneyFor(clientType)` returns plain data; the server passes it as a prop. No `isRespond`/`isBss`/`clientType ===` branches remain, and client components never import `products/`, so the 184 team tasks never reach a browser.
- **D3 BSS converted faithfully** into `products/bss` (paused): client steps, a `bss` variant, each `bss-NNN` task behind its step. One code path, no legacy fallback.
- **D4 Paused:** existing clients keep rendering; never offered in the admin dropdown; the board never starts. The API still accepts the type.
- **D5 `ClientType` is generated from the product files**, so a typo fails `tsc`. Unknown stored types render as before (Scale, channel steps hidden, 30 days).
- **D6 Portal extras live with the product:** product `portal` (wordmark, voice guide, Ask-AI, features) and variant overrides. Anything absent is off; existing types carry today's values verbatim.
- **D7 Step features** (playground, landing preview, receptionist script, non-blocking) are lists of step ids on the product, so step objects (and check:fin's template) stay unchanged.
- **D8 Compat shims:** `lib/journeyEngine.ts`, `onboardingJourney.ts`, `stageGuide.ts`, `askAi.ts`, `stringPlans.ts` stay as thin re-exports because `scripts/check-fin-journey.ts` imports them. That script and its fixture were never edited.
- **D9 One import direction:** `lib/journeyTypes` → `lib/journeyBuild` → `products/**` (types only from lib) → `lib/productRegistry` → shims, server and routes. A static check enforces it.
- **D10 `products/index.ts` is generated** by `npm run products:render` from the folders. A new product is one folder.
- **D11 `defineCustomProduct`** resolves a base plus differences into a plain product at import time, and throws on any mistake.
- **D12 Drafts:** the Worker var `PRODUCT_DRAFTS=1` (staging, or locally in `.dev.vars`) offers draft products in admin and lets their boards start. Prod leaves it unset.
- **D13 Id checks stay union-based** (first id wins), except the form route, which now resolves per client.
- **D14 Still code:** forms, the playground and landing-preview components, the `"landing-page"` slot, `STAGE_ORDER`, interview-audio naming, GHL mapping, incentive and stage-complete copy, the look list.

**Checks (all pass at the end of the phase):**
- `npx tsc --noEmit`.
- `npm run check:fin` (Fin's baseline; `scripts/check-fin-journey.ts` and its fixture unchanged since `983ffb1`).
- `npm run check:journeys`: 7 client types, 618 renders, 413 markup renders; fixtures unchanged since C1. It also cross-checks Fin's `check:fin` baseline.
- `npm run products:check`: six checks: frozen journeys, integrity, custom-product proof, code boundaries, version lock, sheets and index.
- `npm run check:team-auth`.
- `npm run build` succeeds, and no team-task text (e.g. "Accounts - Sandy", "RTDigital Agency Slack", "Merged SOP steps") is in `dist/client`.
- Page and API captures on the local server: C3 against C1 differs only in the bss board rows (below); C4a against C3, and C4b against C4a, are identical, every portal page included.
- The voice generators' `--list` output is identical before and after (9 guide lines, 18 interview lines).
- A manual draft test on the local server: a temporary draft custom product was offered only with `PRODUCT_DRAFTS=1`, its client's portal rendered and its board started. The test client and folder were deleted afterwards.

**Intentional admin-only wording changes (C4a):**
- The theme lock's tooltip now reads "Locked by the product (<label>): always uses <look>".
- The invalid client-type error lists the accepted types from the product files.
- The client-type dropdown fills once the client list loads (its options come from the API).

**Team board change (C3):** `bss` clients (local and staging test clients only) now show their BSS client steps, 42 days and a next step on the Board, instead of 0 steps and 30 days. Their board still can't start; the message is now "BSS Launchpad (custom journey) is paused."

**Notes for the next session:**
- A new product folder with new step ids changes `scripts/fixtures/journeys/_global.json` (the step-id union), even as a draft. Re-save `_global` only as part of the product change Jesse approved. A new live client type must also be added to `CLIENT_TYPES` in `scripts/journeys/contract.ts` before it can be frozen. Both are in `docs/products/README.md` §7 and §9.
- `npm run products:render` now also handles a deleted or renamed product folder: it rewrites the index and removes the old sheet.
- `PRODUCT_DRAFTS: "1"` is in the staging vars (`scripts/deploy-envs.mjs`); it takes effect on the next staging deploy.

**Waiting on Jesse:**
1. Review Phase 3 before it is merged or deployed. A deploy needs the usual package.
2. **Moving Fin onto a custom product** is a separate, approved prod data change: its own deploy package and a `check:journeys -- --write bss-meta --yes-fin` re-save. Nothing here moved him.
3. Existing issues, untouched on purpose (frozen for Fin):
   - the `bss-meta` testing Ask-AI still promises a day-14 test call;
   - the `bd-3` guide URL contains `RT_Digital`;
   - `go.rt-d.com` booking links on `ob-2`, `ts-3`, `pl-1`, `pl-2` and `rsp-014`;
   - `crm.rtdigital.agency` on `ob-crm`.
4. Out of scope, flagged for later:
   - **Portal version pinning.** Only boards are stamped with a product version. A future step is an additive `client_product_pins` table.
   - Product-specific copy in `StageCompleteView` and `IncentiveModal` (possible product settings).
   - The admin forms list is still the union of all products, so a reworded reused id shows the base title in admin.

#### Review fixes for custom products (2026-10-17)

A review of Phase 3 found eight latent problems. None affects a current client: they bite only once a custom product exists, and none does yet. **Nothing deployed; no product, fixture or sheet changed.** Each rule has its own case in the custom-product proof (`products:check`, check 3), and each case was seen to fail with its fix switched off.

**Commits:**
1. `bf981a8` (A, F) The server checks uploads, forms and editable content by step id against every product's steps (first id wins).
   - `defineCustomProduct` throws on a change to `hasUpload`, `hasEditableContent` or `formId` of an inherited step, and on `channels` on added or changed steps and tasks.
   - `products:check` integrity fails when one step id in two products disagrees on those fields, when a custom product's added id exists in another product, or when its `idPrefix` starts another product's ids (`bss-`).
2. `1c2ade5` (B, C) Base variant tweaks and a complete Differences section.
   - A base variant with portal tweaks (`bss-meta`) needs `variantPortal`: `"inherit"` keeps them, cut to the steps and stages kept, with each `portal` key set replacing that key; `"none"` leaves them out.
   - `CustomDerivation` now records what was inherited, owned and dropped, plus stage patches (old → new), role changes and dropped completion links. The sheet's Differences section lists them all, so "anything it doesn't list is the base variant's" is true.
3. `6b49ec9` (D) A new timeline also notes inherited team tasks due outside their stage's new days, and a String Theory plan that no longer matches ("Wording and dates to check", and `products:check` notes).
4. `b73f770` (E) Integrity fails if `lib/productMapping.ts` (GHL) can return a client type that isn't live. Today: `respond` and `meta-google`, both live.
5. `bded8f1` (G) Fin's form questions, upload steps and intro video are frozen only in `_global.json`. `check:journeys -- --write _global` now refuses to change them without `--yes-fin`. Noted in `CLAUDE.md` and README §7 and §9.
6. `e87bdfc` (H) `npm run products:check -- --compare <old> <new>` prints what moving a client between two client types changes. README §9 step 10 makes it part of moving a client.
7. This entry.

**Checks:** `tsc`, `check:fin`, `check:journeys` (618 renders, 413 markup renders, fixtures unchanged), `products:check` 6/6 and `check:team-auth` pass after every commit.

**Flagged, not fixed:** a stage patch can't set `teamOnly`, so re-adding the team-only `support` stage to a custom product would make it a client stage. No product does this.

### BSS custom: Fin's own product, as a draft (branch `team-board`, 2026-10-17)

The first real custom product. Jesse approved it ("go ahead matey"): Fin's side short, every granular team task behind it, automations on hold, drafts kept as drafts. **Fin stays on `bss-meta`.** Moving him is a separate prod change (README §9 step 10).

**What it is** (`products/bss-custom/`, blank base, status `draft`, version `2026-10-17.3`):
- **Spec:** `spec.md`, the BSS handover word for word, with the Stripe ids and billing city redacted (the original stays in the client folder).
- **Fin's side:** 21 client steps over 5 stages (Onboard, map and evaluate days 1-14; Build 8-28; Connect 29-35; Automate and launch 36-42; Partners, webinar and support 43 on, ongoing). Access, questions, content, approvals, calls and tests from spec §4 and the intake form in §5. **All wording is a draft** (`draftCopy` lists all 21).
- **Team side:** 337 tasks. One per row of every table in spec §3, one per message in §3.E, one per tag group, plus the workflow stop rules (D00) and three tasks §4 implies (`bssc-x-…`). 241 sit behind a client step; 96 are team-only by week. Notes keep the spec's columns word for word, with each item's status on 17 Oct. Out-of-scope items (B240, B703, D26, F14, G03, §3.H, §3.J) are listed in one task; the §3.K commitments sit in A22's notes.
- **Generated once** by `scripts/products/import-bss-spec.ts` (kept for provenance; from now on the task file is edited by hand).
- **Portal:** BSS Launchpad name, draft tagline, `groveaurora` (Fin's current look), String Theory with 8 strands. No intro video, voice guide or Ask-AI.

**Commits:**
1. `99bd6c3` the product, its sheet, the import script, `_global` re-saved (only the 21 new step ids, 5 review cards and 1 upload step were added).
2. `58e8ad2` the portal opens one step at a time, so each stage puts what Fin can do now first (access, then the website draft). The no-passwords rule became an Important box on both access steps.
3. `21734d3` button labels on the 14 steps that aren't approvals ("I've sent the invites", "Send my answers"…).
4. This entry.

**Checks after every commit:** `tsc`, `check:fin`, `check:journeys`, `products:check` 6/6, `check:team-auth`.

**Staging** (version `8ec598e2`): client "Demo — BSS custom" (`c49b7f60-…`). Its board started on create: all 337 tasks seeded in one batch (about 115 statements, no D1 limit hit). Portal 200 with the BSS Launchpad name and the new steps; no team notes and no RT Digital in the page. The same demo client exists locally (port 3334, `PRODUCT_DRAFTS=1` in the worktree's `.dev.vars`).

**Known, for Jesse:**
- 38 tasks the spec marks DONE start as To do on a new board (boards can't seed a status). Tick them when Fin's board starts, or ask for a "starts done" field.
- Tasks auto-assign only when one active member covers the role "Jesse Allan". Add yourself on the Team page with that role before Fin's board starts.
- `--compare bss-meta bss-custom`: none of Fin's 25 current steps carry over (new ids), and his current intro video would go.

**Update 2026-10-18 (Jesse's review):**
- The members' area test account moved from the first access step to the onboarding map step (week 8). Version `2026-10-18.1`.
- "Answer a few questions" is now **type or talk**. Fin chooses the guided form (`bss-custom-intake-v1` in `lib/onboardingForm.ts`: 15 questions, one per screen, a "Not sure yet" option on every choice) or a spoken interview (11 questions in the Scale interview's voice). Either one finishes the step, and he can switch at any time. Portal code: a step with both `formId` and `interview` shows the choice first; no other step has both, so `check:journeys` renders are unchanged. `_global` re-saved: only the new form was added. Version `2026-10-18.2`.
- Then the voice option was hidden (Jesse: he'll first rework the ElevenLabs prompt for a free-flowing conversation). The questions are saved as `bssCustomInterview` in `products/bss-custom/client-steps.ts`, and the clips stay in `public/portal/voice/`. Add `interview: bssCustomInterview` back to bring the choice back. Version `2026-10-18.3`.

### Ask Jesse: the client's help panel (branch `team-board`, 2026-10-18)

Jesse asked for a help widget in Fin's portal: ask a question (typed or spoken), get an answer that knows his project, or raise a support request. Plan in `~/.claude/plans/temporal-waddling-wave.md`. Jesse chose a reviewed knowledge pack (not a live Gmail/WhatsApp feed: those hold other clients, pricing and RT Digital), text plus speak-to-type for now, and requests as board tasks.

- **Data:** migration `0016_portal_assistant`, CREATE only (`portal_assistant_packs`, `portal_messages`).
- **Server:**
  - `lib/assistantStore.ts`;
  - portal routes `assistant` (GET history, POST question) and `assistant/requests`;
  - team routes `tasks/[taskId]/reply` and `clients/[id]/assistant`.
- **Model and limits:** `claude-opus-5-5` at low effort, with `fallbacks: "default"` (`@anthropic-ai/sdk` added). 30 questions an hour, 10 requests a day.
- **Portal:** `PortalAssistant.tsx`, shown only when the product sets `portal.features.assistant`. Only `bss-custom` (version `2026-10-18.4`) does, so every frozen journey is unchanged.
- **Board:**
  - support tasks get "Reply to the client";
  - the client board shows the client's chat under Activity;
  - `createCustomTask` takes a category, and `TeamActor.via` gains `"portal"`.
- **Pack:** Fin's draft is in the BSS client folder (`knowledge/fin-assistant-pack.md`), for Jesse's review. It's loaded by `scripts/assistant-pack.mjs`.
- **Verified locally** (phone and desktop):
  - the 404 for products without it;
  - the fallback answer without a key;
  - a request becoming a board task;
  - a team reply in the panel with the unread dot;
  - the rate limit at 30 an hour;
  - a non-support task refusing replies.
- **Not yet verified:** real answers. Staging and local have no `ANTHROPIC_API_KEY` (prod has one).

### Home-screen app for BSS custom (2026-10-18)

Saved to an iPhone's home screen (Safari: Share, Add to Home Screen), Fin's portal now opens full screen with a "BSS" icon.

- **Draft icon:** a white "BSS" on vault-ink, with a purple and BSS-orange glow (`public/portal/icons/bss-launchpad-{180,192,512}.png`).
- **Product setting:** `portal.features.appIcon`. `products:check` fails if an icon file is missing.
- **The page head** gets the icons, the Apple full-screen tags and a per-client manifest (`/api/portal/<token>/manifest`, which opens that client's own link).
- **Scope:** only `bss-custom` (version `2026-10-18.5`). Other products' pages are unchanged; `check:journeys` and a curl of the Scale demo confirm it.

### Customer journey map on "Approve your customer journey" (2026-10-18)

Jesse asked for the three journeys, laid out visually, on Fin's journey approval step, with notes. Built from Fin's brief v6 (sections 7 to 11), his Loom, his email list of 14 Oct, and the spec's workflows and messages.

- **Content** (`products/bss-custom/journey-map.ts`, draft for Jesse):
  - three journeys:
    1. Book a Clarity Call, the main one, covering organic and referral leads;
    2. the weekly webinar;
    3. new client onboarding;
  - "also running" flows and the rules every message follows;
  - 12 items marked "To confirm", each saying where Fin answers it.
- **Display** (`JourneyMap.tsx`): an overview diagram, a flowing line per journey, timelines with a moving marker, branches and "To confirm" boxes. It works on phone and desktop, with reduced motion respected.
- **Notes:** a box per journey, plus "Also running" and "Anything else". They save as he types (hidden form `bss-journey-map-notes-v1`) and travel with his approval to the board.
- **Step changes:**
  - "Approve your customer journey" is now just the map.
  - Findings and the partner plan moved to "Approve your CRM plan and our findings" (they need his systems first), along with their 7 team tasks (A16, A19, A20, A21, B232, B604, C101).
- **Product setting:** `portal.journeyMap`, checked by `products:check`. Version `2026-10-18.12`. Frozen journeys are unchanged; `_global` lost one review card (the journey step).

### Files step takes real files; Meta access dropped for now (2026-10-18)

- **"Send the files for your website"** now takes photos, logos, PDFs, documents, short videos and zips.
  - Several files at once, up to 50.
  - A box for pasting the privacy policy wording.
  - Next is always there, so Fin can carry on without everything.
  - The box stays open after he ticks it, so he can add more later.
- **How:**
  - A step setting, `uploadOptions` (`lib/journeyTypes.ts`).
  - The upload route takes multipart files into R2 (25MB each).
  - Admin downloads come back as the real file type.
  - Steps without it (Scale's CSV lead list) are unchanged; `check:journeys` renders are identical.
- **"Give Jesse access to your other tools"** no longer asks for Meta (Jesse: not for now). Fin's Ask Jesse pack says the same.
- Version `2026-10-18.13`.

### "Send us your contact lists" (2026-10-18)

A new weeks 1-2 step after "Give Jesse access to your other tools".
- **What Fin uploads:** his GoHighLevel export, the list from the app he built, and any other lists. Each is its own CSV or Excel file, so it keeps its source; we combine them and remove duplicates.
- **How the step works:** how-tos for each export, a privacy note, a "which list is which" box, and Next always available. The box stays open afterwards.
- **Board:** team task C901 (export existing contacts) moved behind the step.
- **Uploads** now also take `.xlsx` and `.xls`.
- Version `2026-10-18.14`.

### 30-day journey; Ask Jesse hidden (2026-10-18)

- **Timeline:** compressed from 6 weeks to launch (week 10 for partners) to 30 days.

  | Stage | Days |
  |---|---|
  | Onboard, map and evaluate | 1-7 |
  | Build | 4-16 |
  | Connect | 17-20 |
  | Automate and launch | 21-23 |
  | Partners, webinar and support | 24-30, then support to month 8 |

- **Task dates:** all 321 dated team tasks re-dated with the same proportional map; month-based support starts after day 30.
- **Wording:** stage blurbs no longer quote weeks, and the journey map no longer mentions weeks 7 or 8.
- **String Theory:** 5 weeks, go-live on day 23.
- **Agreement mismatch:** the signed agreement still says about 6 weeks to launch and about 10 weeks for partners. The portal now promises faster.
- **Ask Jesse:** hidden for BSS custom (`features.assistant` removed). The code, routes and Fin's pack stay; the pack still describes the old weeks, so update it before switching the panel back on.
- **Existing boards don't change:** boards already started on staging keep their old dates. A board started from now on gets the new ones.
- Version `2026-10-18.15`.

## Hand-off notes from the CSM session (2026-10-16)

Apply these during the conversion:

1. **RT Digital leaks into BSS Meta.**
   - `scl-104` is client-facing, with the title "Get RT Digital partner access to Meta Business Suite" and the portal title "Add RT Digital as a Partner in your Meta Business Suite".
   - `scl-107`'s internal title also names RT Digital.
   - Reword both when converting. Jesse wants no RT Digital anywhere for BSS.
2. **The service binding woke CSM.** While the portal had the BSS push code and the `CSM_DASHBOARD` binding, any BSS completion woke the CSM worker. That ran its cold-start migrations against its D1. Fixed: the push, the binding and the endpoints are all removed in 923917a (live once deployed).
3. **Task notes.** New CSM clients started with **blank** notes: `seedTemplateTasksForClient` drops template notes unless `useTemplateState` is set. The agreement guidance in `bssTasks.ts` and the "Merged SOP steps" in Scale and Respond only showed on demo clients. Decide on purpose whether product files show template notes to the team. Recommended: yes, as the task's guidance.
4. **BSS roles:** just "Jesse Allan" (plus Unassigned). The Scale and Respond team lists are in their files.
5. **Stale BSS wording:** rename the category "Intake & Kick-off" to "Intake" (bss-002 is retired).
6. **Never built in CSM:**
   - a Scale variant badge;
   - changing a Scale variant after a client is created;
   - a resync after a failed push;
   - removing "[warmly]"-style cues from jessetest's transcript.
7. **Gotchas:**
   - Cloudflare error 1042: worker-to-worker calls need a service binding.
   - A just-deployed change can look unapplied for a few seconds.
   - A client's identity is the portal id, not their name.

- 2026-10-17: Phase 3 (portal reads product files + custom-product tool + review fixes A-H) deployed to **staging** (version 8cb0762f, `PRODUCT_DRAFTS=1`). Every demo client portal, admin and board load (200); admin without the code is 403. Prod untouched.
- 2026-10-17: BSS custom (draft) deployed to **staging** (version 8ec598e2) with the "Demo — BSS custom" client; its board seeded 337 tasks. Prod untouched.

## Fin's holding page (2026-10-18, live)

Jesse asked for Fin's old link to say a new version is coming, while his custom product (`bss-custom`, branch `team-board`) is reviewed.

- `79ff499`: a client whose `journey_state` is `paused` sees "A new version is on its way" (with their first name and brand) instead of their portal. It still records the visit. Active clients are unchanged. The copy is written for Fin ("ready by Sunday night, and this same link will open it").
- Deployed with Jesse's OK: version `669af5da` (was `b9498d0f`). tsc and check:fin passed; the demo portal and Fin's normal portal returned 200 by curl before the data change.
- Data change: Fin's record set to `paused` (1 row). D1 bookmark before it: `00000172-00000000-00005107-c818293b1d9e95aca8dd009cf5d53eed`. By curl, his link now returns the notice. He had opened his link once (17 Oct) and done nothing in it.
- Undo: set his `journey_state` back to `active` (no deploy). Code rollback: `npx wrangler rollback b9498d0f-2f28-4749-a4f0-5daeecf9d251 --name scale-onboarding-portal`.
- ~~**Next:** merge `main` into `team-board` before that branch goes live, so it keeps this page.~~ Done (4180cf6). The page stays in the code for any paused client.

## Fin goes live on BSS custom (2026-10-18, live)

Jesse approved the go-live package ("I'm ready for you to deploy"), plus switching the test client "testfin" too.

**What changed on prod, in order:**
1. D1 bookmark before any change (04:25Z): `00000177-00000000-00005108-fd337082ad04694c228f9fec0c0b52a8`.
2. Migrations 0015 (team board) and 0016 (Ask Jesse), CREATE only: 6 new tables, all empty. No `portal_*` table touched; still 3 clients.
3. Code: `main` fast-forwarded to `team-board` (f4ce0df, 43 commits), deployed as version `384aadb0-e29d-41ed-b9dd-6ec51442367c` (was `669af5da`). `motion-redesign` fast-forwarded too. All three branches are at f4ce0df.
4. Fin's record (04:27:24Z): `bss-meta`, `paused` became `bss-custom`, `active` (1 row). Same link, start date unchanged (19 Oct).
5. "testfin" (04:28:04Z): renamed "Jesse test fin", switched to `bss-custom`, start date set to 19 Oct to match Fin's (1 row).

**Checks before deploying:** tsc, check:fin, check:journeys (8 client types, 699 renders, 472 markup renders), products:check 6/6, check:team-auth. All passed twice: on team-board in the worktree, then on `main` in the main checkout. The three bss-custom portals on staging returned 200. The prod config had no vars (so `TEAM_BOARD`, `TEAM_BOARD_AUTOSEED` and `PRODUCT_DRAFTS` are off), the prod D1, and the prod R2 bucket.

**Verified by curl** (no browser, so no visits recorded for Fin):
- Before the data change: Fin's link still showed the holding page. testfin, JAT, `/portal/demo` and the new icon and phone image returned 200. Admin APIs returned 403 without the code; team APIs returned 404 (flag off).
- After: Fin's link shows the BSS Launchpad portal, with "Bookmark your portal" first and "Day 1 / 30 · on track" (start date tomorrow, no negative days). It has the app icon tags and his own manifest. There's no holding page, no Ask Jesse, no $200 popup and no RT Digital. "Jesse test fin" shows the same. JAT (bss-meta) is unchanged.

**Facts for later:**
- Fin's old bss-meta ticks don't carry over, because the step ids differ. He had done nothing in it.
- His last recorded open is 2026-10-17 23:26Z, two minutes after the holding page went live. It was a real browser, probably Jesse's check, since visits are recorded by the page's script and curl doesn't run it.
- Dates: day 1 is 19 Oct, launch (day 23) is 10 Nov, day 30 is 17 Nov. The signed agreement still says about 6 weeks to launch and about 10 for partners.

**Undo, in this order** (the old code doesn't know bss-custom, so the data goes back first):
1. Put Fin back: `UPDATE portal_clients SET client_type = 'bss-meta', journey_state = 'paused', updated_at = CURRENT_TIMESTAMP WHERE portal_token = '<Fin's token>' AND client_type = 'bss-custom'`. Do the same for "Jesse test fin" (`bss-meta`, `active`).
2. Roll back the code: `npx wrangler rollback 669af5da-d012-491a-ab0f-1106d3e08bd3 --name scale-onboarding-portal`.
3. Only if the database itself is wrong: `npx wrangler d1 time-travel restore scale-onboarding-portal-prod --bookmark=00000177-00000000-00005108-fd337082ad04694c228f9fec0c0b52a8`. This also removes the 6 empty tables and loses anything Fin did since.

**Next:**
- Jesse sends Fin his link with `?welcome=1` on the end (his browser already saw the old welcome).
- ~~Extend the `--yes-fin` guard to cover `bss-custom` and its forms in `_global`.~~ Done the same day (see below).
- Team board on prod: Access on a team hostname, the allconvos.ai DNS move, then `TEAM_BOARD`.
- Ask Jesse: update Fin's pack to the 30-day timeline before switching the panel back on. Alerts by email or WhatsApp, not Slack.
- Retire `bss-meta` (JAT is the last client on it). Tidy the staging demos ("Demo — BSS custom", "Fin Rehearsal").

## The `--yes-fin` guard covers bss-custom (2026-10-18)

Jesse asked for it after the go-live. These are check scripts only: no deploy and no prod data.

- **One list of Fin's types:** `FIN_TYPES` in `scripts/journeys/run.ts`, holding `bss-custom` (live) and `bss-meta` (his rollback, guarded until it's retired).
  - Re-saving either fixture needs `--yes-fin`.
  - So does re-saving `_global` when it would change either type's form questions, upload steps, editable steps, intro video or acceptance.
  - The refusal rule is one pure function, `fixtureWriteRefusal`, used by both the CLI and `writeFixtures`. The test can call it without any chance of writing a fixture.
- **`products:check` (check 3, section G)** proves every refusal for both types, and that `--yes-fin` allows each one. Changes outside Fin's types (Respond's form, the respond fixture) still need no flag. The list itself is pinned, so dropping a type can't quietly drop its proofs.
- **Checked by breaking it on purpose** (temporary edits, restored byte for byte):
  - the `_global` guard skipping bss-custom gave 4 failures (form, upload, editable step, acceptance);
  - the fixture guard removed gave 2 failures;
  - bss-custom dropped from the list was caught by the pin.
- **The real commands:**
  - `check:journeys -- --write bss-custom` and `--write bss-meta` are refused;
  - `--write _global`, with Fin's first intake question temporarily reworded, is refused and names the question.
  - No fixture was written.
- **Still not frozen by check:journeys:**
  - the journey map's wording and the app icon (only the version lock covers them);
  - the journey map notes form (`bss-journey-map-notes-v1`), which nothing freezes.
  - Closing this means adding them to the frozen contract, then one re-save of every fixture, which needs Jesse's OK.

## Team board live in prod (2026-10-18)

Jesse approved the package ("go for it"). **Decision:** no Cloudflare Access or per-person logins yet, because he's the only team member. The board runs on his access code, which counts as `OWNER_EMAIL` (jesse@allconvos.ai). Autoseed stays off until the Scale and Respond task lists are tidied, so new boards don't copy stale LaunchBay tasks.

**In order:**
1. Restore point before any change (05:29Z): `0000017a-00000004-00005108-58ba49c5d0f39f8416075d6a40346d37`.
2. Jesse added as the only team member (`team_members`: jesse@allconvos.ai, admin, role "Jesse Allan"). This came before any board, so their tasks are assigned to him.
3. `43dc849` (prod vars `TEAM_BOARD=1`, `OWNER_EMAIL`) deployed as version `f40cdad5-c6af-4e24-8c70-cff94a29e67f` (was `384aadb0`). tsc and check:fin passed in the main checkout. All five checks had passed on the same commit in the worktree.
4. Jesse started the boards: "Jesse test fin" (05:32Z) and Fin (05:39Z). Each has 337 tasks at bss-custom `2026-10-18.17`, all assigned to him, with him recorded as starter. That proves the access code maps to `OWNER_EMAIL`.
5. Restore point `0000017a-00000010-00005108-eb3dfd9c737a7ffd859624482cf9dbd5`, then Fin's 38 tasks marked done. Those are the ones whose spec notes say "Status on 17 Oct: DONE":
   - 4 onboarding/admin (payment 1, subscription end, welcome email, portal link);
   - 11 website global items;
   - 21 website pages;
   - 1 asset and 1 hosting item.

   Each got a history line "Done before the board started (from the spec)". Result: 38 done and 299 to do. The test board is untouched.

**Rehearsed first, locally, on a throwaway client** (since removed):
- one member, so all 337 tasks were assigned to him;
- the board read "Team tasks 38 / 337";
- running the mark-done SQL twice changed nothing.

**Verified by curl after the deploy:**
- Fin's, Jesse test fin's and JAT's links are unchanged, and `/portal/demo` returns 200.
- The team APIs now return 403 without the code (they returned 404 while the board was off).
- `/admin/board` and `/admin/my-tasks` return 200.

**Undo:** `npx wrangler rollback 384aadb0-e29d-41ed-b9dd-6ec51442367c --name scale-onboarding-portal` switches the board off. The board's data sits unused in its own tables. Fin's portal isn't touched either way.

## 2026-10-25: AT Network live (version 558906f3)

AT Network (Rich Latimer, Martyn Hume Cobbe) went live on prod on 2026-10-25 with Jesse's OK, after a full walkthrough on staging the same day. Branch `at-network` merged into `main` at a92f953; `motion-redesign` and `team-board` fast-forwarded to it.

- **Product `at-network`:** five stages (Sign and start, What we need from you, Website build, Funnel and ads, Final review and handover), 26 client steps, 40-odd team tasks, the Scope and Map (two tracks and a collapsed Phase 2 list), agreement v1 of 25 Oct (the text of agreements.allconvos.ai/at-network, word for word, entity AT Network Pty Ltd), the kickoff booking page (Google Calendar on jesse@allconvos.ai), Martyn's StarMap link, input steps aligned to the agreement's A4 list. Spec: `products/at-network/spec.md`.
- **New shared features, off unless a product sets them:** `features.comms` (Messages: step threads, Approval and Change request kinds, team statuses, overdue flag, CSV/HTML export; tables `portal_comms`, `portal_comms_seen`, migration 0017), `portal.agreement` (signed acceptance as an append-only record with the exact text and SHA-256, printable copy, team-recorded acceptances; table `portal_acceptances`, migration 0018), `features.approvalSteps`, `MilestoneTemplate.pendingContentText`, `JourneyMapJourney.collapsed`, email alerts through Resend (`lib/email.ts`, `lib/alerts.ts`; `EMAIL_API_KEY` secret per environment). Fin's `bss-custom` fixture and `check:fin` are unchanged.
- **Prod:** migrations 0017 and 0018 applied (CREATE only) before the deploy. Previous live version f40cdad5; D1 bookmark before the change `000001ae-00000000-0000510f-16aff70c59cc294b052d4a9239b6724c`. Verified by curl: Fin's portal and "Jesse test fin" return 200 with "BSS Launchpad" and none of the new markup; admin loads.
- **After go-live (Jesse):** create "AT Network" in prod admin with Rich's start date, Start board, record the signed acceptance in the Agreement section, set `EMAIL_API_KEY` on prod (dry-run until then).
- **Plan and status:** `docs/at-network-communications-plan.md`. Playbook: `docs/new-client-product-playbook.md`.

**2026-10-25 (later): agreement v1.1 on prod (version aa5a8859).** Jesse updated the agreement page: late content no longer pauses the timeline (A4, new "Content that isn't ready", A5, B6); handover includes a page template and guide (B7). Portal agreement id `v1.1-2026-10-25`; three portal lines aligned. No acceptances existed. Previous live 45b703fc (the email-key secret change on top of 558906f3); D1 bookmark `000001b0-00000004-0000510f-ee66da32b6ea779c20cb7cf35e256734`. Verified by curl: Rich's portal serves v1.1 with 0 acceptances and is still unopened; Fin's portal unchanged.

**2026-10-27: agreement Version 2 on prod (version 14c629c8).** Rich Latimer signed Version 2 of 26 October on agreements.allconvos.ai on 27 Oct 3:39 pm Sydney (PDF in Jesse's Downloads; page fingerprint 6cfd4c4e…). Launchpad now holds that text word for word (`v2-2026-10-26`, 0 word differences against the PDF). Portal aligned: the two-minute impact-video cut-down and the matching podcast outro are in Phase 1 (map, stinger step, tasks t18, t34, new t45). Fix: team-recorded acceptances always store the product's fixed entity; the admin date field reads local time. Previous live aa5a8859; D1 bookmark `000001b3-00000000-00005111-27f5c58dd5f550c798f7ea90a923f243`. Verified by curl: Rich's portal serves Version 2 with 0 acceptances and is still unopened; Fin's portal unchanged. Next: Jesse records Rich's signature in admin.

**2026-10-27 (later): signing page on prod (version 95c3ab18).** Clients sign on Launchpad's own page (`/sign/<client id>/<code>`, link and Copy button in the board's Agreement section) before getting their portal. Accept records the signature (real IP, position, exact text), ticks step 1, emails the signer a copy (cc `agreement.copyTo`) and alerts Jesse through Resend. Replaces the per-client Vercel agreement pages for future clients; AT Network's signed text and its Vercel page are unchanged. Admin form fields made visible. Previous live 14c629c8; D1 bookmark `000001b7-00000000-00005111-8f1f4038437cc0fe5087b965ca31d835`. Verified by curl: Rich's portal 200 with his v2 acceptance, still unopened; a wrong signing link 404s; Fin's portal shows BSS Launchpad and none of the new markup (`check:fin` passes; the page is 85 bytes larger from new build file names).

**2026-10-28: AT Network update on prod (version 3151ff30).** Foundations VSL (confirmation tick, original files, networking footage, locked edit, one-round review, board tasks, map item); nothing client-facing mentions the two-minute cut (the signed v2 text still does); save-to-phone step optional ("Skip for now": new `optional` flag); Scope and Map trims, Phase 2 in its own block, "We build" tag (`whoLabels`), Home wording, one free month, no ads on Home; signer helper line on the accept form; holding texts now reach the portal (journeyBuild copies `pendingContentText` and `optional`); team email sender (`/send-email`). Previous live 95c3ab18; D1 bookmark `000001bc-00000000-00005112-e31bce6d9a220a281c1df13703a7a503`; no migration. Verified by curl: Rich's portal serves all of it, still unopened, signature intact; Fin's portal unchanged (BSS Launchpad, no AT markup; the "We build" match is his own copy). Handover: `docs/handover-at-network-2026-10-28.md`.

**2026-10-28 (later): AT Network batch on prod (version 61f1ff29), from fa69ad3.** Scope and Map: Homepage wording, plain orange blocks, no Under the hood or draft banner, one cold ad per audience, who decides ad destinations, landing pages A and B (credit card), grouped homepage link pills. Ask Jesse off; Messages is the one place. Approvals only on work sign-offs (site, funnel, final review). Kickoff summary is a confirmation ("That's right"). Simpler Messages panel (no pickers or tabs; name asked once; change request is a link). Previous live 3151ff30; D1 bookmark `000001be-00000000-00005112-d336b28726fcb96c46d938432128e685`; no migration. Verified by curl: Rich's portal serves it, still unopened, v2 signature intact; Fin's portal unchanged (BSS Launchpad, no Messages markup).

**2026-10-28 (evening): AT Network batch on prod (version 8d954469), from 6b6899f.** Academy step names Ben's levels document as received. Removed steps atn-vsl-edit (Jesse edits the Foundations VSL and splices in footage they send) and atn-starmap-link (the StarMap links from the homepage, as on the Scope and Map); tasks atn-t51 removed, atn-t49 and atn-t20 reworded. Sales video scripts step: the four levels in bold (new StepLine: a leading **Name** in a steps line shows bold; no other product uses it), 60 seconds max. Version 2026-10-28.29. Previous live 61f1ff29; D1 bookmark `000001c0-00000000-00005112-8367d531a5fc05a71048b516348d506c`; no migration. Verified by curl: Rich's portal serves it, still unopened, v2 signature intact; Fin's portal unchanged. Outside the portal: the kickoff booking page (Google appointment schedule) now offers one morning and one afternoon window per weekday, 36 hours' notice, 30 days ahead.

**2026-10-28 (late): AT Network levels diagram on prod (version f034e017), from e0cbd42.** `public/portal/at-network/levels.svg` on "Confirm your product package breakdown" (imageUrl), client wording softened from the internal note. Version 2026-10-28.30. Previous live 8d954469; D1 bookmark `000001c1-00000000-00005112-ea656a7502e80f20251947eb896e8717`; no migration. Verified by curl: the image serves, Rich's portal references it, still unopened, v2 signature intact; Fin's portal unchanged.

**2026-10-28 (night): Who's this? on staging (version 90327b77).** AT Network asks once per device which person it is (Rich, Ben, Martyn, Fiona) and stamps ticks, uploads and form submits with the name (`portal_activity`, migration 0019 applied to staging). "Done by" on the step; name and time in the admin checklist. Version 2026-10-28.31. Verified: local tick by Rich and staging tick by Fiona both saved and shown after reload; an unlisted name is ignored. Not on prod: needs migration 0019 on prod first, then the deploy, with Jesse's OK.

**2026-10-28 (night): Who's this? on prod (version 05a1b6cf), from 6f365bd.** Migration 0019 (`portal_activity`, additive) applied to prod first, then the deploy. AT Network asks once per device which person it is (Rich, Ben, Martyn, Fiona); ticks, uploads and form submits carry the name. Version 2026-10-28.31. Previous live f034e017; D1 bookmark `000001c2-00000000-00005112-d1f566ff2e19c0a90845fe95f429c576`. Verified by curl and read-only D1: Rich's portal lists the four people with no ticks yet, still unopened, v2 signature intact; Fin's portal 200, BSS Launchpad, none of the new markup, last opened 22 Oct.

## 2026-10-29: AT Network resources step and VSL note (staging 1d3ef95f)

- New step `atn-resources` ("Your AT resources"), first in "What we need from you": a read-only list of Rich's eight Drive links from WhatsApp (28 Oct), four Foundations testimonials and four shared folders. No upload box: each thing still needed has its own step. New step field `links` (labelled groups), rendered under the step detail.
- `atn-vsl-confirm` now says the VSL is built from Martyn's overview, with a limited splice of a Rich video and networking footage if they have them.
- Team task `atn-t51`. Version 2026-10-29.32. Fixtures re-saved: at-network, and `_global` (one new step id only). All checks pass; Fin's fixtures unchanged.
- Shown on staging Demo 4 (its "Sign and start" steps marked done for the demo).
- Later the same day (staging 3f6492d4, version 2026-10-29.33), at Jesse's ask: tag "Received from Rich · 28 October", play and folder icons, "Opens in Google Drive" under each name, new wording ("Here's what you've sent us so far…"), and an optional "Anything else to share? Paste a Drive link" box with a quiet hint (new step fields `linksSource`, `noteHint`, link `kind`). No upload. Fresh staging demo "Demo 13 - AT fresh" (token sgy1LPeXM8U0yitKaQDg_0M9).
- **Prod 2026-10-29: edeb6737** (previous 05a1b6cf; D1 bookmark 000001c5-00000000-00005112-38e23923306b87ae8f1ac751748cc5ee), with Jesse's OK. No migration. Checked by curl: Rich's portal has the resources step, the tag, the links, the optional box and the VSL splice line; Fin's portal 200, BSS Launchpad, none of the new markup.

## 2026-10-29: AT Network welcome video (staging cde54502)

- Jesse's welcome walkthrough (videoprez take 1, 2:56, 1080p, faststart copy) set as AT's `introVideo`: `/api/media/at-portal-welcome.mp4` (R2 `media/at-portal-welcome.mp4`, staging bucket only so far) with poster `public/portal/media/at-portal-welcome-poster.jpg`. Plays after "Get started"; "Who's this?" comes after it. Version 2026-10-29.34. Fixtures re-saved: at-network, `_global` (the new media entry only). Source file: `~/Master/Side_Projects/videoprez/public/media/at-portal-welcome-take-1.mp4`.
- **Before prod:** upload the same mp4 to `scale-onboarding-portal-uploads/media/at-portal-welcome.mp4`.
- Fresh demo "Demo 15 - AT welcome video" (token RXfBmpukEFaCbcixhH9pLJDm).
- **Swapped the same day (staging e85602b5, version 2026-10-29.35):** the welcome video is the screen walkthrough, never Jesse on camera (videoprez handover `notes/2026-10-29-at-portal-welcome-video-handover.md`). File: `~/Master/Archive/videos/videoprez/2026-10-29-at-portal-welcome.mp4` (2:55, 1920x1044, AAC, faststart copy), served as `/api/media/at-portal-welcome-v2.mp4` (R2 `media/at-portal-welcome-v2.mp4`). New poster from its first second. The camera upload (`media/at-portal-welcome.mp4`) was deleted from staging. Fresh demo "Demo 16 - AT screen welcome" (token 9RkkRFR0bQNtFa18kTBEDm5d).
- **Before prod:** upload that file to `scale-onboarding-portal-uploads/media/at-portal-welcome-v2.mp4`.
- **Prod 2026-10-29: c9bd52f5** (previous edeb6737; D1 bookmark 000001c6-00000000-00005112-7dc45a8dfb66886e1446adf20eedffa0), with Jesse's OK. Video uploaded first to prod R2 `media/at-portal-welcome-v2.mp4` (23,027,002 bytes). Checked by curl: the video streams (206, video/mp4), the poster loads, Rich's portal points to both; Fin's portal 200, BSS Launchpad, no AT video.

## 2026-10-29: automatic client emails (staging 397067a0)

- New product feature `clientEmails` (server side only, `lib/clientEmails.ts`): `to` (everyone who shares the link) and `stageDone` (one email per stage, keyed by stage id; `{portal}` becomes the link). AT Network has it: four addresses, five stage emails (Claude's draft wording, Jesse to approve), Bcc the team, replies to the team.
- **Stage done:** fires when a tick (client complete, form submit, or admin checklist) finishes a stage. Sent once: recorded in `portal_activity` as kind `email`, ref `stage-done:<stage>` (written before sending). No migration.
- **Ready for review:** `alertClientOfContent` (team pastes into a step) now goes to the same people, not just the signer.
- **Safety:** only clients who have signed the agreement get anything (demos never do); on staging (and localhost) every client email goes to the team address, subject `[staging]`, with a line naming who it would go to on prod.
- Not built (Jesse's call later): per-upload thank-yous (four people per file is too much) and overdue nudges.
- Tested on staging Demo 4: untick and re-tick of a "Sign and start" step recorded `stage-done:onboarding` once; re-ticking again sent nothing. Version 2026-10-29.36. Fixtures unchanged (nothing reaches the browser).
- **Prod 2026-10-29: 01fd6e4a** (previous c9bd52f5; D1 bookmark 000001cb-00000000-00005112-3f76c931b75680558a36085328ca9752), with Jesse's OK. No migration. Checked: Rich's portal 200, still unopened; no `email` activity rows yet (Sign and start not finished); the client email list is not in the page (the one AT address in it is the existing signature note).

## 2026-10-30: AT resources: Tribe evaluation video and competitor brief
- "Your AT resources" gained an "Overviews and briefs" group: Rich's Tribe Evaluation video (Drive, 30 Oct, 6 min, AI-made) and his competitor positioning brief (Google Doc, 29 Oct). New link kind `doc` (document icon); `docs.google.com` links also read "Opens in Google Drive". Source tag: "Received from Rich · 28 to 30 October". Version 2026-10-30.38. Notes filed in the AT folder: `2026-10-30-tribe-evaluation-video-transcript.md`, `2026-10-30-competitor-positioning-brief-summary.md`.
- `send-email` route accepts an optional `from` on @allconvos.ai only (used to send the fly-through email as Jesse). Staging only until the next prod deploy; it rode along in this one.
- Staging: 488191ee. **Prod 2026-10-30: 1e36dad2** (previous 01fd6e4a; D1 bookmark 000001db-00000000-00005114-8164763cfa43a4d51a3d94415a745cd6; rollback `npx wrangler rollback 01fd6e4a-22b5-425d-b482-86248fbc3a6a --name scale-onboarding-portal`), with Jesse's OK. No migration. Checks: check:journeys, products:check, check:fin, check:team-auth, tsc all pass. Prod checked by root and demo 200; Rich's link not opened (it records a visit).

## 2026-11-02: AT "Answer our open questions" step (staging 2ed96d44, not on prod)

- New first step in "What we need from you": `atn-open-questions`, five numbered questions from Rich's 31 Oct brief (what is live vs planned, Growth and Legacy dates, networking call rhythm, Give-to-Receive and matching, product screens), one required answer box answered by number, optional screens upload, existing messages for follow-ups. Team task `atn-t52` behind it. Version 2026-11-02.39.
- Left out on purpose: prices and free-month terms (already `atn-prices`), Executive terms (Jesse to confirm; overlaps `atn-exec-copy`), testimonials (in `atn-resources`).
- Fixtures re-saved: `at-network`, and `_global` (two lines, the new step id only; Fin's forms, uploads and video unchanged, no `--yes-fin`). check:journeys, check:fin, products:check, check:team-auth and tsc pass.
- Prod: not deployed. Needs Jesse's OK and a package. Prod is still 1e36dad2.
- **Deployed to prod 2026-11-02 (Jesse's OK): 24173012.** Previous 1e36dad2. D1 bookmark before: `000001dd-00000000-00005117-22580dcfa2257e674e8b7537414d4b0a` (no migration). Rollback: `npx wrangler rollback 1e36dad2-58d9-4076-871a-a282e814c958 --name scale-onboarding-portal`.

## 2026-11-03: AT portal brought up to date with the 2 Nov brief (prod 9104e886, Jesse's OK)

- Jesse: they aren't in the portal and he can't force them, so keep it as the true record ("just make any changes"). Version 2026-11-03.40.
- Changed: tiers replace levels everywhere (picture `levels.svg`, scope map, prices step), free month on Tribe and Academy only, Academy as main door, Growth end of 2027 and Legacy end of 2028 (question removed from `atn-open-questions`, now four), `atn-academy` now asks only for the Growth and Legacy outlines, `atn-scripts` now says Jesse drafts and they send one list, Executive terms added to `atn-exec-copy`, landing pages C and B replace A, B and C, homepage four rounds, outside-Phase-1 items added to the Phase 2 list, kickoff step renamed "Check the brief we build to".
- Left alone on purpose: the signed agreement, and `atn-vsl-confirm` (the wording Rich ticked, still says landing pages A and B). No ticks changed. Timeline day windows unchanged (site review day 26 = 20 Nov): Jesse to decide.
- The brief record: the 2 Nov message went into `atn-kickoff-summary` by a direct D1 insert, because the admin content route emails all four people on AT (`alertClientOfContent`). To update it silently use the same insert or update, or draft then `resolveDraft: publish`; the plain save emails them. The Plan link is not in the portal yet (Jesse, 3 Nov).
- Fixtures re-saved: `at-network`, `_global` (one id moved: `atn-scripts` is now editable). All checks pass. Staging 1d728785 first.
- Prod: 9104e886, previous 24173012. D1 bookmark before: `000001e2-00000000-00005117-156d3b50364023c8f62ccc20c27374dd`. Rollback: `npx wrangler rollback 24173012-f0f6-4e72-bfe8-bdfd1043d45f --name scale-onboarding-portal`.

## 2026-11-03 (later): AT landing page wording corrected (prod da07bfaa)

- The first pass said pages C and B replace A. By 10:48 am Jesse had told the group three ad landing pages are allowed for, and card versus no card isn't settled. Scope map, `atn-review-landing` and `atn-t30` now say that; tier pages are noted as converting on their own. Brief record updated by direct D1 update, no email. Version 2026-11-03.41. Previous 9104e886, D1 bookmark before: `000001e3-00000000-00005118-e17484891f35716fef82a6d1bd343b39`. Rollback: `npx wrangler rollback 9104e886-300e-4fba-a14d-843f332a3e48 --name scale-onboarding-portal`.

## 2026-11-03: AT "Send photos of Rich" step removed (prod 583e303a, Jesse's OK)

- Jesse's call. The stage is now 13 steps. Team task `atn-t06` now points at `atn-resources`: pick photos from Rich's Drive folder. The signed agreement (A4) still lists new photos of Rich and stays unchanged. Version 2026-11-03.42. Fixtures `at-network` and `_global` re-saved (only that step id left `_global`). All checks pass.
- Previous da07bfaa, D1 bookmark before: `000001e4-00000000-00005118-b38f260195af38fe8859e10a03a37f7d`. Rollback: `npx wrangler rollback da07bfaa-73f4-45d2-ba09-e0d913a97714 --name scale-onboarding-portal`.

## 2026-11-05: AT brief marked locked (data only, no deploy, no email)

- Jesse's OK. The `atn-kickoff-summary` content row on prod now says "Status: locked" and has a "LOCKED ON 3 NOV" section quoting Rich's 2:18 pm "structurally you're on the Mark" and Jesse's first pass by Mon 9 Nov. Written by direct D1 update (`wrangler d1 execute --command`; `--file` failed with a Cloudflare auth error and changed nothing). The text before is kept outside the repo; to undo, restore the old status line, which said corrections were due by Wed 4 Nov.

## 2026-11-08: Tiny ROR, the third custom product (staging fe075692)
- New product `products/tiny-ror/` for Luisa (ROR The Journey), client type `tiny-ror`, id prefix `tror-`, blank base, **draft**. Jesse OK'd the step list on 2026-11-08 ("Yes, build it"). Spec: `products/tiny-ror/spec.md` (the Tiny ROR session's brief and Luisa's checklist, word for word).
- 23 client steps over 30 days (9 Nov to about 8 Dec) in five stages: This week, Must-haves before we launch, The offer, Accounts to set up, Photos. Step 1 books a time with Jesse; step 2 is the interview upload (the 25 questions on the step). The child safe policy and consent form are editable-content steps: Jesse pastes his draft, Luisa presses "Looks right". Stripe, Meta and Google steps say never to send a password or key. 24 team tasks; the bookmark step is client-only. Every step is in `draftCopy`.
- Placeholders before prod: step 1 uses Jesse's AT kickoff booking page (45 min) until he makes a one-hour Tiny ROR page; the look is `warm` (a red and cream look needs CSS). Messages and email alerts are off (Luisa is on WhatsApp).
- `tiny-ror` added to `CLIENT_TYPES`; fixtures saved: `tiny-ror` (new) and `_global` (only tror- ids added, checked with `--dump`). at-network and bss-custom unchanged. Checks: products:check, check:journeys, check:fin, check:team-auth, tsc all pass.
- Staging demo "Demo — Tiny ROR" (start 9 Nov, token N_VH5e3188p1hGEUU9ZDZHvK): 200, 23 steps, Tiny ROR name, warm look.
- **Not on prod.** Going live needs Jesse's OK: status live, empty draftCopy, real booking link, version bump, re-save `tiny-ror _global`, deploy package.
- **Prod 2026-11-09: 68d88618** (previous 583e303a; D1 bookmark 000001ec-00000000-0000511d-aff89e598e614d4814e6bd23e9d740b0; rollback `npx wrangler rollback 583e303a-f6f3-49e9-a988-2d62c644e57c --name scale-onboarding-portal`), with Jesse's OK ("Yes, deploy it"). Tiny ROR live: version 2026-11-09.3, status live, draftCopy empty, AT Network's look (`groveaurora`, Jesse's call). Built on top of the `at-network` branch (85e41f8), which is what prod ran. No migration. Checks: products:check, check:journeys, check:fin, check:team-auth, tsc all pass; staging 94febe04 matches. Prod checked by curl: root 200, "Tiny ROR" offered in the admin dropdown; Rich (34 steps) and the other clients unchanged. No client link opened. Still a placeholder: step 1's booking link (Jesse's AT kickoff page). Next: Jesse creates Luisa in prod admin; then record her portal id in `~/Master/Side_Projects/Clients/rorthejourney/CLAUDE.md`.
- **Client created 2026-11-09:** Jesse made "Luisa Allan" (Tiny ROR) in prod admin: client id `09cca9a7-2985-4a4d-a3a6-86ca116c719f`, start 2026-11-09, 23 steps, look groveaurora, not opened yet. Recorded in `~/Master/Side_Projects/Clients/rorthejourney/CLAUDE.md`. No invite sent.

## 2026-11-19: Tiny ROR access steps (staging 97c39ae3, DRAFT, not on prod)
- Jesse asked for access steps (Wix, Porkbun, Facebook, Meta partner) and a review against his plan board (`tiny-ror-plan.jesse-b4e.workers.dev`, 16 Nov). Version 2026-11-19.4, 27 steps (was 23), 28 team tasks. **Claude's draft wording, Jesse to approve. Prod still runs 2026-11-09.3 (68d88618). This commit is on `claude/intelligent-cartwright-339d23` only, not on `at-network`.**
- New steps: `tror-wix` (invite as Admin), `tror-porkbun` (change settings together on a call, no login), `tror-google-listing` (manager on the free listing; replaces `tror-google`, since the plan has no Google Ads), `tror-contact` (phone and email parents see), `tror-brand-files` (optional upload). Stage renamed "Accounts and access".
- Reworded to match the plan board: `tror-interview` (a recorded chat together; upload kept), `tror-tools` (confirm the 16 names on her site), `tror-socials` (fresh Instagram opened together), `tror-meta` (one partner request for page, Instagram and ad account; two-step login; her card), `tror-stripe`, `tror-domain`.
- Open, Jesse to answer: the invite address (assumed jesse@allconvos.ai), his Meta business ID (the step says he'll message it), what sits on Wix and at Porkbun (assumed her current site and its address), whether Porkbun can share access, the booking link on step 1 (still the AT kickoff page), and her start date (9 Nov on prod; the plan's week 1 is 16 Nov).
- Fixtures re-saved: `tiny-ror`, `_global` (tror- ids only). Checks pass: products:check, check:journeys, check:fin, check:team-auth, tsc. Staging demo "Demo — Tiny ROR" shows 27 steps.
- **Prod 2026-11-19: 38452923** (previous 68d88618; D1 bookmark 00000201-00000000-00005127-fca633b52aed476bb658e883268374ef; rollback `npx wrangler rollback 68d88618-1212-4555-a63f-8983359e2e34 --name scale-onboarding-portal`), with Jesse's OK ("Yes, deploy it"). Tiny ROR version 2026-11-19.5: wording approved ("Yes, prep prod"), staging 65c9cacb. No migration. Prod checked by the admin API: root 200; Luisa Allan 0 of 27, never opened; Rich and Ben still 34 steps. No client link opened. The open questions above still stand; her link is not sent.

## 2026-11-19: Tiny ROR: Wix to Porkbun, new web address, Claude interview (staging, version 2026-11-19.7)
- Jesse: Luisa is moving her web address and hosting from Wix to Porkbun, and buying a new web address for Tiny ROR. `tror-porkbun` replaced by `tror-porkbun-account` (she opens her own account) and `tror-domain-move` (the transfer, together on a call). `tror-domain` now says the new address is bought in her Porkbun account. `tror-wix` says the site moves to Porkbun. 28 steps, 29 team tasks.
- Jesse: she does the interview with Claude, on her own. `tror-interview` is now "Your interview with Claude": she pastes Jesse's message into Claude, then uploads or links what Claude writes out. The message is `~/Master/Side_Projects/Clients/rorthejourney/tiny-ror/luisa-interview-prompt.md`.
- Invite address confirmed: jesse@allconvos.ai. Still open: Jesse's Meta business ID (today), the booking link on step 1, and whether Porkbun sells .com.au.
- **Prod data, Jesse's instruction:** Luisa's `start_date` moved from 2026-11-09 to 2026-11-23 (one row, `portal_clients`, bookmark before: 00000203-00000000-00005127-03a4982840f0ac285fb33efe96df1abd). Her portal reads day 1 of 30.
- Fixtures re-saved: `tiny-ror`, `_global` (tror- ids only). All checks pass.
- **Prod 2026-11-19: 0e432a50** (previous 38452923; D1 bookmark 00000204-00000000-00005127-9da267214ceb6c46506ae4ebdef27bbb; rollback `npx wrangler rollback 38452923-557f-4604-8748-2ff9c9169c4d --name scale-onboarding-portal`), with Jesse's OK ("Yes, deploy it"). Tiny ROR 2026-11-19.7, staging 47aaef62. No migration. The first upload failed with a Cloudflare authentication error (code 10000); the retry went through. Checked by the admin API: root 200; Luisa Allan 0 of 28, day 1, never opened; Rich and Ben still 34 steps. No client link opened.

## 2026-11-19: Tiny ROR: steps reordered by lead time (staging 6b9ac605, DRAFT, not on prod)
- Brief relayed from the Launchpad session (Jesse: run the be-ambitious prompt here). Version 2026-11-19.8, 33 steps (was 28), 34 team tasks. **Claude's draft: staging only. Prod still runs 2026-11-19.7 (0e432a50). On `claude/intelligent-cartwright-339d23` only, not `at-network`.**
- The schedule, with sources: `~/Master/Side_Projects/Clients/rorthejourney/tiny-ror/notes/2026-11-19-launch-access-schedule.md`. It works back from the first ad (9 Dec, day 17 from her 23 Nov start); go or no-go check 2 Dec. NSW Term 1 2027 starts Wed 3 Feb (the plan page says about 29 Jan).
- Stages reordered: Start here; Accounts and access (now second, days 1-7); Must-haves; The offer and your approvals; Photos, and later. She can open any step in any order: nothing in the portal locks a step.
- New steps: `tror-fb-2step`, `tror-meta-account`, `tror-meta-card` (Meta split into one action each), `tror-quiz-approve`, `tror-ads-approve` (editable content, her yes). `tror-domain-move` is last and marked "later": it is not on the launch path and Wix disconnects the site when the address leaves.
- Every access task's notes now say how Jesse can tell it is done from his own side.
- Phone check at 375px on staging: all 33 steps load with nothing off-screen. Not done: Meta's own flows on a phone (no test account), the test booking and test quiz (the Tiny ROR workspace does not exist yet).
- Fixtures re-saved: `tiny-ror`, `_global` (tror- ids only). All checks pass.
- **Same day, version 2026-11-19.9 (staging 1e0800bf, still draft, not on prod):** Jesse wants the Claude interview spoken, in the Claude app's voice mode, not dictation ("needs to be voice and seamless"; relayed by the Launchpad session). `tror-interview` now says: paste the message, tap the sound-wave button beside the microphone, talk; at the end close voice mode and type "write it out", then share the link. The message she pastes (`rorthejourney/tiny-ror/luisa-interview-prompt.md`) is rewritten for voice. Claude's help page says the words of a voice chat are saved in the chat (support.claude.com/en/articles/11101966-use-voice-mode). Not tested end to end. Fixture re-saved: `tiny-ror`. All checks pass.
- **Prod 2026-11-19: ffab21e2** (previous 0e432a50; D1 bookmark 00000207-00000000-00005127-87724d2e15232544faee79da43b2fb05; rollback `npx wrangler rollback 0e432a50-34a2-46f2-9344-af526cf16962 --name scale-onboarding-portal`), with Jesse's OK ("Yes, deploy it"). Tiny ROR 2026-11-19.10 (reorder by lead time, Meta split, quiz and ads approval steps, voice-mode interview), wording approved ("Yes, prep prod"), staging 89c43b4b. No migration. Checked by the admin API: root 200; Luisa Allan 0 of 33, day 1, never opened; Rich and Ben still 34 steps. No client link opened.

## 2026-11-19: Tiny ROR: no booking step (version 2026-11-19.11, staging bd08f807)
- Jesse: "she doesn't book with me... it should be a self interview with Claude". `tror-book` removed; `tror-interview` is step 1. 32 steps. Task `tror-t01` kept as team-only. The AT kickoff booking link is gone from the product. Fixtures re-saved: `tiny-ror`, `_global` (tror- ids only). All checks pass.
- **Version 2026-11-19.12 (staging d79ff16e, draft, not on prod):** Jesse asked whether the interview could run without him and WhatsApp. `tror-interview` now has a "Start your interview" button (`guideUrl`): it opens `claude.ai/new?q=` with the interview message already typed in (`products/tiny-ror/interview-prompt.ts`, the same text as Part 2 of `luisa-interview-prompt.md`). Not confirmed: that the link carries the message into the Claude phone app, not just the website. Jesse is testing. Fixture re-saved: `tiny-ror`. All checks pass.
- **Prod 2026-11-19: 6cba9b85** (previous ffab21e2; D1 bookmark 0000020a-00000000-00005127-bf28458d14d641dc333227784108126e; rollback `npx wrangler rollback ffab21e2-5eb7-4f81-9b20-cb92d0585d87 --name scale-onboarding-portal`), with Jesse's OK ("yes deploy", after testing the button himself on staging d79ff16e). Tiny ROR 2026-11-19.12: no booking step, interview with Claude is step 1 with the "Start your interview" button. No migration. Checked by the admin API: root 200; Luisa Allan 0 of 32, day 1, never opened; Rich and Ben still 34 steps. No client link opened. Jesse asked for her link and a WhatsApp note; he sends them himself.
- **Version 2026-11-19.13 (staging e922fe81, not on prod yet):** Jesse: the ending is "almost the most important thing". The interview message now ends with a spoken line (tap the X to close voice mode, type "write it out") and, after the written interview, four numbered steps under "Last step: send it to Jesse" (share button, copy link, paste into portal step 1, message Jesse), with a copy-and-paste fallback. `tror-interview` shows the same two closing steps and an Important box: don't skip the last step. Same text in `rorthejourney/tiny-ror/luisa-interview-prompt.md`. Not tested end to end; Jesse is testing the ending on the staging demo (say "wrap up" after one question). Fixture re-saved: `tiny-ror`. All checks pass.
- **Prod 2026-11-19: 55584364** (previous 6cba9b85; D1 bookmark 0000020f-00000000-00005128-0e5e41b7a28c102001a20f8b181d88a2; rollback `npx wrangler rollback 6cba9b85-5325-4897-9dbd-28ecf12f5da1 --name scale-onboarding-portal`), with Jesse's OK ("Yes, deploy it"). Tiny ROR 2026-11-19.13: the interview ending spelled out. No migration. Checked by the admin API: root 200; Luisa Allan 0 of 32; Rich and Ben still 34 steps. **Luisa's portal was first opened at 2026-11-18T23:41Z (19 Nov, about 10:41 am on Jesse's clock), before this deploy:** if she pressed Start before it, her chat has the earlier, shorter ending.

## Fence Refresh (Aaron King): live on prod 2026-12-11

Product `fence-refresh` (`products/fence-refresh/`): Scale's Google journey (ads, quote landing page, GoHighLevel CRM, AI receptionist, Tag Manager and GA4), 30 days for Christmas and New Year, an unpaid 90-day trial (`spec.md`). Texts and emails: `products/fence-refresh/automations.md`. No signed agreement: Aaron's "yes" on WhatsApp (`agreement.ts` kept, unused).
- **Prod 2026-12-11: d5533722** (version 2026-12-11.3, commit e1376e7; previous 5e00c14d; D1 bookmark 00000270-00000000-0000513e-4e3ddd428560b072c41b7c841c07a9b5; rollback `npx wrangler rollback 5e00c14d-9734-472a-aab3-46a75f0b5d2b --name scale-onboarding-portal`). Staging 9ad72f2f. No migration.
- Still to do (Jesse): add Aaron in prod admin (start date = kickoff), send the link, Start board; set up GoHighLevel; a new Google booking page for him.

## 2026-12-22: Fence Refresh 2026-12-22.6 (prod b63ffb92, Jesse: "Yes, deploy")

Full audit of Aaron's portal: 6 checking agents, then every step opened at phone size. Details in `products/fence-refresh/spec.md`.
Matched to Tiny ROR and AT Network: no voice interview, `groveaurora` look, bookmark first. New opt-in feature `hideDayCount`
(Fence Refresh only; every other client type's fixture is unchanged). Rollback: d5533722 (2026-12-11.3). No fence-refresh client on prod at deploy time.
Shared by all portals, not changed, needs Jesse's OK: the page doesn't scroll to the top between steps, and "Approve & continue"
runs past the card on a phone (`ClientPortalExperience.tsx`).

## 2026-12-22: Fence Refresh 2026-12-22.9 (prod 3ed2677f, Jesse: "You can put the question about the area")

One form question added ("Where do you want your ads to show?", required) and two team-task wordings. Aaron King was added on prod the same
day by Jesse (start 22 Dec), board started on .6 (71 tasks). Previous b63ffb92; bookmark `0000027e-00000000-00005149-13db32ae0b61e65170fc15cb1cc64b67`;
rollback `npx wrangler rollback b63ffb92-90fb-46fd-913a-0c79074fd022 --name scale-onboarding-portal`.

## 2026-12-22: Fence Refresh 2026-12-22.10 (prod b011b5e0, Jesse approved the wording and the deploy)

`frf-ads` is now "Invite us to your Google Ads account": Aaron invites jesse@allconvos.ai as an Admin user, because Jesse has no manager account.
Team tasks scl-132 and scl-309 changed to match, in the product and on Aaron's live board (2 rows in `team_tasks`). Previous 3ed2677f;
bookmark `00000280-00000000-00005149-003c964a947fc58f0064325bc631911e`; rollback `npx wrangler rollback 3ed2677f-557f-460f-a57c-a0f435134a4a --name scale-onboarding-portal`.

## 2026-12-22: Fence Refresh 2026-12-22.11 (prod 183459ef, Jesse approved the wording and the deploy)

`frf-ads` is back to the .9 link request, because Jesse now has a manager account (Cat Reflexes, 274-081-1593, under jesse@allconvos.ai).
One line added: "Already sent it to Jesse by email? Just pop it in again here." Tasks scl-132 (now with the manager account in its note) and
scl-309 put back too, in the product and on Aaron's live board (2 rows). Previous b011b5e0; bookmark
`00000283-00000000-00005149-d06130b4f3a7367a30a19938877a2c91`; rollback `npx wrangler rollback b011b5e0-7f16-48ed-9a31-3803dc8c9994 --name scale-onboarding-portal`.
