# Fence Refresh: automations, emails and texts

Draft 2, 5 Dec 2026, by Claude, for Jesse to check. Draft 2 has Jesse's answers of 5 Dec: GoHighLevel like
Scale (if the 50% off offer holds, else we build our own CRM), our own automations (this map, not a Scale
snapshot), an AI receptionist, and most leads will be phone calls. **Every message here is a draft** (Claude's words, not Aaron's
or Jesse's). Once Jesse approves, the wording goes into Aaron's "Review your texts and emails" step (`ob-5`) for
Aaron to approve. Team task `frf-t42` does that; tasks `frf-a01` to `frf-a12` build each one.

This is the Scale lead flow (call or form → CRM → instant text and email → booking → reminders → follow-up →
review), cut to a one-man fence painter on the Sunshine Coast. **Calls come first:** most people will ring Aaron
from the ad, so the call path (A0, A3) matters more than the form.

## The CRM: GoHighLevel

**Pipeline:** New enquiry → Contacted → Quote booked → Quoted → Won → Job done → Lost.

**Fields on every contact:**

| Field | Filled by | Why |
|---|---|---|
| Source | the automation (form, ad call, site call, other) | which leads came from the ads |
| First contact date | the automation | the 90-day window, and "booked up to 60 days after" |
| New customer? (yes/no) | Aaron, Monday | only brand-new customers count |
| Past customer (tag) | the CSV import (`ob-7`) | pre-ticks "not new" |
| Won? and job value | Aaron, Monday | the weekly report and the monthly count |
| Suburb, fence type (timber / Colorbond / other) | the form | report by service |

**Where leads come in:** the quote form on the new site (with the ad click id), calls to the Google forwarding
number on the site, calls from the ad's call button (Google call reporting, 60 s or more counts). Every one lands as
a contact in "New enquiry" with its source.

**SMS rules (Australia):** texts about the customer's own enquiry, quote or job are service messages. Anything
promotional (A11, past customers) needs their consent and must name Fence Refresh and offer an opt-out ("Reply STOP"),
under the Spam Act 2003. Send times: 7 am to 8 pm Brisbane time, no Sundays for follow-ups.

Placeholders: `{first}` the customer's first name, `{suburb}`, `{date}`, `{time}`, `{quote_link}`, `{review_link}`.

## The automations

| # | Name | Trigger | Who gets it | Channel | When |
|---|---|---|---|---|---|
| A0 | AI receptionist | a call Aaron doesn't pick up in about 20 s, or after hours | caller | voice | live |
| A1 | New lead alert | form sent, or a new caller | Aaron | text + email | at once |
| A2 | Instant reply | form sent | customer | text + email | within 1 minute |
| A3 | Missed-call text-back | caller hung up before the AI receptionist finished | customer | text | within 1 minute |
| A4 | No reply follow-up | New enquiry with no reply and no booking | customer | text, email | day 1, 3, 7 |
| A5 | Quote visit booked | moved to Quote booked (or booked on the calendar) | customer | text + email | at once |
| A6 | Quote visit reminder | Quote booked | customer | text | day before, 2 hours before |
| A7 | Quote follow-up | moved to Quoted | customer | text, email | day 2, 5, 10 |
| A8 | Job booked | moved to Won | customer | text + email | at once |
| A9 | Day-before job reminder | job date | customer | text | day before, 4 pm |
| A10 | Review request | moved to Job done | customer | text, then email | day 1, nudge day 4 |
| A11 | Past-customer offer (optional) | Jesse starts it by hand | past customers who agreed to hear from Aaron | text | once |
| A12 | Monday lead check | every Monday 8 am | Aaron | text | weekly |

Also, not messages: the **weekly report** (Jesse, Monday, by email: spend, clicks, calls, forms, jobs won, cost per
job) and the **monthly count** of new jobs won from the ads (from the CRM).

## The wording (drafts)

### A0. AI receptionist (calls)
- **Answers:** G'day, you've reached Fence Refresh. Aaron's on a job right now, I'm his assistant. Is this about a
  fence?
- **Asks (the qualification questions, step `ob-3`):** suburb; timber or Colorbond (or garage door, shed, house);
  roughly how long the fence is; painted before or bare; when they'd like it done; best number and name.
- **Ends:** Thanks {first}. I'll pass this to Aaron now and he'll call you back today to book a time to quote.
- **Then:** the call summary goes to Aaron by text (A1), the contact lands in "New enquiry" with source "ad call" or
  "site call", and A2's text goes to the caller.
- **Never:** quotes a price, books a job, or says it's Aaron.

### A1. New lead alert (to Aaron)
- **Text:** New enquiry: {first}, {suburb}, {fence type}. Phone {phone}. From: {source}. Call them back while
  they're keen. All the details are in your app.
- **Email subject:** New enquiry: {first}, {suburb}
- **Email:** the same, plus their message and the page they came from.

### A2. Instant reply (form, or after the AI receptionist)
- **Text:** Hi {first}, Aaron here from Fence Refresh. Thanks for asking about your fence in {suburb}. I'll call you
  today to have a chat and book a time to come and quote. If it's easier, pick a time here: {booking_link}
  (Aaron's own booking link; leave the last sentence out if he'd rather book everyone by phone.)
- **Email subject:** Thanks {first}, Aaron from Fence Refresh here
- **Email:** Hi {first}, thanks for getting in touch about your fence. I'll give you a call today. Free quotes, 25+
  years painting, licensed and insured in QLD. If you'd rather pick a time yourself: {booking_link}. Cheers, Aaron.
  0422 815 818.

### A3. Missed-call text-back
- **Text:** Hi, Aaron from Fence Refresh. Sorry I missed your call, I'm probably up a ladder. I'll ring you back
  shortly. If it's about a fence, reply with your suburb and I'll come prepared.

### A4. No reply follow-up
- **Day 1, text:** Hi {first}, Aaron from Fence Refresh again. Still keen to have your fence looked at? Reply with a
  good time and I'll come and quote. It's free.
- **Day 3, email (subject: Your fence in {suburb}):** a short note with 3 before-and-after photos and the booking link.
- **Day 7, text:** Hi {first}, last one from me. If the timing's not right, no worries. Just reply when you're ready
  and I'll sort a quote. Aaron, Fence Refresh.
- Stops the moment they reply, book, or Aaron moves them on.

### A5. Quote visit booked
- **Text:** Thanks {first}, I'll see you {date} at {time} to quote your fence at {address}. No need to be home if I
  can get to the fence. Aaron, Fence Refresh.
- **Email:** the same, with a calendar file.

### A6. Quote visit reminders
- **Day before:** Hi {first}, just a reminder I'm coming to quote your fence tomorrow at {time}. Reply if you need to
  change it. Aaron.
- **2 hours before:** On my way later today at {time}. See you soon. Aaron, Fence Refresh.

### A7. Quote follow-up
- **Day 2, text:** Hi {first}, did the quote come through OK? Happy to answer any questions or talk colours. Aaron.
- **Day 5, email (subject: Your fence quote):** the quote link again, two photos of a similar fence before and after,
  and "reply or call to lock in a date".
- **Day 10, text:** Hi {first}, my calendar's filling up for the next few weeks. Want me to hold a spot for your
  fence? Aaron, Fence Refresh.
- Stops when moved to Won or Lost.

### A8. Job booked
- **Text:** Great, {first}. Your fence is booked for {date}. I'll text you the day before. Aaron, Fence Refresh.
- **Email:** the same, plus what to do before the day (A9's list).

### A9. Day-before job reminder
- **Text:** Hi {first}, I'm painting your fence tomorrow. Could you move anything off the fence line, keep pets in,
  and leave the side gate unlocked? Thanks, Aaron.

### A10. Review request
- **Day 1, text:** Thanks {first}, it was good to get your fence done. If you're happy with it, a quick Google review
  helps a small business like mine a lot: {review_link}. Aaron.
- **Day 4, email (subject: How's the fence looking?):** a thank-you, a before-and-after photo of their own job if
  Aaron took one, and the review link.
- Stops when they leave a review (if the CRM can see it) or after the email.

### A11. Past-customer offer (optional, needs Jesse's call)
- **Text:** Hi {first}, Aaron from Fence Refresh. I'm booking fence touch-ups on the Coast this month. Want me to have
  a look at yours? Reply YES. Reply STOP to opt out.
- **Note:** past customers don't count as new jobs from the ads, so this earns Jesse nothing. It's goodwill for Aaron.

### A12. Monday lead check (to Aaron)
- **Text:** Morning Aaron. {n} new enquiries last week. Open your app and mark each one: new customer?, won?, job
  value. Takes a minute.

## Still to decide (Jesse)
- **GoHighLevel at 50% off, or our own CRM.** If we build our own, this map still holds; only the tool changes.
- **The phone number:** the AI receptionist needs calls to reach GoHighLevel first. Either a new local number on
  the ads and site that rings Aaron's mobile and falls to the AI, or Aaron forwards his own mobile's missed calls to
  it. A new number also tells us which calls came from the ads.
- **Who pays the running costs** for texts, calls and the AI receptionist during the free trial.
- **A11:** send it or leave it out.
- **Quote link:** does Aaron send quotes from the CRM (then A7 can link to it), or on paper / another app?
