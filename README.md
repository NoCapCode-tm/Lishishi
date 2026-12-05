# Lishishi Showroom

> Connecting Global Fashion Brands with South Korea’s Luxury Market.

**Live Custom Domain:** [`lishishishowroom.nocapcode.cloud`](https://lishishishowroom.nocapcode.cloud/)  
**Official Brand Website:** [`www.lishishishowroom.com`](https://www.lishishishowroom.com)

---

## Brand Overview

**Lishishi Showroom** is an elite fashion service and distribution hub operating at the strategic intersection of the South Korean and international fashion sectors. Based in **Seoul, South Korea** and founded in **2025**, the showroom serves as a premier gateway for global market expansion—managing a curated portfolio of contemporary luxury brands from diverse cultural and geographic origins.

By seamlessly bridging the creative dynamism of independent global labels with sophisticated cross-cultural infrastructure, Lishishi Showroom aligns international luxury standards with contemporary East Asian retail trends to secure high-equity placement across top-tier luxury channels.

- **Industry:** Retail Apparel and Fashion
- **Headquarters:** Seoul, South Korea
- **Leadership:** Haie Jung Yoon — Founder & Director
- **Company Size:** 2–10 specialists
- **Direct Desk:** `010-4362-5038` (`+82-10-4362-5038`)
- **Specialties:** Wholesale, Retail, Fashion Brand Incubation, Seoul Showroom, Luxury Fashion, Fashion Distribution, Luxury Retail, Contemporary Luxury, Global Labels, Fashion Hub

---

## Architecture & Engineering Highlights

### 1. Modular React + CSS Modules Architecture (`.jsx` + `.module.css`)
- Pure React 19 component architecture with isolated component styles (`Navbar`, `NavigationDrawer`, `Hero`, `Gateway`, `Capabilities`, `MaisonShowcase`, `Leadership`, `InquiryCTA`, `Footer`, `DetailModal`, `InquiryModal`, `CustomCursor`, `BrandMark`).
- Single source of truth for copy, metadata, portfolio dossiers, and contact profiles in [`src/data/showroomData.js`](src/data/showroomData.js).

### 2. Responsive Fluid Scale (4K Desktop to Mobile)
- Fluid design tokens in [`src/styles/tokens.css`](src/styles/tokens.css) using `clamp()` across viewports from `320px` mobile devices, `768px` tablets, `1440px` laptops/desktops, up to `2560px–3840px` 4K ultra-wide displays (`--container-max: clamp(1200px, 84vw, 2400px)`).
- Asymmetric desktop editorial grids gracefully collapse into single-column and two-column mobile layouts without horizontal overflow or layout shift.

### 3. Luxury GSAP + Lenis Choreography & Custom Hooks
- **`useLenisScroll`**: Synchronizes Lenis smooth inertia scrolling with GSAP's `ticker` and `ScrollTrigger.update` for high-fashion agency scroll cadence.
- **`useSectionReveal`**: Masked line-by-line typography clip reveals (`[data-reveal-line]`), architectural hairline rules (`[data-reveal-rule]`), and editorial image curtain wipes (`[data-reveal-curtain]`) with counter-scale settle.
- **`useParallax`**: Desktop-scoped `gsap.matchMedia` scrubbed parallax depth on featured editorial imagery and staggered capability cards.
- **`useMagnetic`**: Pointer-tracked subtle magnetic pull on primary buttons and navigation triggers for fine-pointer devices.
- **`useScrollState`**, **`useBodyScrollLock`**, and **`useShareLink`**: Real-time top progress bar, active landmark observer, accessible modal focus/scroll locks, and one-click showroom link sharing.
- Full `prefers-reduced-motion: reduce` support across all GSAP timelines and CSS transitions.

### 4. Technical SEO, SSR Prerendering & Schema.org `@graph`
- **Build-Time SSR Prerendering ([`scripts/prerender.mjs`](scripts/prerender.mjs))**: Injects full semantic React HTML (`<header>`, `<main>`, `<section>`, single `<h1>`, `<footer>`) directly into `dist/index.html` at build time—eliminating CSR empty-shell delays for search engines and AI search crawlers (`Googlebot`, `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `Yeti`).
- **Pre-rendered Schema.org JSON-LD `@graph` ([`index.html`](index.html))**: Includes `Organization`, `LocalBusiness` / `WholesaleStore`, `Person` (Haie Jung Yoon), `WebSite`, `WebPage`, `BreadcrumbList`, and `ItemList` of luxury services.
- **Discovery & Crawler Hygiene**: Includes [`public/robots.txt`](public/robots.txt), [`public/sitemap.xml`](public/sitemap.xml), [`public/llms.txt`](public/llms.txt), [`public/site.webmanifest`](public/site.webmanifest), [`public/.well-known/security.txt`](public/.well-known/security.txt), and genuine HTTP 404 handling via [`public/404.html`](public/404.html).

---

## Official Profiles & Sharing Links

- **Company Website:** https://www.lishishishowroom.com
- **GitHub Pages Custom Domain:** https://lishishishowroom.nocapcode.cloud
- **LinkedIn (Company):** https://www.linkedin.com/company/lishishi-showroom/
- **Instagram:** https://www.instagram.com/lishishishowroom/
- **LinkedIn (Founder — Haie Jung Yoon):** https://www.linkedin.com/in/haie-jung-yoon-451798151/

All official profiles and one-click social sharing links (`Copy Link`, `Web Share`, `LinkedIn`, `X`, `Email`) are integrated directly into the site footer and navigation drawer.

---

## Deployment (`deploy.yml` & CNAME)

Automated deployment to GitHub Pages is configured in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. Installs dependencies (`npm ci`) on push to `main`.
2. Builds both the Vite client bundle and SSR prerendered HTML (`npm run build`).
3. Writes `lishishishowroom.nocapcode.cloud` to `dist/CNAME` alongside [`public/CNAME`](public/CNAME).
4. Runs automated post-build SEO & Schema verification (`npm run seo:check` via [`scripts/verify-seo.mjs`](scripts/verify-seo.mjs)) checking `<title>`, meta descriptions, canonical tags, Open Graph tags, JSON-LD `@graph` validity, prerendered `<main>` content, and social link parity.
5. Publishes the verified artifact to GitHub Pages.

### Local Development

```bash
npm install
npm run dev
```

### Production Build & SEO Verification

```bash
npm run build
npm run seo:check
npm run preview
```
