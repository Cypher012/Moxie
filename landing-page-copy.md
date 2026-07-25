# OutreachIQ — Landing Page Copy

Paste-ready copy for the marketing site. Everything here is written for a **non-technical reader**
— no jargon, benefit-led, plain English. Build the page top to bottom in this order.

**Rules for this page:**
- Every word below is final copy, not a placeholder. Change it if you want, but don't ship lorem ipsum.
- The primary CTA is always **"Try the live demo"** and it must log them straight in — no signup.
- One product screenshot per section minimum. Screenshots do more work than any sentence here.

---

## Nav

```
Logo: OutreachIQ

Links:  How it works · Features · FAQ
CTA:    Try the live demo
```

---

## Hero

**Eyebrow**

> Cold email, handled

**Headline**

> Send cold emails that actually get replies

**Subheadline**

> OutreachIQ runs your outbound for you. Upload your prospect list, write your emails once, and
> it sends them on a schedule, follows up automatically, and stops the moment someone replies.

**Primary CTA:** `Try the live demo →`
**Secondary CTA:** `Watch 90-second walkthrough`

**Under-CTA microcopy**

> No signup required. You'll land in a live account with real sample data.

**Hero visual:** full product screenshot of the campaign dashboard with real numbers on it —
sent count, open rate, reply rate, and the funnel chart. Slight perspective tilt, drop shadow,
rounded corners. This is the single most important image on the site.

---

## Trust strip (directly under hero)

Don't fake customer logos or testimonials — if anyone checks, it undermines the whole thing.
Use capability stats from the demo account instead:

```
12,000+ emails sent in demo   ·   4-step sequences   ·   Open & click tracking   ·   Auto-stop on reply
```

---

## Problem section

**Section heading**

> Most cold email dies in a spreadsheet

**Intro line**

> Sales teams know outbound works. The problem is running it without it falling apart.

**Three problem cards**

**1. Follow-ups get forgotten**
> Most replies come from the third or fourth email, not the first. Tracking who's due for a
> follow-up across 500 prospects by hand is impossible — so people stop after one email and
> assume outbound doesn't work.

**2. You email people who already replied**
> Nothing kills a deal faster than "just checking in!" sent to someone who answered you two days
> ago. Once your list is big enough, this happens constantly.

**3. You have no idea what's working**
> Which subject line got opened? Which email got replies? Without tracking, every campaign is a
> guess and you repeat the same mistakes.

---

## How it works (3 steps)

**Section heading**

> Set up a campaign in under five minutes

**Step 1 — Upload your list**
> Drop in a CSV of your prospects. OutreachIQ checks every email address, removes duplicates, and
> flags anything invalid before you send a single message.

**Step 2 — Write your sequence**
> Write your first email and your follow-ups once. Use tags like `{{firstName}}` and
> `{{company}}` and every prospect gets a personalised version automatically.

**Step 3 — Hit launch**
> Choose how many emails to send per day and when. OutreachIQ handles the rest — sending,
> spacing, following up, and stopping when someone replies.

*Each step gets a screenshot: the import wizard, the sequence builder, the launch review screen.*

---

## Features grid (6 cards)

**Section heading**

> Everything you need to run outbound properly

**Prospect lists**
> Import thousands of contacts from a CSV. Automatic duplicate removal and email validation, so
> you never send to a dead address twice.

**Personalised templates**
> Write once, send to everyone. Insert first names, company names, job titles — with fallbacks so
> you never send an email starting "Hi ,".

**Multi-step sequences**
> Build a follow-up sequence with as many steps as you want. Wait three days, send a bump. Wait
> four more, send a breakup email. Set it once and it runs itself.

**Automatic reply detection**
> The moment a prospect replies, they're pulled out of the sequence. No awkward follow-ups, ever.

**Open & click tracking**
> See exactly who opened your email, who clicked your link, and when. Know who's warm before you
> pick up the phone.

**Safe sending limits**
> Set a daily cap and a sending window so your emails go out at a natural pace during business
> hours — protecting your domain from spam filters.

---

## Deep-dive section A — Sequences

**Heading**

> The follow-up is where the reply is

**Body**

> Around 70% of cold email replies come from follow-ups, not the first send. OutreachIQ lets you
> map out the whole sequence up front — day 0, day 3, day 7 — and then runs it in the background
> for every prospect independently. Someone imported today and someone imported last month are
> both at exactly the right step.

**Visual:** the sequence builder with a 3-step timeline.

---

## Deep-dive section B — Tracking

**Heading**

> Know what happened to every email you send

**Body**

> Every message is tracked from the moment it leaves. Delivered, opened, clicked, replied,
> bounced — all on one timeline per prospect. At the campaign level you can see which step is
> pulling its weight and which one to rewrite.

**Visual:** campaign detail page with the funnel chart and per-step breakdown table.

---

## Final CTA

**Heading**

> See it running with real data

**Body**

> The demo is a fully loaded account — hundreds of prospects, live campaigns, and real tracking
> data. Click around, launch a campaign, break something. Nothing to install.

**CTA:** `Try the live demo →`

---

## FAQ

**Do I need to install anything?**
> No. OutreachIQ runs in your browser. The demo opens instantly with no signup.

**Can I use my own email address?**
> Yes. You connect a verified sending domain, and emails go out from your address so replies land
> in your normal inbox.

**How does it know when someone replies?**
> Replies are detected automatically and the prospect is immediately removed from any active
> sequence, so they never get a follow-up after responding.

**Will this get my domain marked as spam?**
> You control the daily send limit and the sending window, so emails go out at a human pace.
> Every email includes an unsubscribe link, and anyone who unsubscribes or hard-bounces is
> permanently suppressed.

**Can I import my existing list?**
> Yes — upload a CSV and map your columns. Duplicates and invalid addresses are filtered out
> before import.

---

## Footer

```
OutreachIQ — cold email outreach for small sales teams

Product:   How it works · Features · FAQ · Live demo
Legal:     Privacy · Terms
                                                    A project by [Your name] →
```

**No tech stack in the footer.** Nobody visiting a sales tool cares that it's built with Next.js,
and listing it is a giveaway that this is a portfolio piece rather than a product. Real products
don't advertise their dependencies.

The stack belongs in the **GitHub README**, which is where anyone technical will actually go
looking for it.

---

## Page meta

**Title tag**
> OutreachIQ — Cold email outreach & follow-up automation

**Meta description**
> Upload your prospect list, write your emails once, and let OutreachIQ handle the sending,
> follow-ups, and tracking. Stops automatically when someone replies.

**OG image:** the hero dashboard screenshot with the headline overlaid.

---

## In-app microcopy

Reuse the landing page voice inside the product — a polished landing page followed by a bare app
is a jarring drop.

**Empty states**

| Screen | Copy | Button |
|---|---|---|
| Prospects | No prospects yet. Import a CSV to get started. | Import prospects |
| Templates | No templates yet. Write your first email. | New template |
| Sequences | No sequences yet. Build a follow-up sequence. | New sequence |
| Campaigns | No campaigns running. Pick a list and a sequence to launch one. | New campaign |
| Replies queue | No replies yet. They'll show up here the moment someone responds. | — |

**Confirmations**

- Launch: *"Launch campaign? This will send to 247 prospects over the next 5 days."*
- Pause: *"Campaign paused. No further emails will send until you resume."*
- Stop: *"Stop campaign? Prospects mid-sequence won't receive their remaining emails."*

**Onboarding checklist (empty dashboard)**

> **Get your first campaign live**
> 1. Import your prospects
> 2. Write an email template
> 3. Build a follow-up sequence
> 4. Launch your campaign
