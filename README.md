# OutreachIQ — Cold Email Outreach & Sequence Platform

> **Project 1 of 2** — Portfolio build targeting SDR / Outbound Infrastructure roles.
> Started: **July 2026** · Target ship date: **~Week 5 (late August 2026)**
>
> 📄 **Landing page copy lives in [`landing-page-copy.md`](./landing-page-copy.md)** — paste-ready
> headlines, feature blocks, FAQ, and in-app microcopy. This README is the build spec; that file
> is what the visitor actually reads.

---

## 1. About This Project

**OutreachIQ** is a multi-tenant cold email outreach platform. A sales team uploads a list of
prospects, writes a personalized email sequence, and the system sends those emails on a schedule,
tracks who opened and clicked, automatically stops following up with anyone who replies, and shows
the team a dashboard of what's working.

This is the core engine behind every outbound sales motion — the same category as Instantly,
Smartlead, Lemlist, and Apollo's sequencer. It is deliberately chosen to overlap with the kind of
**SDR system / outbound infrastructure** the hiring company builds.

### Positioning (how to present it)

**The reviewer is non-technical.** They will not read code, open GitHub, or ask why you chose
Postgres. They will click a link, look at it for two minutes, and form an opinion. Optimise for
exactly that.

That means the deliverable is not "a repo." It is:

1. **A live URL that works on the first click** — no setup, no README, no `npm install`.
2. **A demo account they're already logged into**, or a login page with the credentials
   pre-filled and a "Try the demo" button.
3. **Dense, realistic data on every screen.** An empty dashboard reads as unfinished no matter
   how good the engine behind it is.
4. **A 90-second video** in case they never click at all.

Describe it in one plain-English sentence, not a feature list:

> "OutreachIQ — a tool for sales teams to run cold email campaigns. You upload your prospect
> list, write the emails once, and it sends them out on a schedule and tracks who opened,
> clicked, and replied — and stops emailing anyone who responds."

Keep the engineering standard high anyway: a technical person almost certainly reviews it before
you're hired, and a demo that breaks mid-click is fatal with any audience. But when polish and
depth compete for the same afternoon, **polish wins.**

---

## 2. The Problem

Outbound sales teams have a mechanical problem that looks simple and is not:

1. **Personalization at volume.** Sending 500 emails that each feel individually written is
   impossible manually, but generic blasts get ignored and get your domain blacklisted.
2. **Follow-ups are where the replies are.** ~70% of cold email replies come from follow-up
   messages 2–5, not the first email. Tracking "who is on step 3, who's due tomorrow" by hand
   across hundreds of prospects breaks immediately.
3. **You must stop when someone replies.** Emailing "just following up!" to someone who already
   answered you is the single fastest way to lose a deal. This requires actual reply detection.
4. **Deliverability is a hard constraint.** Send too fast, from a cold domain, with spammy copy,
   and you land in spam permanently. Sending must be throttled, warmed, and spread over time.
5. **No visibility.** Which subject line works? Which sequence step gets replies? Which prospect
   segment converts? Without tracking, teams are guessing.

Most small teams solve this with a mail merge spreadsheet plus manual Gmail sending, which caps
out at about 50 prospects before it collapses.

---

## 3. What It Solves / Aim

**Aim:** Build a working outbound engine that takes a prospect list and a sequence definition and
reliably executes it over days/weeks, with tracking and automatic reply-stop.

**Objectives:**

| # | Objective | Why it matters for the job |
|---|-----------|----------------------------|
| 1 | Multi-tenant auth with organizations & roles | Every B2B SaaS needs it; shows you can do real access control |
| 2 | CSV prospect import with validation & dedupe | Real data ingestion, not toy forms |
| 3 | Template engine with `{{variables}}` and fallbacks | String/templating logic + UX thinking |
| 4 | Multi-step sequences with day delays | **The hard part.** Scheduling + durable state machine |
| 5 | Background job execution with retries | Shows you understand async/queue architecture (Inngest) |
| 6 | Open + click tracking via pixel & redirect | Custom API routes, not just CRUD |
| 7 | Reply detection that halts the sequence | Webhook handling + event-driven logic |
| 8 | Analytics dashboard (sent/open/click/reply rates) | Data aggregation + visualization |
| 9 | Rate limiting & bot protection (Arcjet) | Security awareness — rare in junior portfolios |

**What this proves — to two different audiences:**

- *To the non-technical boss (the one actually reviewing):* it looks and behaves like a real
  product they could imagine paying for. Objectives 2, 3, 6, and 8 are the ones they can
  literally see.
- *To whoever reviews the code later:* you can build the infrastructure half of an outbound
  product, not just the screens. Objectives 4, 5, and 7 carry that weight.

Build all of it — but when you're deciding what to spend an extra day on, spend it on the ones
in the first bucket.

---

## 4. Scope

### In Scope (V1 — what you must ship)

- Email/password + Google auth, organizations, invite teammates
- Prospect CRUD + CSV import (map columns, validate emails, dedupe by email)
- Lists / segments (group prospects for a campaign)
- Email template editor with variable insertion and live preview
- Sequences: ordered steps, each with a template and a "wait N days" delay
- Campaign = list + sequence + sending settings (daily cap, sending window, timezone)
- Scheduled sending via background jobs with per-org daily throttle
- Open tracking (1×1 pixel), click tracking (redirect route)
- Reply detection via inbound webhook → mark prospect replied → cancel remaining steps
- Unsubscribe link + suppression list (legally required, and shows maturity)
- Dashboard: per-campaign sent / delivered / opened / clicked / replied / bounced + step breakdown
- Activity timeline per prospect
- Rate limiting + bot protection on public and auth routes
- Landing page + demo account

### Out of Scope (V1 — say "roadmap" if asked)

- Inbox warming / dedicated IP management
- Real IMAP inbox sync and unified inbox
- A/B testing of subject lines
- AI-generated copy (nice week-8 stretch, not core)
- LinkedIn / call / SMS steps (multi-channel)
- Billing & subscriptions

> Cutting scope out loud is a senior signal. Keep this list in the README on purpose.

---

## 5. Tech Stack

| Layer | Choice | Why |
|-------|--------|-----|
| Framework | **Next.js 15** (App Router, Server Actions, RSC) | Industry default; server actions kill a whole API layer |
| Language | **TypeScript** (strict) | Non-negotiable for a professional read |
| UI | **Tailwind CSS + shadcn/ui** | Copy-paste components — fastest route to a polished look |
| Auth | **Better Auth** | Sessions, orgs, invites, roles out of the box |
| Database | **Neon** (serverless Postgres) | Branching per PR, generous free tier, real SQL |
| ORM | **Drizzle ORM** | Type-safe, SQL-shaped, first-class Neon support |
| Background jobs | **Inngest** | **Yes, you need it.** Durable multi-day sequences, delays, retries, fan-out |
| Email sending | **Resend** | Clean API, webhooks for delivery/bounce/complaint |
| Security | **Arcjet** | Rate limiting, bot detection, email validation, shield |
| Charts | **Recharts** | Dashboard visuals |
| Validation | **Zod** | Forms + API boundary + CSV parsing |
| Tables | **TanStack Table** | Sorting/filtering/pagination for prospect lists |
| Deployment | **Vercel** (primary) | Zero-config Next.js, preview deploys, cron |
| Code review | **CodeRabbit** | AI reviews on every PR — makes your git history look professional |

### On Inngest — do you need it?

**Yes, and it's the single most impressive piece of this build.** A sequence is: send step 1 →
wait 3 days → check if replied → send step 2 → wait 4 days → … That is a durable, multi-day
workflow. You cannot do it with `setTimeout`, and doing it with a cron + polling table is fragile.
Inngest gives you `step.sleep()`, `step.waitForEvent()`, automatic retries, and a visual run
history you can screenshot for your case study.

### On deployment — Vercel vs Cloudflare vs Sevalla

**Go with Vercel.** Reasons: Inngest, Neon, Better Auth, and Arcjet all have first-class Vercel
integrations; preview deployments per PR look great in a portfolio; and you will spend zero days
fighting the runtime. Cloudflare Workers is a great platform but the edge runtime adds friction
with Node-dependent libraries, and Sevalla is a container host that adds Docker work you do not
need right now. **Don't spend your two months on infra choices — ship on Vercel.**

---

## 6. Data Model (target schema)

```
organization ──< member >── user
     │
     ├──< prospect          (email, first/last name, company, title, custom_fields jsonb,
     │                       status: active|replied|bounced|unsubscribed)
     ├──< list ──< list_prospect >── prospect
     ├──< template          (name, subject, body_html, variables[])
     ├──< sequence ──< sequence_step   (order, template_id, delay_days)
     ├──< campaign          (list_id, sequence_id, status, daily_cap, send_window, timezone)
     │       └──< enrollment    (campaign_id, prospect_id, current_step, status, next_send_at)
     │               └──< email_message  (resend_id, step, sent_at, opened_at, clicked_at,
     │                                    replied_at, bounced_at)
     ├──< event             (type, prospect_id, message_id, metadata, created_at)  ← timeline
     └──< suppression       (email, reason)
```

`enrollment` is the heart of the system — one row per (prospect, campaign) tracking where they are
in the sequence. Get this right and everything else follows.

---

## 7. User Flow

### First-run flow (new user)

```
Landing page
   └─> Sign up (email/pw or Google)
         └─> Create organization  ──> (optional) invite teammates
               └─> Connect sending identity (verified domain / from-address)
                     └─> Empty dashboard with a 4-step onboarding checklist
```

### Core loop (the flow you demo)

```
1. IMPORT      Prospects → Import CSV → map columns → preview & validate
                → dedupe against existing + suppression list → save to a List

2. COMPOSE     Templates → New template → write subject + body
                → insert {{firstName}} {{company}} with fallbacks → live preview

3. SEQUENCE    Sequences → New sequence
                → Step 1: "Intro" template, send immediately
                → Step 2: "Bump" template, wait 3 days
                → Step 3: "Breakup" template, wait 4 days

4. LAUNCH      Campaigns → New campaign
                → pick List + Sequence
                → settings: 50 emails/day, 9am–5pm, Mon–Fri, org timezone
                → Review screen (X prospects, Y total emails) → Launch

5. EXECUTE     [system] Inngest enrolls every prospect, then per enrollment:
                send → sleep(delay) → check replied? → send next → …
                Throttled to the daily cap, only inside the send window.

6. TRACK       Recipient opens → pixel hit → opened_at set
                Recipient clicks → redirect route → clicked_at set, then forward to URL
                Recipient replies → Resend inbound webhook → prospect.status = replied
                                    → remaining steps cancelled

7. ANALYZE     Dashboard → per-campaign funnel, per-step reply rate,
                prospect timeline, "needs attention" list of replies
```

### Screens to build (12 total)

`/` landing · `/login` · `/signup` · `/dashboard` · `/prospects` · `/prospects/[id]` ·
`/lists` · `/templates` · `/templates/[id]` · `/sequences/[id]` · `/campaigns` ·
`/campaigns/[id]` · `/settings` (org, members, sending, suppression)

---

## 8. Build Checkpoints

Work top to bottom. Tick boxes as you go. **Each phase ends in a deploy** — never let the deployed
version drift more than a few days behind local.

### ☐ Phase 0 — Setup (Days 1–2)

- [ ] `npx create-next-app@latest` — TypeScript, Tailwind, App Router, `src/` dir
- [ ] Init git, push to GitHub, make repo public
- [ ] Install & init shadcn/ui, add base components (button, input, dialog, table, dropdown, toast)
- [ ] Create Neon project, grab connection string
- [ ] Install Drizzle + drizzle-kit, configure `drizzle.config.ts`, verify `db:push` works
- [ ] Deploy empty app to Vercel, wire env vars
- [ ] Enable CodeRabbit on the repo
- [ ] Set working convention: **branch → PR → CodeRabbit review → merge.** Never commit to `main`.

**Done when:** an empty but deployed Next.js app on a live URL, connected to Neon.

---

### ☐ Phase 1 — Auth & Organizations (Days 3–6)

- [ ] Install Better Auth, configure Drizzle adapter, generate & push auth tables
- [ ] Email/password signup + login + logout
- [ ] Google OAuth provider
- [ ] Enable the **organization** plugin — create org, invite members, roles (owner/admin/member)
- [ ] Protected route middleware; unauthenticated → `/login`
- [ ] App shell: sidebar nav, org switcher, user menu
- [ ] Arcjet on `/api/auth/*` — rate limit login/signup, bot detection
- [ ] Seed script that creates a demo org + demo user

**Done when:** you can sign up, create an org, invite a second user, and land on a protected dashboard.

---

### ☐ Phase 2 — Prospects & Lists (Days 7–12)

- [ ] Schema: `prospect`, `list`, `list_prospect`, `suppression`
- [ ] Prospects table page — TanStack Table with search, sort, pagination, bulk select
- [ ] Add/edit/delete prospect (dialog form, Zod-validated)
- [ ] **CSV import wizard:** upload → parse (papaparse) → map columns to fields → preview first
      10 rows → validate emails → report dupes/invalids → confirm import
- [ ] Dedupe by email within org; skip anything on the suppression list
- [ ] Arcjet email validation on import (catch disposable/invalid domains)
- [ ] Lists CRUD; add/remove prospects to a list; bulk-add from table selection
- [ ] Prospect detail page with an (empty for now) activity timeline

**Done when:** you can import a 500-row CSV, see clean deduped data, and group it into a list.

> This phase is where the app starts feeling real. Do not rush the import wizard — it's the most
> "product-shaped" thing in the build and it demos well.

---

### ☐ Phase 3 — Templates & Sequences (Days 13–18)

- [ ] Schema: `template`, `sequence`, `sequence_step`
- [ ] Template editor: subject + body, rich text or markdown (Tiptap if you want polish)
- [ ] Variable insertion UI (`{{firstName}}`, `{{company}}`, …) with fallback syntax
      `{{firstName|there}}`
- [ ] Render/interpolation function + unit tests (this is your test-coverage showcase)
- [ ] Live preview panel rendering against a real prospect
- [ ] Sequence builder: ordered steps, drag to reorder (dnd-kit), per-step delay in days
- [ ] Visual sequence timeline ("Day 0 → Day 3 → Day 7")

**Done when:** you can build a 3-step sequence and preview each step personalized for a prospect.

---

### ☐ Phase 4 — Sending Engine (Days 19–28) ⚠️ HARDEST PHASE

- [ ] Resend account, verify a domain (buy a cheap throwaway domain for this — worth it)
- [ ] Schema: `campaign`, `enrollment`, `email_message`, `event`
- [ ] Campaign creation flow: pick list + sequence + settings + review screen
- [ ] Install Inngest, wire the `/api/inngest` route, get the dev server running locally
- [ ] **Function `campaign.launched`** → fan-out: create one enrollment per prospect
- [ ] **Function `enrollment.process`** — the core state machine:
      - [ ] check prospect not replied / unsubscribed / bounced → else cancel
      - [ ] check org daily cap not exceeded → else reschedule to tomorrow
      - [ ] check inside send window → else `step.sleep` until window opens
      - [ ] render template, send via Resend, write `email_message` + `event`
      - [ ] `step.sleep(delay_days)` → advance `current_step` → recurse or complete
- [ ] Campaign controls: pause / resume / stop
- [ ] Resend webhooks → `delivered`, `bounced`, `complained` → update message + prospect status
- [ ] Hard bounces and complaints auto-add to suppression list
- [ ] Test end-to-end with 3 real email addresses you control

**Done when:** you launch a campaign to 3 test addresses and receive step 1, then step 2 after the
delay, automatically, with correct throttling. **Screenshot the Inngest run history — that image
goes in your case study.**

---

### ☐ Phase 5 — Tracking & Reply Detection (Days 29–34)

- [ ] `GET /api/track/open/[messageId]` → return 1×1 transparent GIF, record `opened_at` + event
- [ ] `GET /api/track/click/[messageId]?url=` → record `clicked_at` + event, 302 to target
- [ ] Link-rewriting on send: swap every `href` for the tracking route
- [ ] Pixel injection on send
- [ ] `GET /api/unsubscribe/[token]` → signed token → add to suppression, cancel enrollments,
      show a confirmation page
- [ ] Auto-append unsubscribe footer to every send
- [ ] Inbound reply webhook → match to prospect → `status = replied`, cancel remaining steps,
      emit event
- [ ] Populate the prospect activity timeline from `event` rows
- [ ] Guard against false opens (ignore bot/prefetch user agents — Arcjet helps here)

**Done when:** opening a test email flips it to "Opened" in the UI within seconds, and replying
stops the sequence.

---

### ☐ Phase 6 — Analytics Dashboard (Days 35–40)

- [ ] Aggregate queries: sent, delivered, opened, clicked, replied, bounced per campaign
- [ ] Campaign detail: funnel chart + per-step breakdown table
- [ ] Reply rate per sequence step (answers "which step actually works")
- [ ] Sends-over-time line chart
- [ ] Org dashboard: totals, active campaigns, "Recent replies — needs attention" queue
- [ ] Empty states + skeleton loaders on every screen
- [ ] Export campaign results to CSV

**Done when:** the dashboard tells a story at a glance and looks good in a screenshot.

---

### ☐ Phase 7 — Polish & Ship (Days 41–48) ⚠️ THIS IS THE PHASE THE BOSS SEES

Everything before this phase is invisible to your reviewer. **Do not let this phase get
compressed** — if you're running late, cut Phase 6 features, not this.

**Tier 1 — the boss will notice these (do them first):**

- [ ] **One-click demo access:** a "Try the demo" button that logs them straight in. No signup,
      no credentials to type. This single item matters more than any feature in the app.
- [ ] **Rich seed data** — 200 prospects with real-looking names/companies, 3 campaigns in
      different states, 90 days of send history so charts have actual shape, a handful of replies
      sitting in the "needs attention" queue. Budget a full day for this; it is not filler work.
- [ ] **Landing page — all copy is already written in [`landing-page-copy.md`](./landing-page-copy.md).**
      Build the sections in the order listed there: nav → hero → trust strip → problem →
      how it works → features → 2 deep-dives → final CTA → FAQ → footer. Don't rewrite the copy,
      just build it and drop the screenshots in.
- [ ] In-app microcopy (empty states, confirmations, onboarding checklist) — also in that file
- [ ] Empty states, skeleton loaders, and error states on every screen — a spinner that never
      resolves is the fastest way to look broken
- [ ] Mobile responsive pass (sidebar → sheet, tables → cards). **They may well open it on a
      phone.** Test on a real phone, not just devtools.
- [ ] Speed pass: no screen should take more than ~2s to become useful
- [ ] Toasts + optimistic UI so every click feels instant
- [ ] Click through all 12 screens as a first-time visitor and fix anything that looks unfinished

**Tier 2 — for whoever reviews the code, and for your own credibility:**

- [ ] Dark mode
- [ ] Arcjet rate limits on all mutation endpoints
- [ ] Vitest tests for template rendering, CSV parsing, throttle logic, unsubscribe tokens
- [ ] GitHub Actions: typecheck + lint + test on PR
- [ ] Public GitHub README: screenshots, live demo link, short architecture diagram, **and the
      tech stack** — this is the one place the stack belongs. Not the landing page footer.
- [ ] Short writeup: the problem, what you built, the interesting technical parts

**Tier 3 — insurance:**

- [ ] **90-second video walkthrough** — plain language, no jargon. Open on the dashboard, import
      a list, launch a campaign, show a tracked open. Assume they watch this instead of clicking.

**Done when:** you can send one link to someone who has never heard of cold email, and within
two minutes they understand what it does and believe a company could sell it.

---

## 9. Where I Am Right Now

```
▶ CURRENT PHASE:  Phase 0 — Setup
  NEXT ACTION:    Run create-next-app and push the repo to GitHub
  BLOCKERS:       none
  LAST UPDATED:   2026-07-25
```

> Update this block every time you sit down. It's the fastest way to restart with zero ramp-up
> time, and it's the answer to "so where are you with it?" in the interview.

---

## 10. Rules for Not Losing Two Months

1. **Deploy from day 2.** Broken-in-production is fine. Undeployed is not.
2. **Branch → PR → merge, every time.** Your commit history is part of the portfolio.
3. **Phase 4 is the risk.** If you're behind, cut Phase 6 features — never cut the sending engine.
   The engine is the thing that makes this impressive.
4. **Don't gold-plate the UI before the engine works.** shadcn already looks good enough.
5. **Timebox every decision to 15 minutes.** Library debates are how portfolios die.
6. **Keep the "Out of Scope" list.** Knowing what not to build is the senior signal.
