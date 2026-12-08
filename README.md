# Akada — pre-launch site

The study AI for every student. This repo is the **pre-launch site**: build the audience first, give them a free taste, then let them reserve a paid founding spot.

## What's here

| Page | Purpose |
| --- | --- |
| `/` | Landing page + waitlist (name, WhatsApp, what they study, school). Every sign-up gets a referral link (`/?ref=CODE`). |
| `/mock` | **Free JAMB CBT mock** — 5 subjects × 15 original questions, countdown timer, question map, flag for review, auto-submit, instant grade, topic breakdown, explanations, and the *Founding Akada* reservation form. |
| `/status?code=CODE` | A student checks how many friends joined with their link. |
| `/admin?key=ADMIN_KEY` | Private launch dashboard: funnel numbers, top schools, top referrers, latest sign-ups, CSV downloads. |

Data is stored in **Netlify Blobs** (no database to set up). Running locally with plain `npm run dev`, it falls back to JSON files in `.data/`.

## Deploy on Netlify

1. In Netlify: **Add new site → Import from Git** and pick this repository/branch. Build settings come from `netlify.toml`.
2. **Site configuration → Environment variables**: add `ADMIN_KEY` — a long random password (at least 12 characters). Without it, `/admin` stays locked.
3. Deploy. Your dashboard is at `https://YOUR-SITE.netlify.app/admin?key=YOUR_ADMIN_KEY` — keep that link private, it shows phone numbers.

## Before you announce it

- **Have a teacher review every mock question** in `data/jamb/index.js`. They are original questions written to the JAMB syllabus, not past questions. Fix anything they flag there.
- The Founding Akada form only **reserves** a spot (no payment yet). When you're ready to collect money, add Paystack and message reservers from the admin CSV.
- Add a short privacy note (what you collect — name, WhatsApp, school — and that you only use it to contact them about Akada).

## Local development

```bash
npm install
ADMIN_KEY=some-long-local-key npm run dev
```
