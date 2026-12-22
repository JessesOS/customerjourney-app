// Fence Refresh (Aaron King): a Google Ads trial built from Scale's Google
// journey (landing page, website, CRM, texts and emails). Drafted 5 Dec 2026; set live 11 Dec 2026 (prod deploy needs Jesse's OK).
//
// Jesse: "It'll be like the Google Ads Scale product ... full Google landing
// page, maybe website, CRM. Need to map out the automations, emails, texting."
// Terms: ./spec.md. Texts and emails: ./automations.md.
//
// Jesse, 5 Dec 2026: GoHighLevel like Scale (if the 50% off offer holds, else
// we build our own CRM), our own automations, an AI receptionist, the agreement
// on the signing page, 14 days to go-live.
//
// Differences from Scale Google: 14 days, no social accounts, no fees or
// 9-month exit terms (an unpaid 90-day trial), Jesse alone on every task, plus
// the Business Profile, Tag Manager and GA4, photos, the quote landing page, a test enquiry,
// Aaron's "go", the Monday lead check and the day 90 review.
//
// 11 Dec 2026 (Jesse): no signed agreement, a "yes" on WhatsApp instead (agreement.ts kept, unused);
// the website is optional, so frf-site is now the quote landing page; no film day; Tag Manager and GA4
// set up on the kickoff call (frf-tracking); kickoff call next week, live in January.
//
// 11 Dec 2026 (Jesse, "happy for you to build it out"): ob-crm logs in at GoHighLevel's own page,
// not Scale's RT Digital one. 30 days, not 14: Christmas and New Year fall in the build (Jesse, 11 Dec).

import { defineCustomProduct } from "../custom";
import { parseDueDays } from "../helpers";
import { scale } from "../scale";
import type { StageId } from "../types";
import { fenceRefreshAddedSteps, fenceRefreshChangedSteps } from "./client-steps";
import { addedTasks, changedTasks, removedTasks, ROLE } from "./team-tasks";

/** ob-6c (payment): Jesse covers GoHighLevel for now (22 Dec 2026).
 * ob-0 (voice interview): out, as in Tiny ROR and AT Network. The rest are replaced by frf- steps (22 Dec 2026); their tasks move across in ./team-tasks. */
const removedSteps = ["ob-0", "ob-1", "ob-3", "ob-4", "ob-5", "ob-6b", "ob-6c", "ob-7", "bd-g1"];

/** 30 days to go-live (Jesse, 11 Dec 2026: Christmas and New Year; was 14). */
const DAYS: Partial<Record<StageId, [number, number]>> = {
  onboarding: [1, 3], build: [3, 26], testing: [27, 29], "go-live": [30, 30], "post-launch": [31, 31], support: [31, 31],
};

/** An inherited task whose due window falls outside its stage's new days gets the stage's days. */
function redate(stage: StageId, due: string): string | undefined {
  const days = parseDueDays(due);
  const range = DAYS[stage];
  if (!days || !range || (days.start >= range[0] && days.end <= range[1])) return undefined;
  return range[0] === range[1] ? `Day ${range[0]}` : `Days ${range[0]}-${range[1]}`;
}

// Every inherited Google task becomes Jesse's (tasks behind a removed step go with it).
const keptTasks = scale.teamTasks.filter(
  (task) =>
    (!task.channels || task.channels.includes("google")) &&
    !removedTasks.includes(task.id) &&
    !(task.step && removedSteps.includes(changedTasks[task.id]?.step ?? task.step)),
);
const taskChanges = Object.fromEntries(
  // Scale's notes are its agency's SOP (other brands, tools and clients), so none carry over: notes come from ./team-tasks only.
  keptTasks.map((task) => {
    const due = changedTasks[task.id]?.due ?? redate(task.stage, task.due);
    return [task.id, { notes: "", ...changedTasks[task.id], role: ROLE, ...(due ? { due } : {}) }];
  }),
);

export const fenceRefresh = defineCustomProduct({
  id: "fence-refresh",
  name: "Fence Refresh (Aaron King)",
  version: "2026-12-22.8",
  status: "live",
  clientType: "fence-refresh",
  label: "Fence Refresh",
  spec: "products/fence-refresh/spec.md",
  base: { product: scale, version: "2026-10-17.1", variant: "google" },
  idPrefix: "frf-",
  totalDays: 30,
  stages: {
    onboarding: {
      dayStart: 1, dayEnd: 3,
      statusNotes: ["Your timeline: a kickoff call in early January, then your ads go live in mid January. You can get a head start on these steps any time over the break.", "Stuck on a step, or reached the end of Onboarding? That's fine. Message Jesse and we'll take it from there."],
    },
    build: {
      dayStart: 3, dayEnd: 26,
      blurb: "We're building your ads, your quote landing page, your tracking and your CRM. A few approvals needed along the way.",
      statusNotes: [
        "Don't worry too much about this part. Jesse is working on the build over the break: your ads, your quote landing page, your AI receptionist and your CRM.",
        "Nothing needed from you until Jesse messages you. Then there are a few things to read and approve.",
        "The days shown are the longer side. We're aiming to launch in mid January.",
      ],
    },
    testing: {
      dayStart: 27, dayEnd: 29,
      blurb: "A live test of your AI receptionist and a real test enquiry before your ads go live.",
      statusNotes: ["We fine-tune everything the test turns up. No action needed from you."],
    },
    "go-live": {
      dayStart: 30, dayEnd: 30,
      blurb: "Your ads go live, and we walk you through everything.",
      statusNotes: ["Your ads are live."],
    },
    support: { dayStart: 31, dayEnd: 31 },
    "post-launch": {
      dayStart: 31, dayEnd: 31,
      blurb: "Your ads are running. A report every Monday.",
      statusNotes: ["We check your ads every week and send you a short report each Monday."],
    },
  },
  steps: {
    remove: removedSteps,
    change: fenceRefreshChangedSteps,
    add: fenceRefreshAddedSteps,
  },
  roles: [ROLE],
  teamTasks: {
    remove: removedTasks,
    change: taskChanges,
    add: addedTasks.map((task) => ({ task })),
  },
  portal: {
    brandName: "Fence Refresh",
    lockedLook: "groveaurora", // the current look: AT Network and Tiny ROR
    features: { hideDayCount: true }, // Jesse, 11 Dec 2026: no day counter, Christmas is in the middle
    taskNotes: {
      "frf-ads": "No account yet? Don't make one on your own. We'll do it together on the kickoff call, under your own Google login. Google bills you directly for the ads; we never hold your ad money.",
    },
  },
  // All of Claude's wording (5 Dec 2026), until Jesse approves it.
  // Claude's drafts (5 and 11 Dec 2026): Jesse approved ("ok. cool. i'm happy for you to build it out", 11 Dec).
  draftCopy: [],
});
