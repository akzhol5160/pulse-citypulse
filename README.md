# PULSE — CityPulse

**Introduction to Web Design | Topic 3: City Events Guide — CityPulse**

Prepared by: **Аяла Бақытбек**  
Group: **ИСУ-25-1-1**  
Instructor: **Semenyuk Vladislav**  
Manash Kozybayev North Kazakhstan University — International Campus, Petropavlovsk, 2026.

PULSE is a colorful, mobile-first city events discovery website. **All twelve events, venue names, locations and schedules are explicitly fictional demonstration content**, not real events available for booking.

## Live links (add only after confirmed publication)

- GitHub: `TO_BE_FILLED_AFTER_PUBLICATION`
- Vercel: `TO_BE_FILLED_AFTER_PUBLICATION`

## Features

- 12 typed events across Music, Art, Talks, Sports, Campus.
- Search by title, category, venue, descriptions, neighborhood.
- Filter by category and by the December 2026 / January 2027 date period.
- Save and remove favorites (persisted to localStorage with validation).
- Favorites-only view with empty state, live counters and reset.
- Accessible native `<dialog>` for detailed descriptions and schedule, keyboard Escape dismissal.
- Featured venue editorial section and a client-only demo newsletter form (no email sent or saved).
- Responsive 360 px / 390 px / 768 px / 1280 px layout; custom artwork made entirely in CSS.
- Semantic HTML, ARIA labels, accessible native controls, Tailwind CSS + custom properties.

## Technologies

Next.js App Router, TypeScript, React, Tailwind CSS, custom CSS, lucide-react. No backend, database, accounts, payments, or external data API.

## Run locally

1. Install the current Node.js LTS and npm.
2. In this exact directory (contains `package.json`) run:

```bash
npm install
npm run typecheck
npm run build
npm run dev
```

3. Open `http://localhost:3000`.

## Testing checklist

- Search for `FUTURE` and then for `no-match-xyz`; use Reset to restore all.
- Filter Music, Art, Talks, Sports and Campus.
- Select December 2026, then January 2027; clear date and category filters.
- Save two events and toggle the favorites-only view; reload and verify persistence.
- Open an event and close via Escape, X, and clicking outside the modal.
- Try entering an invalid email in the newsletter form; verify native validation and demo success message.
- Use keyboard navigation; inspect contrast, focus rings, no console errors.
- Check 360, 390, 768, 1280, 1440 viewport widths.

## Important note

`PULSE_Standalone_Preview.html` in the packaging parent directory is a **separate offline visual prototype**. It is not an executable Next.js build and must not be presented as production proof in the report.

## License

Educational student project. Design and event content are original demo material.
