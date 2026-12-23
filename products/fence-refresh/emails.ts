import type { ClientEmails } from "../types";

// Aaron's automatic emails (Jesse, 23 Dec 2026: "Build Aaron's automatic portal emails on staging").
// Wording approved by Jesse, 23 Dec 2026 ("Yes, deploy"). {portal} becomes the portal link, {steps} the steps still open.
const SIGN = "\n\nYour portal: {portal}\n\nCheers,\nJesse";

/** What Aaron can do on his own before the CRM login arrives in January. */
const HEAD_START = ["frf-form", "frf-ads", "frf-gbp", "frf-photos", "frf-customers", "frf-tracking"];

export const fenceRefreshEmails: ClientEmails = {
  to: ["refresh@fencerefresh.au"],
  clientId: "c0fe1930-17f0-4d69-8803-c47163541f30", // Aaron's record on prod: nobody else of this type is ever emailed
  from: "Jesse Allan <jesse@allconvos.ai>",
  teamOnStep: true,
  stepsDone: [
    {
      ref: "head-start",
      steps: HEAD_START,
      subject: "That's everything I need for now",
      text: "Hey Aaron,\n\nThat's everything I need from you for now. Thanks mate, that's a big help.\n\nNext up is your CRM login. I'll send that through and give you a shout when it's ready, so nothing to do until then." + SIGN,
    },
  ],
  stageDone: {
    onboarding: {
      subject: "Onboarding's all done",
      text: "Hey Aaron,\n\nThat's all of the onboarding done, nice one.\n\nI'm working on the build now: your ads, your quote page and your CRM. I'll let you know when there's something to look at." + SIGN,
    },
    build: {
      subject: "All approved, testing next",
      text: "Hey Aaron,\n\nThanks for going through all of that. Your keywords, quote page and messages are all approved.\n\nNext we test everything together before the ads go on. The steps are in your portal." + SIGN,
    },
    testing: {
      subject: "Testing's done",
      text: "Hey Aaron,\n\nThat's the testing done, so we're ready for your ads to go live.\n\nThe last few steps are in your portal." + SIGN,
    },
  },
  // Not before Monday 4 January: Jesse told him no rush over the break. Weekdays, 10 am Brisbane.
  nudge: {
    from: "2027-01-04T00:00:00+10:00",
    quietDays: 3,
    steps: HEAD_START,
    subject: "A few bits left in your portal",
    texts: [
      "Hey Aaron,\n\nHope you had a good break. Just a few bits left in your portal when you get a chance:\n\n{steps}\n\nOnce I've got those I can get your ads ready to go. If anything's a pain, just reply and we can sort it out together." + SIGN,
      "Hey Aaron,\n\nJust checking in on these ones:\n\n{steps}\n\nIf you're stuck on any of them, let me know which one. Happy to jump on a quick call and do it with you." + SIGN,
      "Hey Aaron,\n\nLast reminder from me on these:\n\n{steps}\n\nIf it's easier, reply with a time that suits and we'll knock them over together on a call." + SIGN,
    ],
  },
};
