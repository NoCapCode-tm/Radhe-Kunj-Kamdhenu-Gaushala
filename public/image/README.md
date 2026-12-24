# Radhe Kunj Kamdhenu Gaushala — Image Export & Placement Guide

Place all photographs and social preview assets directly inside:

```
public/image/
```

No generated or binary stock images are bundled in this repository. During development (`npm run dev`) and production builds (`npm run build`), `scripts/sync-images.mjs` automatically scans `public/image/` and resolves **`.webp`**, **`.avif`**, **`.jpg`**, **`.jpeg`**, or **`.png`** for every image slot below (prioritizing `.webp` first for Core Web Vitals / LCP speed).

---

## Required Image Files & Exact Placements

| Image Name (Base) | Exact File Path Example | Where It Is Placed (Pages & Sections) | Aspect Ratio & Resolution | Framing & Focal Subject Notes |
| --- | --- | --- | --- | --- |
| `hero-gauseva` | `public/image/hero-gauseva.webp` (or `.jpg`/`.png`) | **Home (`/`)** — Full-bleed Hero behind `"GAUSEVA"` wordmark<br>**Gallery (`/gallery`)** — Item #1 (`Golden Hour at Nathdwara Sanctuary`) | `16:9` / `16:10`<br>`2400 × 1350` up to `3840 × 2160` (4K) | Calm white Indian cow in foreground against sunlit sky and sanctuary shed. Keep cow's face/upper horizon framed near upper-left/center (`object-position: center 32%`) so the white `"GAUSEVA"` headline stays legible in the sky. |
| `seva-rescue` | `public/image/seva-rescue.webp` (or `.jpg`/`.png`) | **Home (`/`)** — `Care, protection and dignity` Card 1 (`Rescue & Rehabilitation`)<br>**Programs (`/programs#cow-rescue`)** — Program 01 showcase<br>**Gallery (`/gallery`)** — Item #2 | `1:1` Square (`1200 × 1200`) / `4:3` | Close-up portrait of a calm brown rescued Indian cow in natural outdoor light (`object-position: center 25%`). |
| `seva-fodder` | `public/image/seva-fodder.webp` (or `.jpg`/`.png`) | **Home (`/`)** — `Care, protection and dignity` Card 2 (`Daily Fodder Seva`)<br>**Programs (`/programs#cow-shelter`)** — Program 02 showcase<br>**Gallery (`/gallery`)** — Item #3 | `1:1` Square (`1200 × 1200`) / `4:3` | Gentle white calf resting comfortably in clean dry bedding (`object-position: center 30%`). |
| `seva-medical` | `public/image/seva-medical.webp` (or `.jpg`/`.png`) | **Home (`/`)** — `Care, protection and dignity` Card 3 (`Medical Care`)<br>**Programs (`/programs#medical`)** — Program 03 showcase<br>**Gallery (`/gallery`)** — Item #4 | `1:1` Square (`1200 × 1200`) / `4:3` | Veterinarian or caregiver in white coat gently comforting and examining a white cow (`object-position: center 20%`). |
| `seva-shelter` | `public/image/seva-shelter.webp` (or `.jpg`/`.png`) | **Home (`/`)** — `Care, protection and dignity` Card 4 (`Lifelong Shelter`)<br>**Programs (`/programs#emergency`)** — Program 05 showcase<br>**Gallery (`/gallery`)** — Item #5 | `1:1` Square (`1200 × 1200`) / `4:3` | Aerial or elevated view of clean green-roofed gaushala shelter sheds and open sanctuary grounds in Rajasthan. |
| `impact-caregiver` | `public/image/impact-caregiver.webp` (or `.jpg`/`.png`) | **Home (`/`)** — Light-stone Impact section (`450+ Cows sheltered / 1,200 Meals / 2,800+ Medical`)<br>**Gallery (`/gallery`)** — Item #6 | `5:4` (`1500 × 1200`) | Sanctuary caregiver in traditional kurta gently tending rescued cows inside the enclosure gate (`object-position: center 24%`). |
| `journey-director` | `public/image/journey-director.webp` (or `.jpg`/`.png`) | **Home (`/`)** — `Our journey of compassion` feature photo<br>**About Us (`/about`)** — Sanctuary leadership split<br>**Gallery (`/gallery`)** — Item #7 | `16:10` / `4:3` (`1800 × 1125`) | Warm horizontal portrait of Director / caregiver embracing a rescued calf with cows resting alongside (`object-position: center 28%`). |
| `campaign-feed` | `public/image/campaign-feed.webp` (or `.jpg`/`.png`) | **Home (`/`)** — `Current seva campaigns` Card 1 (`Sponsor Daily Feed`)<br>**Donate (`/donate`)** — Campaign 1 card<br>**Gallery (`/gallery`)** — Item #8 | `5:4` (`1500 × 1200`) | Caregiver walking among the sheltered cow herd during morning fodder distribution (`object-position: center 22%`). |
| `campaign-medical` | `public/image/campaign-medical.webp` (or `.jpg`/`.png`) | **Home (`/`)** — `Current seva campaigns` Card 2 (`Provide Medical Care`)<br>**Donate (`/donate`)** — Campaign 2 card | `5:4` (`1500 × 1200`) | Veterinary check-up / healing care moment with cow looking forward peacefully (`object-position: center 20%`). |
| `campaign-adopt` | `public/image/campaign-adopt.webp` (or `.jpg`/`.png`) | **Home (`/`)** — `Current seva campaigns` Card 3 (`Adopt a Cow`)<br>**Programs (`/programs#adoption`)** — Program 04 showcase<br>**Donate (`/donate`)** — Campaign 3 card | `5:4` (`1500 × 1200`) | Intimate portrait of caregiver holding a brown calf lovingly (`object-position: center 18%`). |
| `og-share.jpg` | `public/image/og-share.jpg` | **Global Metadata (`SEOHead.jsx`)** — Open Graph (`og:image`), Twitter Card (`twitter:image`), and JSON-LD Schema preview across all routes | `1200 × 630` (`.jpg` recommended) | Social preview banner featuring Radhe Kunj Kamdhenu Gaushala Nathdwara imagery; `.jpg` ensures maximum compatibility with WhatsApp, Facebook, X, and Google bots. |

---

## Automatic Build Sync (`sync:images`)

1. Drop your photography files into `public/image/` using the exact base filenames above.
2. Run `npm run sync:images` (automatically triggered before `npm run dev` and `npm run build`).
3. Vite copies `public/image/` into `dist/image/` and SSR-prerenders matching image tags with zero client hydration mismatch.
