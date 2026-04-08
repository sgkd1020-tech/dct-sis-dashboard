# DCT Abu Dhabi — Sponsorship Intelligence System Dashboard

Executive dashboard for the Sponsorship Impact Score (SIS) model — built with Next.js 14 and deployed on Vercel.

## Features

- **All Properties** — TAM, Broadcast Value, Global SIS, Regional RIS for all 10 properties. Card + table view, sortable by any metric.
- **Top Combinations** — All 1,023 possible portfolio combinations ranked by Portfolio Impact Score (PIS). Filter by number of properties.
- **Scenario Builder** — Toggle any combination of properties and see the live PIS breakdown, synergy status, and "what to add next" gains.
- **Methodology** — Full AHP weights, RIS components, PIS components, synergy bonuses, and key findings.

## Tech Stack

- **Next.js 14** (App Router)
- **Tailwind CSS** — DCT brand colours (navy + gold)
- **Recharts** — available for future chart extensions
- **Lucide React** — icons

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel via GitHub

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import from GitHub
3. Select this repo — Vercel auto-detects Next.js, no config needed
4. Click **Deploy**

That's it. `vercel.json` is already configured.

## Updating Data

All model data lives in `lib/data.js`. To update:
- `INVESTMENT`, `BROADCAST`, `GWI_TAM`, `AQI` — raw property data
- `SIS` / `RIS` — pre-computed individual scores
- `SYNERGIES` — synergy pairings and bonus points
- `CALENDAR` / `GEO` — property coverage arrays

The PIS engine in `lib/scoring.js` re-computes everything automatically.

---
*GWI Q1–Q4 2025 · Proprietary & Confidential*
