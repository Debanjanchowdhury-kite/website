# Northbound — Marketing Site Architecture

A production-grade marketing site scaffold built on Next.js 14 (App Router).
Engineered for Core Web Vitals, Generative Engine Optimization (GEO), and
cinematic-but-restrained motion. This README is the architectural reference
that complements the code.

## Stack

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | Next.js 14 (App Router) | RSC + SSG + per-route ISR; first-class metadata and sitemap APIs |
| Language | TypeScript (strict) | Type-safe content + schema graph |
| Styling | Tailwind CSS 3 | Token-driven design system, tree-shaken to a tiny bundle |
| Motion | Native IntersectionObserver + `requestAnimationFrame` + Canvas | Zero animation library; main-thread cost stays near zero |
| Hosting target | Vercel / Cloudflare Pages | Edge runtime for `/api/lead`, static for everything else |

## Getting started

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm run start
npm run typecheck
```

## Phase 1 — Technical architecture & advanced SEO

### Rendering strategy
- All marketing routes are statically generated (`generateStaticParams` for
  `/services/[slug]` and `/case-studies/[slug]`).
- `/api/lead` uses the Edge runtime — sub-50ms response budget worldwide.
- `next.config.mjs` sets immutable cache headers on `/_next/static/*` and
  strict transport security on every route.

### Generative Engine Optimization (JSON-LD)
The schema graph is composed of small, reusable components in
`components/schema/JsonLd.tsx`. Each page injects only the nodes it owns:

| Component | Nodes emitted | Used on |
| --- | --- | --- |
| `OrganizationSchema` | `Organization`, postal address, contact points, `sameAs` | Root layout |
| `WebSiteSchema` | `WebSite` + `SearchAction` | Root layout |
| `ServiceSchema` | `Service` with provider `@id` link to org | `/services/[slug]` |
| `FAQSchema` | `FAQPage` → `Question` → `Answer` | `/services/[slug]` |
| `BreadcrumbSchema` | `BreadcrumbList` | Every interior page |
| `CaseStudySchema` | `Article` | `/case-studies/[slug]` |

Nodes reference each other by `@id` (e.g. every `Service.provider` points at
`Organization#organization`) so crawlers and LLMs build a single, connected
graph rather than disconnected JSON islands.

LLM crawlers (`GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`) are
explicitly allowed in `app/robots.ts`.

### Crawl-budget hygiene
- One canonical per page via Next.js `alternates.canonical` (set in
  `lib/seo.ts`).
- Permanent redirects collapse known duplicate routes (`/home` → `/`,
  `/services/index` → `/services`) in `next.config.mjs`.
- `app/sitemap.ts` emits a single sitemap with per-route `changeFrequency`
  and `priority` — case studies use their `datePublished` as `lastModified`.
- `/api/*`, `/_next/*`, and `/legal/draft/*` are disallowed in robots.

### Performance budget
- INP target < 200ms: only three client components ship JS (`Header`,
  `Reveal`, `Parallax`, `MagneticButton`, `LiquidCanvas`, `LeadForm`).
  Everything else is RSC and never reaches the browser.
- FCP target < 1.5s: no web-font requests in the critical path; system stack
  fallback is the default and the design tokens use `clamp()` for type so
  font-size jumps cannot trigger CLS.
- The hero canvas is gated on `pointer: fine` + `prefers-reduced-motion: no-preference`
  so mobile devices never pay the cost.

## Phase 2 — Design system & cognitive ergonomics

### Tokens (`tailwind.config.ts`)
- Neutral scale `ink-{50…900}`, accent (`#ff5b3a`), signal (`#1f7aff`).
- Display type uses `clamp()` so headlines breathe from 320px to 1920px
  without a single media query.
- `spacing.section` and `spacing.gutter` are the only vertical and grid
  rhythm primitives — every section uses them, which is what makes the
  asymmetric grid feel like a single system rather than nine pages.

### Layouts
- **Z-pattern landing** — Hero (`components/sections/Hero.tsx`) sequences
  eyebrow → headline → body → CTA cluster diagonally, with the stat block
  weighted to the lower right as the eye's terminal anchor.
- **F-pattern editorial** — Service and case study pages stack heading, lead
  paragraph, then left-aligned scanning chapters with a sticky left rail.
- **12-column asymmetric grid** — `.container-grid` in `globals.css`; every
  major section consumes uneven column spans (5/7, 8/4, 4/8) to avoid the
  bilateral monotony of a centered template.

### Navigation
- Sticky `Header` transitions to a translucent, blurred surface after 8px of
  scroll (`data-scrolled="true"`).
- Hovering "Services" opens the `MegaMenu` — three columns (Acquisition,
  Experience, Platform) that internally link to every service page, passing
  link equity without cluttering the viewport.
- Mobile collapses to a single-column overlay with no JS dependency on a
  third-party menu library.

### Forms
- `LeadForm` is a single-column vertical stack with top-aligned persistent
  labels.
- Each input declares the correct `inputMode` and `autoComplete` so iOS and
  Android surface the right keyboard.
- Errors render inline, are wired to `aria-describedby` and `aria-invalid`,
  and never block the user from continuing to fill out other fields.
- A hidden honeypot (`company_website`) catches bot submissions without a
  CAPTCHA tax on real users.

## Phase 3 — Motion design

### `Reveal` (`components/motion/Reveal.tsx`)
A single IntersectionObserver per element. On first intersection: opacity
0→1, translateY 16px→0, `cubic-bezier(0.16, 1, 0.3, 1)` over 700ms. The
observer disconnects after the first hit so it costs nothing afterwards.

```tsx
<Reveal delay={120}>
  <h2>...</h2>
</Reveal>
```

### `Parallax` (`components/motion/Parallax.tsx`)
- Subscribes to `requestAnimationFrame` only while the element is in
  view (gated by IntersectionObserver).
- Bails out entirely under `prefers-reduced-motion: reduce`.
- Uses `transform: translate3d(...)` — never `top`/`margin` — so the
  effect stays on the compositor thread.

### `LiquidCanvas` (`components/sections/LiquidCanvas.tsx`)
A 2D canvas (not WebGL) renders four colored blobs with radial gradients
into a `lighter` composite, then CSS blur softens it into a liquid hero
backdrop. Falls back to nothing on coarse pointers — the static gradient
behind it is the design.

### `MagneticButton` (`components/motion/MagneticButton.tsx`)
Pointer-tracking transform on hover with a damped return. Disabled under
`prefers-reduced-motion`.

### Skeletons
`.skeleton` (in `globals.css`) is a shimmer gradient on `bg-[length:200%_100%]`
animated by `@keyframes shimmer`. Used in `app/loading.tsx` to keep the
shell visible while RSCs stream.

## Phase 4 — Content & funnel

### Homepage (`app/page.tsx`)
Sequenced for the Z-pattern eye path then a vertical narrative descent:
`Hero → SocialProof → ServicesGrid → FeaturedCaseStudy → Testimonials → FooterCTA`.

### Service hubs (`app/services/[slug]/page.tsx`)
Content model: above-the-fold value prop + outcomes sidebar, methodology
ladder, long-form FAQ, related-services internal-link block. Every page
emits `Service` + `FAQPage` + `BreadcrumbList` JSON-LD so an LLM can answer
"what does Northbound's performance media practice include?" with a direct
citation.

### Case studies (`app/case-studies/[slug]/page.tsx`)
Headline-led editorial with an outcomes dashboard in the second viewport
(four metric tiles), followed by a chaptered narrative on a sticky-rail
F-pattern. The featured-card on the homepage parallaxes its cover.

## File map

```
app/
  layout.tsx                # OG, theme color, schema graph, header/footer
  page.tsx                  # Homepage funnel
  globals.css               # Tokens + reduced-motion guard
  loading.tsx               # Skeleton shell
  not-found.tsx             # Branded 404
  sitemap.ts | robots.ts    # Generated at build
  services/                 # Service hubs
  case-studies/             # Portfolio stories
  about/ | contact/         # Brand + lead capture
  api/lead/route.ts         # Edge-runtime form endpoint
components/
  layout/                   # Header, Footer, MegaMenu
  sections/                 # Homepage sections + LiquidCanvas
  motion/                   # Reveal, Parallax, MagneticButton
  forms/LeadForm.tsx        # Frictionless contact form
  schema/JsonLd.tsx         # Reusable JSON-LD nodes
content/                    # Typed content modules (services, case studies)
lib/                        # site config, SEO metadata builder
```

## Roadmap deferred from this scaffold

- Replace static client logos with a token-driven SVG set
- Wire `/api/lead` to an ESP (HubSpot, Customer.io, etc.)
- Add `next-mdx-remote` so editors can publish insights in MDX
- A/B framework via Vercel Edge Config + feature flags
- Visual regression via Playwright + Percy

The architecture is intentionally small — every addition above adds runtime
cost, so each must justify itself against the performance budget.
