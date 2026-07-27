# Fonts

edept's brand system specifies **Anton** (headings) and **DM Sans** (body).
Both are loaded via the `@fontsource/anton` and `@fontsource/dm-sans` npm
packages (imported in `app/layout.tsx`), which bundle the actual font files
inside `node_modules`. This means:

- No files need to live in this folder for the current build.
- The production build never depends on reaching `fonts.googleapis.com` —
  everything is self-hosted from the npm package.

## If the brochure specifies different/custom fonts

1. Drop the `.woff2` (preferred) or `.ttf` files here, e.g.:
   ```
   public/fonts/BrochureHeading-Bold.woff2
   public/fonts/BrochureBody-Regular.woff2
   ```
2. In `app/layout.tsx`, remove the `@fontsource/*` imports and add
   `next/font/local` instead:
   ```ts
   import localFont from 'next/font/local';

   const heading = localFont({
     src: '../public/fonts/BrochureHeading-Bold.woff2',
     variable: '--font-anton',
     display: 'swap',
   });

   const body = localFont({
     src: '../public/fonts/BrochureBody-Regular.woff2',
     variable: '--font-dm-sans',
     display: 'swap',
   });
   ```
   Apply the variables on the `<html>` tag (`className={\`${heading.variable} ${body.variable}\`}`)
   and update `tailwind.config.ts`'s `fontFamily.heading` / `fontFamily.body`
   back to `['var(--font-anton)', ...]` / `['var(--font-dm-sans)', ...]`.
