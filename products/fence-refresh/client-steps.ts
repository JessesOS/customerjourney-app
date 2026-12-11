// Fence Refresh (Aaron King): the client steps this product adds to Scale's
// Google journey, and the wording it changes. Every word here is Claude's draft
// (5 Dec 2026), listed in draftCopy in ./index.ts until Jesse approves it.
// No prices or contract terms in portal wording: they live in the agreement.

import type { ClientStep, StageId } from "../types";

/** The address Aaron invites as a manager (Business Profile). Same as Tiny ROR's. */
export const INVITE = "jesse@allconvos.ai";

/**
 * Jesse's Google Calendar booking page on jesse@allconvos.ai (made 2026-10-25 for AT Network), in place of
 * Scale's RT Digital link (go.rt-d.com/jesse30). Jesse to confirm it suits Aaron, or make a Fence Refresh one.
 */
export const BOOKING = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ1zFdYaXgf5lDqGZ8rLV9KPdB1nNec8ZbfcHcmXT7Bj51LstiAWeQvjG-26D1PxlPcvQ9-lxgdP";

const FILES = { choose: "Click to choose your photos", chooseMore: "+ Add more photos", stayOpen: true } as const;

/** Steps added to the Scale Google journey, in portal order within each stage. */
export const fenceRefreshAddedSteps: { stage: StageId; after?: string; step: ClientStep }[] = [
  // ── Onboarding ──
  {
    stage: "onboarding",
    after: "ob-7",
    step: {
      id: "frf-gbp",
      title: "Add us as a manager on your Google Business Profile",
      detail: `We tidy your Business Profile (photos, services, service area, review link) and link it to your ads, so your stars and suburb show under every ad. You stay the owner.`,
      steps: [
        "Search \"Fence Refresh\" on Google while signed in to the Google account that owns your profile.",
        "Click the three dots next to your profile, then Business Profile settings, then Managers.",
        `Click Add, type ${INVITE}, choose Manager, and click Invite.`,
      ],
      notePrompt: "Anything we should know about your profile? (optional)",
    },
  },
  {
    // Jesse, 11 Dec 2026: "probably need Google Tag Manager and Google GA4 as well installed, and that'll be part of his Launchpad".
    stage: "onboarding",
    after: "frf-gbp",
    step: {
      id: "frf-tracking",
      title: "Set up Google Tag Manager and Google Analytics",
      detail: "Tag Manager and Google Analytics (GA4) let us see every call and quote request from your ads, and which ones turned into jobs. We set both up with you on the kickoff call, under your own Google account, so you own them. You just need to be signed in.",
      steps: [
        "On the kickoff call, sign in to the same Google account you use for Google Ads.",
        `We create your Tag Manager container and your Google Analytics property together, then you add ${INVITE} as an admin on both.`,
        "That's it. We install them on your quote page and link them to your Google Ads.",
      ],
      notePrompt: "Already have Google Analytics or Tag Manager? Tell us here (optional)",
    },
  },
  {
    stage: "onboarding",
    after: "frf-gbp",
    step: {
      id: "frf-photos",
      title: "Upload your before-and-after photos",
      detail: "About 20 of your best jobs, before and after if you have them. They go on your quote landing page and your ads. Phone photos are fine.",
      hasUpload: true,
      uploadOptions: { accept: ".jpg,.jpeg,.png,.heic,.webp", title: "Upload your photos", hint: "Up to 25MB each. Add the suburb in the note if you know it.", ...FILES },
      notePrompt: "Anything about these jobs we should say? (optional)",
    },
  },
  // ── Build ──
  {
    stage: "build",
    after: "bd-g2",
    step: {
      id: "frf-site",
      title: "Review & approve your quote landing page",
      detail: "Your quote landing page is the page your ads send people to. It's built for phones, and each keyword group gets its own version (someone searching Colorbond in Buderim sees Colorbond photos and \"Colorbond fence painting in Buderim\" up top). It's separate from your website. Open the preview below on your phone, then approve or tell us what to change.",
      hasEditableContent: true,
      notePrompt: "Anything you'd like changed on the page?",
    },
  },
  // ── Testing ──
  {
    stage: "testing",
    after: "ts-1",
    step: {
      id: "frf-test",
      title: "Send us a test enquiry",
      detail: "Fill in the quote form on your quote landing page, then call the number on it and let it ring out. We check each one lands in your CRM, sends the right text and email, gets answered by your AI receptionist, and counts in Google Ads.",
      steps: [
        "Open your quote landing page and fill in the quote form. Put TEST in the name.",
        "Call the number on the page and don't answer your own phone: talk to your AI receptionist for a minute.",
        "Tell us below when you've done both.",
      ],
      notePrompt: "When did you send them?",
    },
  },
  {
    stage: "testing",
    after: "frf-test",
    step: {
      id: "frf-go",
      title: "Check your ads and say go",
      detail: "Your ads are built and waiting. Read them below. When you're happy, tick this and we switch them on.",
      hasEditableContent: true,
      notePrompt: "Anything to change before they go live?",
      doneLabel: "Go",
    },
  },
  // ── Post-launch ──
  {
    stage: "post-launch",
    after: "pl-2",
    step: {
      id: "frf-leads",
      title: "Mark your leads every Monday",
      detail: "Open your CRM once a week. For each new enquiry, mark three things: a new customer or not, won or not, and the job value. About a minute. It keeps your weekly report true.",
      notePrompt: "Anything that didn't fit? (optional)",
    },
  },
  {
    stage: "post-launch",
    after: "frf-leads",
    step: {
      id: "frf-review",
      title: "Your day 90 review",
      detail: "A short call with the numbers: what the ads cost, the calls and forms they brought, and the jobs you won. Then we decide together what's next.",
      bookingUrl: BOOKING,
    },
  },
];

/** Inherited Scale steps whose wording changes for Aaron (all Claude's draft). */
export const fenceRefreshChangedSteps: Record<string, Partial<Omit<ClientStep, "id">>> = {
  "ob-2": {
    title: "Book your kickoff call",
    detail: "A 30-minute call to get everything connected: your Google Ads, your Business Profile, Tag Manager and Google Analytics, all through this portal. Then we build in December and switch the ads on in January.",
    bookingUrl: BOOKING,
  },
  "ts-3": { bookingUrl: BOOKING },
  "pl-1": { bookingUrl: BOOKING },
  "pl-2": { bookingUrl: BOOKING },
  "ob-5": {
    title: "Review your texts and emails",
    detail: "We've drafted the texts and emails your CRM sends for you: the instant reply to a new enquiry, what your AI receptionist says when you can't pick up, quote reminders and follow-ups, and the review request after a job. Read them below and approve, or leave a note with anything you'd say differently.",
  },
  "ob-crm": {
    // GoHighLevel's own login page in place of Scale's RT Digital one (crm.rtdigital.agency). Jesse's
    // own GoHighLevel agency account; swap in a branded login address if he sets one up.
    guideUrl: "https://app.gohighlevel.com/",
    steps: [
      "Check your inbox for the welcome email from GoHighLevel with your login. We'll message you here when it's sent.",
      "Open the login page with the button above.",
      "Sign in with your email address and set your password.",
    ],
    important: "Forgot your password? Click \"Forgot password\" on the login page to reset it. Still stuck? Message us right here.",
  },
  "ob-6": {
    detail: "Connect your calendar so quote visits book straight into it, around the jobs you already have. Follow the step-by-step guide below.",
  },
  "ob-7": {
    title: "Upload your past customers (CSV)",
    detail: "A list of your past customers and old quotes from the last 12 months: name, phone or email, and the date if you have it. Your CRM uses it to tell a brand-new enquiry from someone you already know.",
  },
  "bd-g3": {
    detail: "These are the searches we'll put you in front of: the exact phrases people type when they're ready to get a fence painted. Tell us anything to add or cut, and any suburbs you won't drive to.",
  },
  "ts-1": {
    title: "Confirm your app & calendar are connected",
    detail: "A quick check that your CRM app and calendar are linked before we test.",
  },
};
