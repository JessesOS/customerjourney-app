// Fence Refresh (Aaron King): the client steps this product adds to Scale's
// Google journey, and the wording it changes. Every word here is Claude's draft
// (5 Dec 2026); Jesse approved it 11 Dec. The 22 Dec changes wait for his OK.
// No prices or contract terms in portal wording: they live in the agreement.

import type { ClientStep, StageId } from "../types";

/** The address Aaron invites as a manager (Business Profile). Same as Tiny ROR's. */
export const INVITE = "jesse@allconvos.ai";

/**
 * Aaron's own Google booking page, once Jesse makes it (22 Dec 2026: the only one we have is titled
 * "AT Network kickoff call", another client's name). Until then each call step says Jesse will message him.
 * To switch the booking pages on: paste the link here and bump the version.
 */
export const BOOKING: string | undefined = undefined;

/** Shown on a review step until Jesse has pasted what Aaron is to read (the Approve button works even when it's empty). */
const NOT_READY = "Not ready yet. Jesse will message you when it's here to read. Leave this step open until then.";

const FILES = { choose: "Click to choose your photos", chooseMore: "+ Add more photos", stayOpen: true } as const;

/** Steps added to the Scale Google journey, in portal order within each stage. */
export const fenceRefreshAddedSteps: { stage: StageId; after?: string; step: ClientStep }[] = [
  // ── Onboarding ──
  // Steps open one at a time, so everything Aaron can do on his own comes before anything that waits on
  // us (22 Dec 2026). frf-form, frf-ads, frf-customers and frf-app
  // replace Scale's ob-1, bd-g1, ob-7 and ob-4; frf-questions and frf-messages (ob-3, ob-5) moved to Build, so waiting on Jesse never blocks Aaron.
  // Same start as Tiny ROR and AT Network: no voice interview (Scale's agent greets by another client's name), bookmark first.
  {
    stage: "onboarding",
    after: "ob-0",
    step: {
      id: "frf-bookmark",
      title: "Bookmark your portal",
      detail: "This is where your to-do list lives. Save it so you can always get back here.",
      showPortalLink: true,
      steps: [
        "On your phone, open the share menu in your browser and tap Add to Home Screen.",
        "On a computer, press Cmd + D (Mac) or Ctrl + D (Windows) while you're on this page.",
      ],
      doneLabel: "Saved",
      clientOnly: true,
    },
  },
  {
    stage: "onboarding",
    after: "frf-bookmark",
    step: {
      id: "frf-form",
      title: "Tell us about your business",
      detail: "Your details, access and branding. About 15 minutes, best done in one sitting.",
      // Scale's form without its Terms page: those are the 12-month program's terms, not this trial's.
      formId: "fence-refresh-intake-v1",
    },
  },
  {
    stage: "onboarding",
    after: "ob-2",
    step: {
      id: "frf-ads",
      // Jesse's wording, 22 Dec 2026: no manager account, so Aaron invites him straight in.
      title: "Invite us to your Google Ads account",
      detail: "This lets us build and run your ads. You keep ownership of the account, and there are no passwords to share.",
      steps: [
        "Sign in to Google Ads on a computer. Click Admin, then Access and security.",
        "On the Users tab, click the plus button.",
        `Type ${INVITE}, choose Admin, and send the invitation.`,
        "Put your Google Ads account number in the box below. It's at the top right of Google Ads.",
      ],
      notePrompt: "Your Google Ads account number",
      notePlaceholder: "e.g. 123-456-7890",
      noteRequired: true,
      doneLabel: "Done",
      important: "Can't find it, or no account yet? Say so in the box and we'll sort it out together on the kickoff call.",
    },
  },
  {
    stage: "onboarding",
    after: "frf-ads",
    step: {
      id: "frf-gbp",
      title: "Add us as a manager on your Google Business Profile",
      detail: `We tidy your Business Profile (photos, services, service area, review link) and link it to your ads, so Google can show your location and reviews with them. You stay the owner.`,
      steps: [
        "Search \"Fence Refresh\" on Google while signed in to the Google account that owns your profile.",
        "Click the three dots next to your profile, then Business Profile settings, then People and access.",
        `Click the add-person button, type ${INVITE}, choose Manager, and click Invite.`,
      ],
      notePrompt: "Anything we should know about your profile? (optional)",
      notePlaceholder: "e.g. my wife's Google account owns it",
      doneLabel: "Done",
    },
  },
  {
    stage: "onboarding",
    after: "frf-gbp",
    step: {
      id: "frf-customers",
      title: "Upload your past customers",
      detail: "A list of your past customers and old quotes from the last 12 months: name, phone or email, and the date if you have it. Your CRM uses it to tell a brand-new enquiry from someone you already know.",
      hasUpload: true,
      uploadOptions: { accept: ".csv,.xlsx,.xls,.pdf,.jpg,.jpeg,.png,.heic", title: "Upload your list", hint: "A spreadsheet is best. A PDF or a photo of your list is fine too. Up to 25MB each.", choose: "Click to choose your file", chooseMore: "+ Add another file", stayOpen: true },
      notePrompt: "Anything we should know about the list? (optional)",
      notePlaceholder: "e.g. older jobs are in my phone contacts",
    },
  },
  {
    // Jesse, 11 Dec 2026: "probably need Google Tag Manager and Google GA4 as well installed, and that'll be part of his Launchpad".
    stage: "onboarding",
    after: "frf-customers",
    step: {
      id: "frf-tracking",
      title: "Set up Google Tag Manager and Google Analytics",
      detail: "Tag Manager and Google Analytics (GA4) let us see every call and quote request from your ads, and which ones turned into jobs. Nothing to do now: tap Done and keep going. We set both up with you on the kickoff call, under your own Google account, so you own them.",
      steps: [
        "On the kickoff call, sign in to the same Google account you use for Google Ads.",
        `We create your Tag Manager container and your Google Analytics property together, then you add ${INVITE} as an admin on both.`,
        "That's it. We install them on your quote page and link them to your Google Ads.",
      ],
      notePrompt: "Already have Google Analytics or Tag Manager? Tell us here (optional)",
      notePlaceholder: "e.g. yes, my web guy set up Analytics",
      doneLabel: "Done",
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
      notePlaceholder: "e.g. first two are the same fence in Buderim",
    },
  },
  {
    stage: "onboarding",
    after: "ob-crm",
    step: {
      id: "frf-app",
      title: "Download the mobile app",
      detail: "LeadConnector is the phone app for your CRM. It tells you the moment a call or quote request comes in.",
      steps: [
        "Search \"LeadConnector\" in the App Store or Google Play and install it.",
        "Sign in with the same email and password as your CRM.",
        "Allow notifications when it asks.",
      ],
      doneLabel: "Done",
    },
  },
  // ── Build ──
  {
    stage: "build",
    after: "bd-g2",
    step: {
      id: "frf-site",
      title: "Review & approve your quote landing page",
      pendingContentText: NOT_READY,
      doneLabel: "Approve",
      detail: "Your quote landing page is the page your ads send people to. It's built for phones, and each keyword group gets its own version (someone searching Colorbond in Buderim sees Colorbond photos and \"Colorbond fence painting in Buderim\" up top). It's separate from your website. Open the preview below on your phone, then approve or tell us what to change.",
      hasEditableContent: true,
      notePrompt: "Anything you'd like changed on the page?",
    },
  },
  {
    stage: "build",
    after: "bd-g2",
    step: {
      id: "frf-messages",
      title: "Review your texts and emails",
      detail: "The texts and emails your CRM sends for you: the instant reply to a new enquiry, quote reminders and follow-ups, and the review request after a job. Read them below and approve, or leave a note with anything you'd say differently.",
      hasEditableContent: true,
      pendingContentText: NOT_READY,
      notePrompt: "Any changes you'd like to these messages?",
      doneLabel: "Approve",
    },
  },
  {
    stage: "build",
    after: "bd-g2",
    step: {
      id: "frf-questions",
      title: "Review what your AI receptionist says and asks",
      detail: "When you can't pick up, your AI receptionist answers, asks a few questions and passes the details to you. Read what it says below and approve, or tell us what to change.",
      hasEditableContent: true,
      pendingContentText: NOT_READY,
      notePrompt: "Anything it should ask, or never say?",
      doneLabel: "Approve",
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
      notePlaceholder: "e.g. form at 2pm, call at 2.10pm",
      doneLabel: "Done",
    },
  },
  {
    stage: "testing",
    after: "ts-2",
    step: {
      id: "frf-go",
      title: "Check your ads and say go",
      pendingContentText: NOT_READY,
      detail: "Your ads are built and waiting. Read them below. When you're happy, tick this. We switch them on at your go-live call.",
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
      notePlaceholder: "e.g. one caller wanted a deck painted",
      doneLabel: "Done",
    },
  },
  {
    stage: "post-launch",
    after: "frf-leads",
    step: {
      id: "frf-review",
      title: "Your day 90 review",
      detail: "A short call with the numbers: what the ads cost, the calls and forms they brought, and the jobs you won. Then we decide together what's next. Jesse will message you to lock in a time.",
      bookingUrl: BOOKING,
      doneLabel: "Done",
    },
  },
];

/** Inherited Scale steps whose wording changes for Aaron (all Claude's draft). */
export const fenceRefreshChangedSteps: Record<string, Partial<Omit<ClientStep, "id">>> = {
  "ob-2": {
    title: "Your kickoff call",
    detail: "A 30-minute call to get everything connected: your Google Ads, your Business Profile, Tag Manager and Google Analytics, all through this portal. Jesse will message you to lock in a time. You don't have to wait for the call: tap Done and keep going with the next steps. Then we build, and your ads go live in mid January.",
    bookingUrl: BOOKING, doneLabel: "Done",
  },
  "ts-3": {
    title: "Your go-live call",
    detail: "Testing looks good. Next is your go-live walkthrough: Jesse will message you to lock in a time.",
    bookingUrl: BOOKING, doneLabel: "Done",
  },
  "pl-1": {
    title: "Your week 1 check-in call",
    detail: "A quick check-in to make sure everything's running smoothly. Jesse will message you to lock in a time.",
    bookingUrl: BOOKING, doneLabel: "Done",
  },
  "pl-2": {
    title: "Your week 2 check-in call",
    detail: "A second check-in. After this you get a report every Monday, and you can message Jesse any time. Jesse will message you to lock in a time.",
    bookingUrl: BOOKING, doneLabel: "Done",
  },
  "bd-g2": { pendingContentText: NOT_READY, doneLabel: "Approve" },
  "gl-1": {
    detail: "Jesse will message you the time and the call link. We'll get you confident using the live system before we finish.",
    pendingContentText: "Jesse will put the call link here.",
    doneLabel: "Done",
  },
  "gl-2": { doneLabel: "Done" },
  "ts-2": { doneLabel: "Done" },
  "gl-3": {
    detail: "Watch a real enquiry come in: the call summary, the instant text, and your AI receptionist picking up a missed call.",
    doneLabel: "Done",
  },
  "gl-5": {
    title: "You're live",
    detail: "Jesse will message you the recording of your call and a short how-to. Any question, message Jesse.",
    doneLabel: "Done",
  },
  "gl-4": {
    title: "Set how you'll use the app",
    detail: "How you'll use the app day to day, so no enquiry slips through.",
    doneLabel: "Done",
  },
  "pl-3": {
    // Scale's Senja form is TradeAi / RT Digital branded.
    detail: "We'd love to hear how it's going. A couple of lines is plenty.",
    embedUrl: undefined, embedTitle: undefined, embedNote: undefined,
    notePrompt: "Your testimonial, in your own words",
    notePlaceholder: "What was it like before, and what's changed?",
    noteRequired: true, doneLabel: "Send",
  },
  "ob-crm": {
    detail: "Your CRM is where every call and quote request lands. Log in once so it's ready to use.",
    // GoHighLevel's own login page in place of Scale's RT Digital one (crm.rtdigital.agency). Jesse's
    // own GoHighLevel agency account; swap in a branded login address if he sets one up.
    guideUrl: "https://app.gohighlevel.com/",
    steps: [
      "Jesse will message you when your welcome email from GoHighLevel is sent. Check your inbox, and your spam.",
      "Open the login page with the button above.",
      "Sign in with the email and password from that email. If it has a link to set your password, click that first. If it asks for a code, check your email for it.",
    ],
    important: "Forgot your password? Click \"Forgot password\" on the login page to reset it. Still stuck? Message Jesse.",
    doneLabel: "Done",
  },
  "ob-6": {
    detail: "Connect your calendar so quote visits book straight into it, around the jobs you already have.",
    // Scale's walkthrough video is missing (404) and its Scribe guide asks for a sign-in.
    videoUrl: undefined, guideUrl: undefined, guideLabel: undefined,
    steps: [
      "Log in to your CRM on a computer and click Settings, bottom left.",
      "Click Calendars, then the Connections tab.",
      "Click Add New, choose Google (or Outlook), and sign in to the calendar you use for jobs. When Google asks, tick every box and click Allow.",
    ],
    important: "On your phone, or can't find it? Say so below, tap Done, and we'll do it together on a call.",
    notePrompt: "Couldn't connect it? Tell us here (optional)", notePlaceholder: "e.g. couldn't find the Connections tab",
    doneLabel: "Done",
  },
  "bd-g3": {
    doneLabel: "Approve",
    pendingContentText: NOT_READY,
    notePlaceholder: "e.g. add \"pool fence painting\", drop anything about building new fences",
    detail: "These are the searches we'll put you in front of: the exact phrases people type when they're ready to get a fence painted. Tell us anything to add or cut, and any suburbs you won't drive to.",
  },
  "ts-1": {
    title: "Confirm your app & calendar are connected",
    detail: "A quick check that your CRM app and calendar are linked before we test.",
    doneLabel: "Done",
  },
};
