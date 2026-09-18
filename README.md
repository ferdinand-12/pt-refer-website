# Pt.ReFer — Company Website

Official portfolio/company website for **Pt.ReFer** ("Your Technology Partner"), built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Production build:

```bash
npm run build
npm run start
```

Ready to deploy to Vercel as-is (`vercel deploy`).

## Project structure

```
app/
  page.tsx              → homepage, assembles all sections
  layout.tsx             → fonts, metadata
  projects/[slug]/       → project detail pages
  robots.ts, sitemap.ts  → SEO
components/               → one component per section (Navbar, Hero, Services, ...)
data/                      → all editable content lives here, separate from UI
  services.ts
  solutions.ts             → solutions + "How We Work" process steps
  projects.ts               → featured project + concept projects
public/
  logo/                    → placeholder logo (SVG)
  images/                  → OG cover image (SVG)
```

## Replacing placeholder content

Everything that's a placeholder is isolated so it's easy to swap out:

- **Logo** — replace `public/logo/logo-placeholder.svg`, or update the text
  wordmark in `components/Navbar.tsx` / `components/Footer.tsx`.
- **Contact info** — edit `components/Contact.tsx` (email, phone, city).
- **Social links** — edit the `socials` array in `components/Footer.tsx`.
- **Projects** — edit `data/projects.ts`. The `featuredProject` object is the
  real, in-development project (Adaru Property Employee App); everything in
  `conceptProjects` is explicitly labeled "Concept Project" in the UI and
  should stay that way unless it becomes a real engagement.
- **Services / Solutions / Process steps** — `data/services.ts` and
  `data/solutions.ts`.
- **Project visuals** — `components/ProjectGlyph.tsx` generates lightweight
  abstract SVG placeholders per project (no external images, nothing to break).
  Swap in real screenshots later by replacing the `<ProjectGlyph />` usage in
  `components/FeaturedWork.tsx` and `app/projects/[slug]/page.tsx` with a
  `next/image` pointing at files you add to `public/projects/`.
- **Metadata / OG image** — `app/layout.tsx` (title, description) and
  `public/images/og-cover.svg`.

## Notes

- Fonts (Space Grotesk, Inter) are self-hosted via `@fontsource` packages —
  no runtime calls to Google Fonts, so the build works in restricted/offline
  network environments.
- No fabricated clients, testimonials, statistics, or team/experience claims
  are present anywhere in the copy, per the project's content-honesty
  requirement — keep it that way as real content comes in.
- Color tokens, spacing, and radii are defined once in `app/globals.css`
  under `:root` / `@theme inline` — change brand colors there and they
  propagate everywhere.
