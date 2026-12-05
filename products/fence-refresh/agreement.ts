// Fence Refresh (Aaron King): the agreement accepted on the signing page and on
// step frf-agreement. Acceptances keep the exact text they accepted, so CHANGE
// THE VERSION WITH ANY CHANGE TO THE WORDING.
//
// DRAFT (Claude, 5 Dec 2026), not yet approved by Jesse. Built from the scope
// and agreement page Draft 1 of 4 December 2026
// (~/Master/Side_Projects/Clients/fencerefresh/agreement/index.html), with
// Jesse's changes of 5 Dec: an AI receptionist in the trial, GoHighLevel as the
// CRM, live in 14 days, and acceptance on the signing page (the B14 wording in
// docs/new-client-product-playbook.md) instead of "reply yes to the email".
// The page's sample invoice, film and pictures are left out.
//
// Two lines are still Jesse's to confirm (marked on the page "Jesse to confirm"):
//   - "The new website" under Who owns what (the handover price after day 90);
//   - "No promises on results" under Terms.
// Also open: who pays the CRM's running costs for texts, calls and the AI receptionist
// during the trial (not in the text yet).
// Aaron's legal entity and ABN are unknown, so the signer types the entity.

import type { AgreementContent } from "../../lib/journeyTypes";

export const fenceRefreshAgreement: AgreementContent = {
  step: "frf-agreement",
  version: "draft-2026-12-05",
  title: "Agreement · Fence Refresh Google Ads trial · Draft · 5 December 2026",
  sections: [
    {
      heading: "Agreement · Fence Refresh Google Ads trial",
      paragraphs: [
        "More fence jobs, straight from Google. A 90-day trial. Read it, then accept it at the bottom.",
        "Draft · 5 December 2026",
        "Provider: AWE2M8 AI Pty Ltd trading as All Convos AI. ABN 31 687 348 134 · ACN 687 348 134. 50A Habitat Way, Lennox Head NSW 2478, acting through its director, Jesse Allan (\"I\", \"me\").",
        "Client: Fence Refresh, Aaron King, acting through the person who accepts below (\"you\").",
      ],
    },
    {
      heading: "1. The trial",
      paragraphs: [
        "I set up Google Ads for Fence Refresh and run them for 90 days. You pay Google for the clicks. When the ads bring you a brand-new job, you pay me a thank-you.",
        "What: Google Ads, a new website, a quote page, a CRM with an AI receptionist, and your Google Business Profile tidied.",
        "How long: 90 days from the day the ads go live, with stop points at day 30 and day 60.",
        "Ad budget: A$20 a day, about A$600 a month, on your card, paid to Google. Pause any time.",
        "The thank-you: A$250 + GST per brand-new job the ads bring in, once it's booked and paid.",
      ],
    },
    {
      heading: "2. What's included",
      paragraphs: [
        "All of it is in the trial, free. We get access sorted, then I build, then the ads go live and I look after them every week.",
        "Set up. A 20-minute call to get the accounts right. We open your Google Ads account together, with your login and your card. You add my agency account as a manager (you can remove it any time), add me as a manager on your Google Business Profile, and give me access to your domain or website host. I check Google's new-account offer and use it if it's there.",
        "The new website. Your whole site rebuilt in a fresh look: home, the five service pages, projects, about and contact. Your before and afters front and centre, your reviews, your 25 years, licensed and insured, your number on every page. Fast on a phone. Two rounds of changes, then live on fencerefresh.au on a day we agree.",
        "The quote page and tracking. A fence quote page with photos, reviews, a 30-second form and a call button. Calls from the ad, calls from the site and forms all tracked.",
        "Your CRM and AI receptionist. A CRM where every call and form lands, with an app on your phone. An AI receptionist that answers when you can't, asks the right questions and passes the lead to you. Texts and emails that reply to new enquiries, remind people of quotes and jobs, and ask for a review afterwards. You approve every message first. You mark \"new customer\" and \"won\", about a minute a week.",
        "Your Google Business Profile, tidied (photos, services, area) and linked to the ads.",
        "The ads. Search ads, tight to fence work and your suburbs: timber fences, Colorbond fences, staining and restoration. Only people in your area. Searches like DIY, jobs and paint shops blocked. Google's money-wasting auto settings switched off. Checked every week, with a Monday report to you.",
        "Film day. I come out to one job you pick and film it, about half a day, with the customer's OK first. Cut into two or three short clips for the new site, your Business Profile and your socials.",
      ],
    },
    {
      heading: "3. How we work together",
      paragraphs: [
        "Your portal. Questions, changes and approvals all in one place.",
        "You approve first. Nothing goes live until you've seen it and said go.",
        "A Monday report. One screen: spend, calls, forms, jobs won.",
        "You stay in control. Your card, your accounts, pause any time.",
      ],
    },
    {
      heading: "4. Timeline",
      paragraphs: [
        "Day 1: you accept this agreement.",
        "Days 1 to 3: the 20-minute call. Accounts, card, manager access, domain.",
        "Days 3 to 12: I build the site, the quote page, the CRM and the tracking. You check it and tell me what to change.",
        "Day 13: we test it together, with a real test enquiry.",
        "About day 14: you say go. The ads switch on. Day 1 of the 90.",
        "Days 30, 60 and 90: a quick look at the numbers. Either of us can stop at 30 or 60.",
      ],
    },
    {
      heading: "5. The thank-you",
      paragraphs: [
        "A job counts when all four are true: they first found you through the ads (a call from the ad or the site, or the quote form); they're brand new (not a past customer, and not quoted in the last 12 months); the job is booked and paid (a quote on its own doesn't count); and the lead came in during the 90 days. If they book within 60 days after, it still counts.",
        "A$250 + GST per brand-new job. One invoice at the end of each month, straight from the CRM, paid within 14 days. If no new jobs came in, there's no invoice.",
      ],
    },
    {
      heading: "6. Who owns what",
      paragraphs: [
        "Yours: your Google Ads account and your card, your Google Business Profile, your domain and phone number, and every ad, keyword, lead and result.",
        "Mine: access only, while we work together. You can remove me any time, in two clicks. I never hold or pay your ad money.",
        "The new website goes live on your domain during the trial. It's yours to keep if we keep working together after day 90. If not, we agree a simple one-off handover price then.",
      ],
    },
    {
      heading: "7. Terms",
      paragraphs: [
        "The trial is free. No setup fee, no monthly fee, for 90 days from the day the ads go live.",
        "Ad money goes to Google, from your card. A$20 a day to start, about A$600 a month. Google can spend a bit more on a busy day but not more than the monthly amount. You can pause or change it any time.",
        "The thank-you. A$250 + GST for each brand-new job from the ads, as set out above, invoiced monthly by All Convos AI, paid within 14 days.",
        "No promises on results. Google Ads take a few weeks to learn and some months are quieter than others. I'll do my best work and show you every number, good or bad.",
        "Stopping. Either of us can stop at the day 30 or day 60 check-in. Leads already in still count if they book within 60 days.",
        "You approve before anything goes live: the site, the quote page, the ads, the texts and emails, and any film of a customer's home.",
        "Showing the work. I can show the before and afters, the site and the results as an example of my work. I'll ask before showing anyone's home or name.",
      ],
    },
    {
      heading: "8. At day 90",
      paragraphs: [
        "We sit down with the numbers. Three choices: stop (you keep the ad account and all the data), keep going (I keep running the ads for a monthly fee we agree then), or go bigger (more video, Facebook and Instagram ads, a system for getting reviews).",
      ],
    },
    {
      heading: "9. Accepting this agreement",
      paragraphs: [
        "You accept this agreement on behalf of your business on the signing page: tick the box, type your full name, position and email, and press Accept. That is your electronic signature. We record your name, position, email, the date and time, your IP address, this version and the exact text, and email you a copy straight away, which you can print or save as a PDF. A later version applies only once you accept it the same way.",
      ],
    },
  ],
};
