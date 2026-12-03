# Rijan Maharjan — SEO Portfolio

A premium, editorial portfolio for Rijan Maharjan, an aspiring SEO professional in Kathmandu, Nepal. The site documents academic and practice work across technical SEO, search intent, AEO, and GEO — with a deliberate rule: **no invented clients, rankings, traffic, conversions, certifications, or awards.**

Built with React, Vite, Tailwind CSS v4, Framer Motion, and Lucide. Every public route is statically prerendered with its own title, description, canonical, Open Graph tags, and structured data.

## Stack

- React 19 + Vite 6
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Framer Motion (mobile navigation)
- Lucide icons
- React Router 7
- Prerendering via a small Vite SSR build + `renderToString`

## Getting started

```bash
npm install
npm run dev
```

The dev server runs the single-page app. In production, `npm run build` creates static HTML for every route.

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build the client, build the SSR entry, prerender all routes |
| `npm run preview` | Preview the production build locally |
| `npm run verify` | Check titles, metadata, headings, JSON-LD, links, and sitemap coverage |
| `npm run lint` | Run ESLint |
| `npm run assets` | Regenerate `og-image.png`, `apple-touch-icon.png`, and the CV PDF |
| `npm run cv` | Regenerate only `public/rijan-maharjan-cv.pdf` |

## Architecture

```
src/
├── components/        Shared UI (nav, footer, cards, visuals, SEO manager)
├── data/              Single sources of truth for site, projects, posts, skills, tools, FAQs
├── lib/               SEO metadata + small utilities
├── pages/             Route-level pages (home, insights index, article, project, 404)
├── sections/          Homepage sections
├── App.jsx            Route table
├── entry-server.jsx   SSR entry used by the prerender step
└── main.jsx           Hydrates prerendered HTML, falls back to client render
scripts/
├── prerender.mjs      Injects rendered HTML + per-route metadata into dist
├── generate-assets.mjs
└── generate-cv.mjs
```

Content lives in `src/data`. Update a post, project, skill, tool, or FAQ there and every listing, detail page, sitemap entry, and schema block follows from it.

## SEO architecture

- **Static prerendering.** `scripts/prerender.mjs` renders `/`, `/insights`, all ten articles, all four case studies, and `/404` into real HTML files. Direct visits do not wait for JavaScript.
- **Per-route metadata.** `src/lib/seo.js` returns a unique title, description, canonical, robots directive, Open Graph/Twitter data, and JSON-LD for every route. The same function feeds the client-side head manager and the build step.
- **Structured data.** Person, WebSite, ProfilePage, FAQPage, Article, CreativeWork, BreadcrumbList, and CollectionPage graphs.
- **Semantic markup.** One `h1` per page, ordered headings, landmarks, descriptive link text, skip link, native `<details>` FAQ (answers stay in the DOM), and accessible form labels.
- **Crawl files.** `public/robots.txt` and `public/sitemap.xml` are the committed defaults; `npm run build` regenerates both in `dist/` from the site data so new posts and projects are included automatically.
- **Internal linking.** Articles link to related articles, case studies, and homepage sections using descriptive anchor text.
- **Images.** The hero portrait is served from `public/portrait/` as AVIF, WebP, and JPEG at 880×1100, with explicit dimensions, eager loading, and descriptive `alt` text.

## Design system

Dark ink (`#080a0f`) and warm paper (`#f1eee6`) sections alternate with lime (`#c9f26b`), mint (`#74e3c1`), and amber (`#ffc978`) accents. Instrument Serif carries display headlines, Inter Tight handles body copy, and JetBrains Mono is reserved for labels and metadata. Motion is restrained and respects `prefers-reduced-motion`.

Tokens and reusable classes (`.btn`, `.panel`, `.tag`, `.level-pill`, `.prose-article`, grid/glow backgrounds) live in `src/index.css`.

## Honesty policy

- Skill and tool levels are self-assessed: **Foundational**, **Practicing**, or **Learning**.
- Projects are clearly labelled academic, practice, or training work.
- Result sections state what was not measured instead of inventing outcomes.
- The CV is generated from the same documented facts as the site.

If you add a real, verifiable result later, include the date range, the measurement method, and the context. Do not add a number without them.

## Replace before publishing

1. **Domain** — `SITE.url` in `src/data/site.js` (currently `https://rijanmaharjan.com.np`). Also update `public/robots.txt` and `public/sitemap.xml`.
2. **LinkedIn** — `SITE.linkedin` in `src/data/site.js` (currently a placeholder profile URL).
3. **Portrait** — `public/portrait/rijan-maharjan-880.{avif,webp,jpg}`. Replace all three with the same 4:5 crop when updating the photo, and keep the `880×1100` dimensions and descriptive `alt` text in `src/components/HeroVisual.jsx`.
4. **Contact form** — the form composes a `mailto:` message and stores nothing. To use a form service, post to its endpoint from `src/sections/Contact.jsx` and add a success state.
5. **CV** — edit `scripts/generate-cv.mjs`, then run `npm run cv`. Keep the PDF to one page and ATS-friendly.
6. **OG image and icon** — edit `scripts/generate-assets.mjs`, then run `npm run assets`.
7. **Year** — `SITE.year` in `src/data/site.js`.

## Deploying

The build output is a static `dist/` directory. Deploy it to Netlify, Vercel, Cloudflare Pages, or any static host.

- Prerendered routes are written as `route/index.html`, so they work without rewrite rules on most hosts.
- `dist/404.html` is used for unknown paths on Netlify and Vercel.
- If your host only serves `index.html` for unknown paths, add a catch-all rewrite so client-side routing can render the 404 page.
- Ensure HTTPS and a single canonical host (with or without `www`) before submitting the sitemap.

## Accessibility & performance notes

- Keyboard-visible focus styles, skip link, semantic landmarks, labelled controls, and `aria-live` form feedback.
- Reduced-motion support for scroll reveals, smooth scrolling, and animations.
- No web-font blocking beyond the Google Fonts stylesheet; system fallbacks are defined.
- The production JavaScript bundle is intentionally small in scope but includes Framer Motion and React Router. If you need a stricter budget, lazy-load below-the-fold homepage sections or replace the mobile menu animation with CSS.
