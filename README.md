# PULSE — CityPulse

**Introduction to Web Design | Topic 3: City Events Guide — CityPulse**

Prepared by: **Аяла Бақытбек**  
Group: **ИСУ-25-1-1**  
Instructor: **Semenyuk Vladislav**  
Manash Kozybayev North Kazakhstan University — International Campus, Petropavlovsk, 2026.

PULSE is a vibrant, responsive city events discovery web application built with Next.js App Router, TypeScript, React, and Tailwind CSS. **All twelve events, venue names, schedules, and neighborhood labels are explicitly fictional educational demonstration content**, not real events available for booking.

## Live links

- **GitHub repository:** https://github.com/akzhol5160/pulse-citypulse
- **Live production website (Vercel):** https://pulse-citypulse.vercel.app

## Features

- 12 typed fictional events across **Music**, **Art**, **Talks**, **Sports**, and **Campus** (`data/events.ts`).
- Live text search across title, eyebrow, category, venue, neighborhood, and description, with clear button and empty-state reset.
- Category filter pills (`All`, `Music`, `Art`, `Talks`, `Sports`, `Campus`) with `aria-pressed` states and live result counter (`aria-live="polite"`).
- Date period selector (`All dates`, `December 2026`, `January 2027`) composable with search, category, and favorites filters.
- Favorites list (`My list`) persisted in browser `localStorage` (`citypulse-favorites-v1`) with strict ID validation, deduplication, and dedicated empty-favorites state.
- Accessible native `<dialog>` event-details modal with `closedby="any"` light-dismiss (plus pointer-boundary fallback), `Escape` dismissal, focus restoration, and backdrop scroll containment (`overscroll-behavior: contain`).
- Editorial **Featured Venues** showcase (`North Hall`, `Frame Gallery`, `Union Commons`) and client-only **Newsletter** demo form with native HTML5 validation and `aria-invalid` synchronization (no email is ever stored or transmitted).
- 100% self-contained CSS graphic posters (no copyrighted third-party images or external media dependencies) and responsive layout verified at `360 px`, `390 px`, `768 px`, `1280 px`, and `1440 px`.
- WCAG AA contrast ratios on both dark and light surfaces, high-contrast `:focus-visible` outlines, skip-to-content link, `@media (prefers-reduced-motion: reduce)`, and `@media (forced-colors: active)`.

## Technologies

- **Framework:** Next.js 15.5 (App Router, verified build on Next.js 15.5.29)
- **Language:** TypeScript 5.7 (`strict: true`)
- **UI Library:** React 19.1, `lucide-react` 0.468
- **Styling:** Tailwind CSS 3.4 + CSS Custom Properties (`app/globals.css`)
- **Runtime:** Node.js v22 LTS (verified on `v22.24.0` / npm `10.9.9`)
- **Architecture:** Frontend-only educational application (no backend, database, user accounts, payments, or external APIs)

## Run locally

1. Install Node.js LTS and npm.
2. In this directory (containing `package.json`), run:

```bash
npm install
npm run typecheck
npm run build
npm run start
```

3. Open `http://localhost:3000` (or run `npm run dev` for hot-reloading development).

## Verification summary

- `npm run typecheck` (`tsc --noEmit`): 0 errors.
- `npm run build` (`next build`): static prerendering succeeded (`/`, `/_not-found`, `/icon.svg`, First Load JS `112 kB`).
- Real-browser QA verified all 10 functional scenarios (initial 12 cards, search `FUTURE` / `Afterglow` / `no-match-xyz`, all 5 categories, December 2026 & January 2027 periods + combined filter, `My list` favorites & reload persistence, native `<dialog>` save/Escape/X/backdrop/focus return, demo newsletter validation, keyboard navigation, and 0 px horizontal overflow at `360×800`, `390×844`, `768×1024`, `1280×900`, `1440×900` with 0 console and 0 network errors).

## License

Educational student project. Visual identity, poster graphics, and event records are original fictional demonstration material.
