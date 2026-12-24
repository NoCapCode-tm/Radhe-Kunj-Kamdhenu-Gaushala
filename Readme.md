# Radhe Kunj Kamdhenu Gaushala

Official static SSR-prerendered React + Vite + GSAP frontend for **Radhe Kunj Kamdhenu Gaushala & Cow Welfare Trust** (`CIN: U85500RJ2024NPL096593`), supporting cow rescue, daily fodder seva, veterinary medical care, and lifelong shelter in **Nathdwara, Rajsamand District, Rajasthan, India**.

- **Live Custom Domain (`CNAME`)**: `radhekunjkamdhenugaushala.nocapcode.cloud`
- **24/7 Emergency Rescue**: `+91 8279211383`
- **Email**: `kamdhenugaushala09@gmail.com`

## Architecture

- **Pure CSS Modules + Fluid Design Tokens (`tokens.css`)**: Zero Tailwind usage; responsive fluid scale from `320px` mobile to `3840px` 4K desktop.
- **Bidirectional GSAP Animations**: `ScrollTrigger` top-to-bottom and bottom-to-top animations (`onEnter`, `onLeave`, `onEnterBack`, `onLeaveBack`), scrubbed parallax frames, architectural hairline draws, and animated stat counters.
- **SSR Prerender + Client Hydration Sync**: `vite build` + `vite build --ssr src/entry-server.jsx` + `scripts/prerender.mjs` generating hydrated HTML for every route (`/`, `/about`, `/programs`, `/gallery`, `/transparency`, `/donate`, `/contact`, `/privacy`, `/terms`, `/refund`, plus `.html` route equivalents), `404.html` SPA recovery, `sitemap.xml`, and `CNAME`.
- **SEO / AEO / GEO Head System**: Unified `SEOHead` powered by `react-helmet-async` with Schema.org `@graph` (`NGO`, `AnimalShelter`, `WebSite`, `WebPage`, `BreadcrumbList`, `FAQPage`, `Service`, `ImageGallery`, `DonateAction`), Open Graph, Twitter cards, and `llms.txt`.
- **Zero Bundled Binary Images**: See [`public/image/README.md`](./public/image/README.md) for the complete image slot naming and placement map.

## Scripts

```bash
npm install
npm run dev        # Indexes public/image/ and launches Vite dev server
npm run build      # sync:images -> build:client -> build:ssr -> sync:prerender
npm run preview    # Serves dist/ locally
```
