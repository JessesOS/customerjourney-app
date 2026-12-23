// Fence Refresh (Aaron King): the team side. What this product removes from,
// changes in and adds to Scale's Google tasks. Jesse runs it alone, so every
// task is his (index.ts re-roles the inherited ones).
// Sources: spec.md (trial terms), ~/Master/Side_Projects/Clients/fencerefresh/ads-plan.md
// (campaign and tracking) and ./automations.md (texts and emails).

import type { TeamTask } from "../types";

export const ROLE = "Jesse Allan";

/**
 * Scale tasks this trial doesn't need:
 * LaunchBay, Slack, Zapier and billing admin (the portal and the board replace them; Jesse has no Slack),
 * the Upwork keyword milestone (Jesse does it),
 * fees and the 9-month exit protocol (an unpaid 90-day trial; frf-t70 replaces it).
 */
export const removedTasks = [
  "scl-001", "scl-005", "scl-009", "scl-015", "scl-026", "scl-028", "scl-043",
  "scl-149", "scl-264", "scl-276", "scl-292",
  "scl-294", "scl-295", "scl-296", "scl-297", "scl-298", "scl-299", "scl-300", "scl-301", "scl-302",
  "scl-303", "scl-304", "scl-305", "scl-306", "scl-307",
  // 22 Dec 2026: Scale's cloned funnel and chat bot (frf-t10, frf-t44 and frf-a00 are the real ones), a repeat of frf-t02, and agency admin.
  "scl-152", "scl-158", "scl-168", "scl-176", "scl-181", "scl-183", "scl-189", "scl-192", "scl-197", "scl-206", "scl-280", "scl-282", "scl-286",
];

/** Inherited tasks reworded for the trial (role changes are added in index.ts). */
export const changedTasks: Record<string, Partial<Omit<TeamTask, "id">>> = {
  "scl-019": { title: "WhatsApp Aaron his portal link and a time for the kickoff call; send the calendar invite" },
  "scl-023": { title: "Kickoff call: walk through his portal, then connect Google Ads, the Business Profile, Tag Manager and GA4" },
  "scl-036": { title: "Explain the trial: timeline, how a job from the ads is counted, the Monday lead check", notes: "Ads live mid January, then a 90-day trial from that day. No program or software fees: Jesse covers GoHighLevel." },
  "scl-038": { step: "frf-app", title: "Check Aaron has the LeadConnector app, signed in, with notifications on" },
  "scl-040": {
    title: "Have Aaron connect his calendar to the CRM",
    notes: "Then in Settings > Calendars > Connections: his job calendar is the linked calendar and also a conflict calendar. Put a test job in it and check that slot can't be booked.",
  },
  "scl-041": { step: "frf-customers", title: "Chase Aaron for his list of past customers and old quotes" },
  "scl-047": { step: "frf-gbp", title: "Chase Aaron to add you as a manager on his Google Business Profile" },
  "scl-048": { step: "frf-form", title: "Chase Aaron for domain (fencerefresh.au) access, for the quote page address" },
  "scl-309": { step: "frf-ads", stage: "onboarding", due: "Days 1-3", title: "Chase Aaron for his Google Ads Customer ID, then to accept the link request" },
  "scl-132": {
    step: "frf-ads", stage: "onboarding", due: "Days 1-3", title: "Send the link request from the allconvos.ai manager account, then WhatsApp Aaron to accept it",
    notes: "Use the Customer ID in his frf-ads step. The account stays his: never create one from the manager account. Manager account: Cat Reflexes, 274-081-1593 (sign in as jesse@allconvos.ai).",
  },
  "scl-144": { due: "Days 3-10", title: "Write the keyword list, paste it into Aaron's bd-g3 step, then message him", notes: "First draft ready to paste: products/fence-refresh/keywords-step.md (from the two lists he emailed on 13 Dec 2026)." },
  "scl-211": { title: "Weekly update to Aaron during the build (WhatsApp or a call)" },
  "scl-212": { title: "Call the number yourself and test the AI receptionist before Aaron does" },
  "scl-218": { title: "Check Aaron's app and calendar are connected", notes: "He can tick the calendar step without connecting it, so read his note and check." },
  "scl-224": { title: "Have Aaron phone his AI receptionist and try to stump it" },
  "scl-228": { title: "Fix what Aaron's test turned up" },
  "scl-231": { title: "Message Aaron a time for the go-live call, send the invite, paste the call link into his gl-1 step" },
  "scl-232": {
    title: "Pre-call: check the automations are on and check the ad budget",
    notes: "A1 to A10 and A12 on, A11 off. GoHighLevel wallet on Jesse's card with auto-recharge; no rebilling to Aaron. Ads at A$20 a day.",
  },
  "scl-240": { title: "Open the go-live call" },
  "scl-242": { title: "Walk Aaron through the app: contacts, calls, missed calls, texts" },
  "scl-249": { title: "Show a real enquiry coming in: call summary, instant text, AI receptionist" },
  "scl-258": { title: "Set Aaron's usage standards: answer new leads fast, Monday lead check", notes: "No fees to mention: it's a free trial and Jesse covers GoHighLevel." },
  "scl-260": { title: "After the call: WhatsApp Aaron the recording and a short how-to" },
  "scl-271": { title: "Monday report to Aaron: spend, clicks, calls, forms, jobs won, cost per job" },
  "scl-278": { title: "Message Aaron a time, then run the week 1 check-in" },
  "scl-279": { title: "Message Aaron a time, then run the week 2 check-in" },
  "scl-308": { title: "Ask Aaron for a testimonial" },
};

const t = (
  id: string, title: string, stage: TeamTask["stage"], category: string, step: string | undefined,
  due: string, notes = "", dependencies: string[] = [],
): TeamTask => ({ id, title, notes, stage, category, step, role: ROLE, priority: "normal", due, dependencies });

const AUTOMATIONS = "products/fence-refresh/automations.md";
const ADS = "~/Master/Side_Projects/Clients/fencerefresh/ads-plan.md";

/** New tasks, in board order (added after the inherited ones). */
export const addedTasks: TeamTask[] = [
  // ── Start ──
  t("frf-t02", "Send Aaron his GoHighLevel invite (his sub-account was made 8 Dec, no invite sent)", "onboarding", "Trial start", "ob-crm", "Days 1-2",
    `Jesse covers GoHighLevel for now (22 Dec 2026): tell Aaron, he asked on 11 Dec. Put Jesse's card on the sub-account so texts, calls and emails can go out. Give him limited access: contacts, conversations, opportunities, calendars. Our own automations, not a Scale snapshot: ${AUTOMATIONS}.`),
  t("frf-t03", "Sort Aaron's photos into before-and-after pairs for the site, the page and the ads", "onboarding", "Trial start", "frf-photos", "Days 1-5"),
  t("frf-t04", "Accept the Business Profile invite; tidy photos, services, service area and review link", "build", "Google Business Profile", "frf-gbp", "Days 3-7",
    "Then link it to Google Ads so his address and stars show on the ads. Done when: the profile shows under Linked accounts in Google Ads."),
  // ── Quote landing page (the website is optional, Jesse 11 Dec 2026) ──
  t("frf-t09", "Write the landing page copy, paste it into Aaron's bd-g2 step, then message him", "build", "Landing page", "bd-g2", "Days 3-7"),
  t("frf-t10", "Build the quote landing page: phone first, tap to call, one version per keyword group", "build", "Landing page", "frf-site", "Days 5-14",
    "Timber, Colorbond, staining and suburb versions: headline and photos match the search. Quote form, thank-you page and his reviews. Separate from his website."),
  t("frf-t12", "Paste the preview link into Aaron's landing page step; make his changes; publish", "build", "Landing page", "frf-site", "Days 10-16",
    "Message him when it's there. Publish on its own address (a subdomain); leave his website's domain settings alone.", ["frf-t10"]),
  // ── Ads (ads-plan.md) ──
  t("frf-t20", "Check Google's promo credit for new accounts on the day the account opens", "build", "Google Ads", "frf-ads", "Days 3-5",
    "It pays out up to 35 days after. Never bill through your own account: Aaron's card, Aaron's account."),
  t("frf-t21", "Build the Search campaign: Search only; Search Partners, Display, AI Max, broad match, auto assets and auto-apply all off", "build", "Google Ads", "frf-go", "Days 5-12",
    `Maximise Clicks, max CPC about A$6 to A$8, A$20 a day. ${ADS} section 2.`),
  t("frf-t22", "Set locations: presence only, the area Aaron gave in his form", "build", "Google Ads", "frf-go", "Days 5-12",
    "Start with a radius from Maroochydore, then cut the suburbs he won't drive to (his note on bd-g3)."),
  t("frf-t23", "Write the ads (12 to 15 headlines, 4 descriptions per ad group) and the add-ons", "build", "Google Ads", "frf-go", "Days 5-12",
    "Three ad groups: timber, Colorbond, staining and restoration. Add-ons: call, location, 4 sitelinks, callouts, fence images. Paste the ads into Aaron's frf-go step.",
    ["frf-t21"]),
  t("frf-t24", "Add the negative keyword list", "build", "Google Ads", "frf-go", "Days 5-12", `${ADS} section 2. Keep "colorbond" and "pool fence".`, ["frf-t21"]),
  // ── Tracking ──
  t("frf-t29", "On the kickoff call: create Aaron's Tag Manager container and GA4 property in his Google account; he adds you as admin", "onboarding", "Tracking", "frf-tracking", "Days 1-3",
    "He owns both. Link GA4 to his Google Ads afterwards."),
  t("frf-t30", "Install Google Tag Manager, the Google tag and GA4 on the quote landing page", "build", "Tracking", "frf-tracking", "Days 8-12", "", ["frf-t10", "frf-t29"]),
  t("frf-t31", "Set up conversions: form (thank-you page), ad calls 60 s+, forwarding number on the site, phone taps; enhanced conversions on", "build", "Tracking", undefined, "Days 8-12",
    "", ["frf-t30"]),
  // ── CRM and automations (automations.md) ──
  t("frf-t40", "Set up the pipeline and fields: source, first contact date, new customer?, won?, job value", "build", "CRM", "ob-crm", "Days 3-7",
    `${AUTOMATIONS}, "The CRM".`, ["frf-t02"]),
  t("frf-t41", "Import Aaron's past customers and tag them \"past customer\"", "build", "CRM", "frf-customers", "Days 3-7", "", ["frf-t40"]),
  t("frf-t42", "Get Jesse's OK on the automations map, then paste the texts and emails into Aaron's step and message him", "build", "CRM", "frf-messages", "Days 3-7",
    `${AUTOMATIONS}. All wording is Claude's draft until Jesse and then Aaron approve it. Swap or remove every {placeholder} before pasting.`),
  t("frf-t45", "Paste what the AI receptionist says and asks into Aaron's step and message him", "build", "CRM", "frf-questions", "Days 3-7",
    `${AUTOMATIONS}, A0.`),
  t("frf-t44", "Set up the phone number: a new local number, or Aaron's missed calls sent on to it", "build", "CRM", undefined, "Days 3-10",
    "Jesse to choose. A new number also shows which calls came from the ads. Needs his proof of address from the form.", ["frf-t02"]),
  t("frf-a00", "Build A0: the AI receptionist (voice)", "build", "Automations", undefined, "Days 8-16", AUTOMATIONS, ["frf-t44", "frf-t45"]),
  t("frf-t43", "Send the site form and ad calls into the CRM with their source", "build", "CRM", undefined, "Days 8-12", "", ["frf-t40", "frf-t31"]),
  t("frf-a01", "Build A1: new lead alert to Aaron (text and email)", "build", "Automations", undefined, "Days 8-12", AUTOMATIONS, ["frf-t42", "frf-t43"]),
  t("frf-a02", "Build A2: instant reply to a form lead (text and email)", "build", "Automations", undefined, "Days 8-12", AUTOMATIONS, ["frf-t42", "frf-t43"]),
  t("frf-a03", "Build A3: missed-call text-back", "build", "Automations", undefined, "Days 8-12", AUTOMATIONS, ["frf-t42"]),
  t("frf-a04", "Build A4: no-reply follow-up (day 1, 3, 7), stops on reply or booking", "build", "Automations", undefined, "Days 8-12", AUTOMATIONS, ["frf-t42"]),
  t("frf-a05", "Build A5: quote visit booked (text and email)", "build", "Automations", undefined, "Days 8-12", AUTOMATIONS, ["frf-t42"]),
  t("frf-a06", "Build A6: quote visit reminders (day before, 2 hours before)", "build", "Automations", undefined, "Days 8-12", AUTOMATIONS, ["frf-t42"]),
  t("frf-a07", "Build A7: quote follow-up (day 2, 5, 10), stops on Won or Lost", "build", "Automations", undefined, "Days 8-12", AUTOMATIONS, ["frf-t42"]),
  t("frf-a08", "Build A8: job booked (text and email)", "build", "Automations", undefined, "Days 8-12", AUTOMATIONS, ["frf-t42"]),
  t("frf-a09", "Build A9: day-before job reminder", "build", "Automations", undefined, "Days 8-12", AUTOMATIONS, ["frf-t42"]),
  t("frf-a10", "Build A10: review request (day 1 text, day 4 email)", "build", "Automations", undefined, "Days 8-12", AUTOMATIONS, ["frf-t42", "frf-t04"]),
  t("frf-a11", "A11 past-customer offer: build only if Jesse says so", "build", "Automations", undefined, "Days 8-12",
    `${AUTOMATIONS}. Promotional: consent and "Reply STOP" needed (Spam Act).`, ["frf-t41"]),
  t("frf-a12", "Build A12: Monday lead check text to Aaron", "build", "Automations", undefined, "Days 8-12", AUTOMATIONS, ["frf-t40"]),
  // ── Testing ──
  t("frf-t31a", "Switch on the automations: A0 to A10 and A12 (not A11)", "testing", "Automations", "frf-test", "Day 27",
    "Before Aaron's test, or his test sends nothing.", ["frf-a00", "frf-a01", "frf-a02", "frf-a03"]),
  t("frf-t32", "Check Aaron's test form and call: in the CRM with the source, the right texts sent, counted in Google Ads", "testing", "Tracking", "frf-test", "Days 27-29",
    "Then delete the TEST contact so it doesn't count.", ["frf-t31", "frf-t43", "frf-t31a"]),
  t("frf-t33", "Paste the ads into Aaron's step and message him; switch them on at the go-live call once he says go", "testing", "Google Ads", "frf-go", "Days 27-29",
    "Day 1 of the 90-day trial is the day the ads go live. Note the date in fencerefresh/STATUS.md.", ["frf-t23", "frf-t24", "frf-t32"]),
  // ── After launch ──
  t("frf-t60", "Monday: search terms report, add negatives, check spend, calls and forms", "post-launch", "Google Ads", undefined, "Post Go-Live / Weekly"),
  t("frf-t61", "Check Aaron marked last week's leads; chase if not", "post-launch", "CRM", "frf-leads", "Post Go-Live / Weekly"),
  t("frf-t62", "Monthly: count new jobs won from the ads and send the invoice", "post-launch", "Trial", undefined, "Post Go-Live / Weekly",
    "What counts: spec.md section 1. Per job by its value (Jesse's email, 11 Dec 2026): under A$1,000 is A$20; A$1,000 to 2,000 is A$50; A$2,000 to 3,500 is A$100; over A$3,500 is A$150 (agreed by email, 22 Dec 2026). No charge if there were no leads, or if the jobs didn't leave Aaron ahead once the ad spend is covered (Jesse, 11 Dec 2026)."),
  t("frf-t63", "Switch bidding to Maximise Conversions after 15 to 30 recorded leads; review the budget at day 30", "post-launch", "Google Ads", undefined, "Post Go-Live / Weekly"),
  t("frf-t64", "Send won jobs back to Google Ads (Data Manager) after month one", "post-launch", "Google Ads", undefined, "Post Go-Live / Weekly"),
  t("frf-t65", "Day 30 and day 60 check-ins with Aaron (either side can stop)", "post-launch", "Trial", undefined, "Post Go-Live / Weekly"),
  t("frf-t66", "Message Aaron a time, then the day 90 review: the numbers, then stop, a monthly fee, or more", "post-launch", "Trial", "frf-review", "Post Go-Live / Weekly",
    "Decide the landing page handover first (spec.md, Still open)."),
  // ── If he stops ──
  t("frf-t70", "If Aaron wants to stop: pause the ads, confirm in writing, hand back access", "support", "Trial end", undefined, "As needed",
    "He keeps the ad account, the Business Profile, Tag Manager, GA4 and the data. The landing page: agree then."),
];
