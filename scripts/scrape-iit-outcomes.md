# Sourcing real Illinois Tech outcomes data

`https://elevate.iit.edu/graduates-outcomes/` renders its numbers client-side
via a uConnect JS widget — a plain server fetch (as used in
`lib/iit-outcomes.ts`) only returns the page shell, no figures. This file is
a checklist, not a bundled dependency, so the base install stays lightweight.

## Option A — headless browser export (recommended)

1. In a separate, one-off Node script (not part of the Next.js build):
   ```bash
   npm install --no-save playwright
   npx playwright install chromium
   ```
2. Load the page, select "Class of 2025" (or the desired year) and "All
   Schools" / the relevant program filter, wait for the chart widgets to
   render, then read the rendered DOM text/values for:
   - First Destination employment breakdown
   - Starting salary distribution
   - Top employers
   - Employment locations (US states / countries)
3. Write the result as JSON matching the `IitOutcomesData` shape in
   `lib/iit-outcomes.ts`, saved to `src/data/iit-outcomes.json` at the project
   root (create the `data/` folder — it is gitignored-safe to keep local, or
   commit it once populated with real, verified figures).
4. Re-run `npm run build` — `getOutcomesData()` automatically prefers
   `src/data/iit-outcomes.json` over the sample data once that file exists.

## Option B — request the export directly

Illinois Tech Career Services can be asked for the underlying dataset:
careerservices@iit.edu. This avoids scraping entirely and is the more
reliable path for a partnership-facing page.

## Do not

Do not regex/string-scrape the static HTML for numbers — none are present in
it, so any "extraction" from it would be fabricated, not real data.
