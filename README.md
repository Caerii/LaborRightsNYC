# Labor Rights NYC

Evidence and data on unpaid interview labor in New York City, and a policy proposal to cap it.

**Repository:** [github.com/Caerii/LaborRightsNYC](https://github.com/Caerii/LaborRightsNYC)

Compiled by **Alif Jakir**, **Eloise Yalovitser**, and **Sylas Horowitz** during a discussion about labor rights.

---

## What this is

We are interested in a **labor reform movement** that puts more balanced power back into people’s hands and allows a more affordable work culture. A group of New Yorkers is concerned that companies exploit job seekers with unnecessarily long interview processes—multiple rounds, take-home projects, and timed assessments—that add up to hours or days of unpaid work. This site is an **interactive explainer** that:

- Estimates how much candidate time (and dollar value) is extracted each year across NYC sectors
- Breaks down the numbers by industry and hiring profile (frontline, technical, business, etc.)
- Proposes a **5-hour cap** on unpaid interview time, with mandatory compensation at minimum wage beyond that
- Cites all sources so the estimates are transparent and defensible

---

## The policy proposal

This proposal is **subject to change** and part of an **ongoing discussion**—the current status quo is not acceptable, and the same framework could be applied in other cities. Three elements:

1. **5-hour cap:** No more than 5 cumulative hours of interview or process time per candidate—including live interviews, prep, timed assessments, and take-home projects—unless the employer compensates the candidate.
2. **Compensation:** Any time beyond 5 hours must be paid at least at minimum wage (e.g. $17/hr in NYC as of Jan 2026).
3. **Transparency:** **The compensation process hours should be legally shown alongside new job postings.** After a grace period, employers would be required to disclose total estimated interview/process time and whether any of it is paid, so candidates know what they’re signing up for (similar to total compensation disclosure).

Exact cap, grace period, and enforcement are still under discussion; the goal is to stop unpaid labor extraction and make hiring fairer in NYC and, where applicable, elsewhere.

---

## Key numbers (from the app)

- **~1.83 million** estimated hires per year in NYC (from employment × JOLTS hires rates).
- **~14M–103M hours** of candidate time extracted annually (low vs high scenario).
- **~$238M–$1.75B/year** at NYC minimum wage; **~$1B–$6.8B/year** at sector average wages.
- Technical and some business roles often exceed **5+ hours per interviewed candidate**; the cap targets the most extractive processes.

All figures are in the app with toggles (min wage vs sector wage, low vs high estimates) and full methodology.

---

## How to run

**Requirements:** Node.js, [pnpm](https://pnpm.io/) (package manager).

```bash
# Install dependencies
pnpm install

# Start dev server (with hot reload)
pnpm dev

# Build for production
pnpm build

# Preview production build locally
pnpm preview
```

Then open the URL shown (e.g. `http://localhost:5173`).

---

## Project structure

```
LaborRightsNYC/
├── index.html              # Entry HTML
├── package.json            # Dependencies and scripts (pnpm)
├── vite.config.ts          # Vite + React config
├── tsconfig.json
├── src/
│   ├── main.tsx            # React entry
│   ├── App.tsx              # Layout, toolbar, section order
│   ├── index.css            # Global styles, NYC color variables
│   ├── data/
│   │   ├── model.ts         # Sector data, totals, profiles, constants
│   │   └── sources.ts       # Numbered sources [1]–[8] for citations
│   ├── utils/
│   │   └── format.ts        # formatMoney, formatHours, etc.
│   └── components/          # One folder per component + .module.css
│       ├── Header.tsx       # Sticky nav (Labor Rights NYC + links)
│       ├── Thesis.tsx       # One-sentence argument
│       ├── ZohranCallout.tsx
│       ├── Message.tsx      # The message (with citations)
│       ├── KPICards.tsx     # NYC-wide totals
│       ├── SectorTable.tsx  # Sortable by-sector table
│       ├── SectorChart.tsx  # Bar chart of stolen hours
│       ├── PolicySimulator.tsx  # 5-hour cap: who exceeds it
│       ├── Methodology.tsx
│       ├── Sources.tsx      # Numbered source list
│       └── Citation.tsx     # Inline [1]–[8] links to sources
├── dist/                    # Output of pnpm build (static site)
└── README.md                # This file
```

---

## Data and methodology

- **Employment and wages by sector:** NYC Comptroller (Table 7–style data), 2023.
- **Hires rates:** BLS JOLTS Table 18 (annual average hires rates by industry, 2024), applied to NYC sector employment.
- **Interview intensity (white-collar/tech):** Ashby Talent Trends (interview hours per hire, applications interviewed per hire).
- **Interview length and assessments:** Indeed, Codility (e.g. 0.5–2h assessments).
- **Take-home compensation:** Interviewing.io survey (e.g. 58% think take-homes deserve pay; 4% ever received it).
- **NYC minimum wage:** NY State (e.g. $17/hr NYC, Jan 2026).

The app labels what is **empirical** vs **modeled** and links every claim to a numbered source. See the **Methodology** and **Sources** sections in the site for full detail.

---

## Tech stack

- **React 19** + **TypeScript**
- **Vite 6** (build and dev server)
- **pnpm** (package manager)
- **CSS modules** for component styles
- **No chart library** — bar chart is CSS/SVG only

---

## Design

- **Colors:** New York City flag palette — blue (`#003884`), white (`#ffffff`), orange (`#ff6600`) — used for header/footer, background, and accents.
- **Typography:** DM Sans (Google Fonts) with system fallbacks.

---

## License

This project is licensed under the **MIT License**. See [LICENSE](LICENSE) for the full text.

You may use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, subject to including the copyright notice and permission notice in all copies or substantial portions of the Software.
