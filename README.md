# M.S. Data Science — edept x Mahindra University x Illinois Tech

Landing page for the dual-degree M.S. in Data Science delivered by **edept**
with **Mahindra University** (India) and **Illinois Institute of Technology,
Chicago**. **React + Vite + TypeScript + Tailwind CSS**, Framer Motion,
Chart.js.

> This is a **rebuild** of an earlier Next.js version of this project onto
> Vite, per request. The biggest structural difference: Vite is a
> client-only build tool with no server/API routes, so lead capture now
> posts directly from the browser to a webhook (see "Lead capture &
> security" below) instead of going through a Next.js API route.

## Quick start

```bash
npm install
npm run dev       # http://localhost:5173
```

Production build:

```bash
npm run build
npm run preview    # serve the built dist/ locally to sanity-check it
```

Lint / format:

```bash
npm run lint
npm run format
```

## Environment variables

Copy `.env.example` to `.env` and fill in what you have:

```bash
cp .env.example .env
```

| Variable | Required? | Purpose |
|---|---|---|
| `VITE_LEAD_WEBHOOK_URL` | Recommended | Where the lead form POSTs directly from the browser. Without it, leads are only logged to the browser console. |
| `VITE_ANALYTICS_ID` | Optional | GA4 Measurement ID. Leave blank to disable analytics entirely. |
| `VITE_APPLY_URL` | Optional | Where the "apply" link points, if different from the in-page lead form. |

All Vite env vars must be prefixed `VITE_` to be exposed to the browser — see
[Vite's env docs](https://vitejs.dev/guide/env-and-mode.html).

## Lead capture & security (read this before launch)

The earlier Next.js version of this project validated leads server-side via
an API route, with a stateless CSRF token and a rate limiter. **Vite has no
server, so none of that server-side protection can carry over as-is.** The
current implementation:

- Validates the form client-side (Zod) before sending.
- POSTs directly from the browser to `VITE_LEAD_WEBHOOK_URL`.
- Uses a honeypot field (`companyWebsite`) and a minimum-fill-time heuristic
  (`formOpenedAt` — rejects submissions faster than ~3 seconds) as
  best-effort bot deterrents. **Neither is real security** — a determined
  bot can bypass both.
- Has **no CSRF protection** and **no rate limiting**, because both require
  a server to enforce.

**If you need real protection** (recommended before a public launch), put a
small serverless function in front of the webhook instead of calling it
directly from the browser — e.g. a single Vercel/Netlify/Cloudflare Worker
function that re-validates the payload, applies rate limiting, and only then
forwards to your real webhook/CRM. That reintroduces exactly the
CSRF-token + rate-limit pattern the Next.js version had; it's a small amount
of code (a dozen lines) but does require picking a hosting target, so it's
left as a follow-up rather than bundled here.

## What's real vs. placeholder — read this before publishing

This project was built from two source documents: the brochure
*"M.S. Data Science, IITC x MU - 11 Feb, 2026"* and an Illinois Tech Graduate
College Career Outcomes export (Class of 2025). Content from those sources is
used directly; anything not in them is clearly marked so nothing fabricated
gets mistaken for verified fact.

### Confirmed / real (safe to publish as-is)
- Full curriculum for both tracks (`src/lib/program-data.ts` → `curriculum`)
- The 7-step admission journey (now an interactive timeline) and 3-point
  admission criteria
- Single intake: **March 2026**
- Rankings: #1 in Illinois / #22 in U.S. for best salaries of graduates, #30
  Best Value School, #94 Best Graduate Schools in Computer Science, #117 Best
  National University — all *U.S. News & World Report (2025)*
- Stats: 1500+ Placements, 400+ Companies, 1000+ Publications, 80+ Awards
- Graduate outcomes (`src/data/iit-outcomes.json`): 85.6% employed full-time,
  5.8% seeking employment, $72,000 median / $78,014 mean starting salary,
  real top-employer ranked list, real country placement breakdown
- No GRE required, visa support, STEM OPT (up to 36 months) — all explicitly
  stated in the brochure
- Cost messaging is **qualitative only** ("best value," no exact tuition
  figures) — per instruction, not because the number is unknown

### ⚠️ Still open — confirm before launch
- **Total program duration.** The brochure's own banner says "6 months in
  India"; no total program length is printed anywhere in the document.
  The site currently states only the confirmed India-phase length (6
  months) and leaves the USA-phase length/total as `TODO` in
  `src/lib/program-data.ts` (`program.structure[1].duration`,
  `program.durationMonths`). Search the codebase for `TODO: confirm
  duration` and fill in once you have the number.
- **Company logos.** `src/components/CompanyLogos.tsx` renders 12 placeholder
  slots. Drop real logo files in `public/images/logos/` and replace each
  placeholder `<div>` with an `<img>` per the comment in that file.
- **OG/social share image.** `public/images/og-cover.jpg` is a generated
  placeholder (brand colors only, labeled "REPLACE BEFORE LAUNCH").
- **All other photography.** Hero, program overview, and gallery images are
  Unsplash placeholders. Every `<img alt="...">` is prefixed
  `TODO-REPLACE-...` describing what should go there — see
  `public/images/README.md` for how to swap them in.
- **Fonts.** Anton/DM Sans are self-hosted via `@fontsource` packages (no
  external font-fetch at build time). If the brochure specifies different
  font files, see `public/fonts/README.md` to switch to local font files.

## Design fixes in this revision

- **Container width:** the page container is now `max-w-content` (90rem /
  ~1440px, defined in `tailwind.config.ts`) instead of the previous ~1280px,
  so the layout uses more of the screen on large desktop monitors.
- **Type scale:** base body copy is now ~17px (Tailwind's `text-base`
  redefined in `tailwind.config.ts`) instead of the default 16px/14px mix,
  and several component paragraphs that were set at `text-sm` were bumped to
  `text-base` for readability (FAQ answers, USP descriptions, footer blurb,
  employer list, etc.). Labels, eyebrows, buttons, and form field labels
  intentionally stay smaller.
- **Heading weight:** previously *every* `h1`-`h4` tag was forced onto the
  Anton display font globally, which made secondary headings (card titles,
  etc.) look overly bold/blocky. Now only `h1`/`h2` (hero and section
  titles) use Anton; `h3`/`h4` default to DM Sans at `font-semibold` — see
  the comment in `src/index.css`.
- **Interactive admission timeline:** `AdmissionJourney.tsx` is now a
  clickable vertical stepper — click any of the 7 steps to jump to it, use
  Previous/Next to walk through, and a scroll-linked progress line fills as
  you scroll past the section.
- **Two-track curriculum cards:** `CurriculumOverview.tsx` now shows a flag
  emoji + country label per card (🇮🇳 India / 🇺🇸 United States), a subtle
  flag-color-inspired background wash (saffron/green for the India card,
  navy/red for the US card — decorative accents, not literal flag
  reproductions), and a "Get program details" CTA button on each card that
  opens the lead form.

## Project structure

```
index.html            # SEO meta tags, Open Graph, JSON-LD (Course schema)
src/
  main.tsx             # entry point
  App.tsx              # composes the whole page, holds lead-modal open state
  index.css            # Tailwind layers, font imports, heading-weight fix
  components/          # one file per section (see below)
  lib/
    program-data.ts     # ALL program copy — curriculum, USPs, FAQs, rankings, stats
    iit-outcomes.ts      # outcomes data (static import from src/data/iit-outcomes.json)
    validations.ts       # Zod schema shared by the form
  data/
    iit-outcomes.json    # real Illinois Tech Class of 2025 outcomes data
public/
  fonts/README.md         # how to swap in brochure-specific font files
  images/README.md         # how to swap placeholder photography for real assets
  images/logos/             # drop real employer logos here
scripts/
  scrape-iit-outcomes.md   # how to refresh outcomes data in future (the source
                           # page is a client-rendered dashboard, not scrapable
                           # with a plain fetch — see that file for the approach)
```

### Component map

| Component | Section |
|---|---|
| `Header` | Sticky nav + "Request Info" CTA |
| `Hero` | Image-forward hero, primary CTA |
| `StatsRankings` | Placements/companies/publications/awards stats + U.S. News rankings |
| `USPGrid` | Six-tile USP grid (cost, rankings, placement, no GRE, STEM OPT, visa) |
| `ProgramOverview` | Program description + eligibility |
| `CurriculumOverview` | Both tracks' module lists, flag accents, per-track CTA |
| `AdmissionJourney` | Interactive 7-step timeline/stepper |
| `OutcomesCharts` | Interactive Chart.js visualizations (employment, salary, employers, countries) |
| `ImageGallery` | Responsive photo grid |
| `CompanyLogos` | Placeholder logo grid (drop real logos in later) |
| `FAQ` | Accordion FAQ |
| `Footer` | Contact + legal links |
| `StickyApplyBar` | Mobile sticky CTA |
| `LeadModal` / `CTAForm` | Lead capture modal + validated form |

## Deployment

This is a static single-page app after `npm run build` (output in `dist/`) —
deploy `dist/` to any static host: Vercel, Netlify, Cloudflare Pages, GitHub
Pages, S3+CloudFront, etc. Set the `VITE_*` environment variables in your
host's build settings before building, since Vite inlines them at build
time (they are not read at runtime).

## A note on the outcomes data source

`https://elevate.iit.edu/graduates-outcomes/` renders its figures via
client-side JavaScript — a plain fetch only returns the page shell, not the
numbers. The real numbers in `src/data/iit-outcomes.json` were supplied
directly rather than scraped. See `scripts/scrape-iit-outcomes.md` for how to
refresh this data in future (headless-browser export, or a direct request to
Illinois Tech Career Services).
"# msds-landing-page" 
