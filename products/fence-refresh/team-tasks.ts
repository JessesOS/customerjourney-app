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
  "scl-001", "scl-005", "scl-009", "scl-015", "scl-018", "scl-019a", "scl-026", "scl-028", "scl-043",
  "scl-149", "scl-264", "scl-276", "scl-292",
  "scl-294", "scl-295", "scl-296", "scl-297", "scl-298", "scl-299", "scl-300", "scl-301", "scl-302",
  "scl-303", "scl-304", "scl-305", "scl-306", "scl-307",
];

/** Inherited tasks reworded for the trial (role changes are added in index.ts). */
export const changedTasks: Record<string, Partial<Omit<TeamTask, "id">>> = {
  "scl-036": { title: "Explain the trial: timeline, how a job from the ads is counted, the Monday lead check" },
  "scl-040": { title: "Have Aaron connect his calendar and set up the CRM's payment mechanism (for texts and emails)" },
  "scl-047": { step: "frf-gbp", title: "Chase Aaron to add you as a manager on his Google Business Profile" },
  "scl-048": { title: "Chase Aaron for domain (fencerefresh.au) and website builder access" },
  "scl-211": { title: "Weekly update to Aaron during the build (here in the portal, or a call)" },
  "scl-231": { title: "Schedule the Go-Live Call for day 14 (or 3 days later if big changes are needed)" },
  "scl-232": { title: "Pre-call: switch on the automations (A1 to A12) and check the ad budget" },
  "scl-258": { title: "Set Aaron's usage standards: answer new leads fast, Monday lead check" },
  "scl-271": { title: "Monday report to Aaron: spend, clicks, calls, forms, jobs won, cost per job" },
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
  t("frf-t01", "Send Aaron the signing link, before his portal link", "onboarding", "Trial start", "frf-agreement", "Day 1",
    "On his board, Agreement section: copy the signing link (/sign/<client id>/<code>). Accepting it ticks frf-agreement and emails him a copy. Test it on staging first with a demo client and your own email."),
  t("frf-t02", "Get GoHighLevel (the 50% off offer) and open Aaron's sub-account", "onboarding", "Trial start", "ob-crm", "Days 1-2",
    `GoHighLevel, like Scale (Jesse, 5 Dec 2026), unless the 50% off isn't there: then we build our own CRM, and ob-crm, ob-4 and the AI receptionist steps change. Our own automations, not a Scale snapshot: ${AUTOMATIONS}.`),
  t("frf-t03", "Sort Aaron's photos into before-and-after pairs for the site, the page and the ads", "onboarding", "Trial start", "frf-photos", "Days 1-5"),
  t("frf-t04", "Accept the Business Profile invite; tidy photos, services, service area and review link", "build", "Google Business Profile", "frf-gbp", "Days 3-7",
    "Then link it to Google Ads so his address and stars show on the ads. Done when: the profile shows under Linked accounts in Google Ads."),
  // ── Website ──
  t("frf-t10", "Rebuild the site in the new look: home, service pages, projects, about, contact", "build", "Website", "frf-site", "Days 3-10",
    "Don't reuse the current site's look (Jesse, 3 Dec). Never touch the live site until Aaron approves."),
  t("frf-t11", "Fix the current site's leftovers in the rebuild", "build", "Website", "frf-site", "Days 3-10",
    "The \"Enquire Online\" button to a theme demo, the project page named kitchen-plumbing, reviews repeated three times, \"Ready Refresh\" in the footer."),
  t("frf-t12", "Paste the preview link into Aaron's website step; make his changes; publish on fencerefresh.au", "build", "Website", "frf-site", "Days 10-12",
    "", ["frf-t10", "frf-t11"]),
  // ── Ads (ads-plan.md) ──
  t("frf-t20", "Check Google's promo credit for new accounts on the day the account opens", "build", "Google Ads", "bd-g1", "Days 3-5",
    "It pays out up to 35 days after. Never bill through your own account: Aaron's card, Aaron's account."),
  t("frf-t21", "Build the Search campaign: Search only; Search Partners, Display, AI Max, broad match, auto assets and auto-apply all off", "build", "Google Ads", "frf-go", "Days 5-12",
    `Maximise Clicks, max CPC about A$6 to A$8, the daily budget in the agreement. ${ADS} section 2.`),
  t("frf-t22", "Set locations: presence only, the Sunshine Coast suburbs Aaron services", "build", "Google Ads", "frf-go", "Days 5-12",
    "Start with a radius from Maroochydore, then cut the suburbs he won't drive to (his note on bd-g3)."),
  t("frf-t23", "Write the ads (12 to 15 headlines, 4 descriptions per ad group) and the add-ons", "build", "Google Ads", "frf-go", "Days 5-12",
    "Three ad groups: timber, Colorbond, staining and restoration. Add-ons: call, location, 4 sitelinks, callouts, fence images. Paste the ads into Aaron's frf-go step.",
    ["frf-t21"]),
  t("frf-t24", "Add the negative keyword list", "build", "Google Ads", "frf-go", "Days 5-12", `${ADS} section 2. Keep "colorbond" and "pool fence".`, ["frf-t21"]),
  // ── Tracking ──
  t("frf-t30", "Install Google Tag Manager and the Google tag on the new site", "build", "Tracking", undefined, "Days 8-12", "", ["frf-t10"]),
  t("frf-t31", "Set up conversions: form (thank-you page), ad calls 60 s+, forwarding number on the site, phone taps; enhanced conversions on", "build", "Tracking", undefined, "Days 8-12",
    "", ["frf-t30"]),
  // ── CRM and automations (automations.md) ──
  t("frf-t40", "Set up the pipeline and fields: source, first contact date, new customer?, won?, job value", "build", "CRM", "ob-crm", "Days 3-7",
    `${AUTOMATIONS}, "The CRM".`, ["frf-t02"]),
  t("frf-t41", "Import Aaron's past customers and tag them \"past customer\"", "build", "CRM", "ob-7", "Days 3-7", "", ["frf-t40"]),
  t("frf-t42", "Get Jesse's OK on the automations map, then paste the texts and emails into Aaron's ob-5 step", "onboarding", "CRM", "ob-5", "Days 1-2",
    `${AUTOMATIONS}. All wording is Claude's draft until Jesse and then Aaron approve it.`),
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
  t("frf-t32", "Check Aaron's test form and call: in the CRM with the source, the right texts sent, counted in Google Ads", "testing", "Tracking", "frf-test", "Day 13",
    "Then delete the TEST contact so it doesn't count.", ["frf-t31", "frf-t43", "frf-a01", "frf-a02", "frf-a03"]),
  t("frf-t33", "Paste the ads into Aaron's step; switch them on when he says go", "testing", "Google Ads", "frf-go", "Day 13",
    "Day 1 of the 90-day trial is the day the ads go live. Note the date in fencerefresh/STATUS.md.", ["frf-t23", "frf-t24", "frf-t32"]),
  // ── After launch ──
  t("frf-t60", "Monday: search terms report, add negatives, check spend, calls and forms", "post-launch", "Google Ads", undefined, "Post Go-Live / Weekly"),
  t("frf-t61", "Check Aaron marked last week's leads; chase if not", "post-launch", "CRM", "frf-leads", "Post Go-Live / Weekly"),
  t("frf-t62", "Monthly: count new jobs won from the ads and send the invoice", "post-launch", "Trial", undefined, "Post Go-Live / Weekly",
    "What counts: spec.md section 1. Rate and terms: the agreement."),
  t("frf-t63", "Switch bidding to Maximise Conversions after 15 to 30 recorded leads; review the budget at day 30", "post-launch", "Google Ads", undefined, "Post Go-Live / Weekly"),
  t("frf-t64", "Send won jobs back to Google Ads (Data Manager) after month one", "post-launch", "Google Ads", undefined, "Post Go-Live / Weekly"),
  t("frf-t65", "Day 30 and day 60 check-ins with Aaron (either side can stop)", "post-launch", "Trial", undefined, "Post Go-Live / Weekly"),
  t("frf-t66", "Day 90 review: the numbers, then stop, a monthly fee, or more", "post-launch", "Trial", "frf-review", "Post Go-Live / Weekly",
    "Decide the website handover first (spec.md, Still open)."),
  // ── If he stops ──
  t("frf-t70", "If Aaron wants to stop: pause the ads, confirm in writing, hand back access", "support", "Trial end", undefined, "As needed",
    "He keeps the ad account, the Business Profile and the data. The website and page: whatever the agreement says."),
];
