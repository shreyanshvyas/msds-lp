# Images

`og-cover.jpg` in this folder is a generated placeholder (brand colors only,
labeled "OG PLACEHOLDER — REPLACE BEFORE LAUNCH") standing in for a real
1200×630 social-share image. Replace it before launch.

All other imagery on the landing page (hero, program overview, gallery)
currently points to remote Unsplash placeholder URLs, configured in
`next.config.js` under `images.remotePatterns`. Every one of those `<Image>`
components has an `alt` attribute prefixed `TODO-REPLACE-...` describing what
real photo should go there. Two ways to swap them in:

1. **Use real brochure/campus photography as remote URLs** — replace the
   `src` in the relevant component (`components/Hero.tsx`,
   `components/ProgramOverview.tsx`, `components/ImageGallery.tsx`) with your
   CDN/asset URL, and add that domain to `images.remotePatterns` in
   `next.config.js`.
2. **Use local files** — drop the images in this folder (e.g.
   `public/images/hero-campus.jpg`) and change the `src` prop to
   `/images/hero-campus.jpg`.
