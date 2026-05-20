# Neighbourhood Landing Pages for Lahore Areas

Build 10 SEO-targeted area pages, a shared `/areas` hub, plus navbar/footer/homepage integration.

## Architecture

- **10 individual route files** under `src/pages/areas/` (e.g. `SolarDhaLahore.tsx`), each importing a shared template component. Keeps URLs explicit in `App.tsx` per your choice.
- **`src/components/areas/AreaPageTemplate.tsx`** — renders all 10 sections from a typed `AreaData` prop.
- **`src/data/areas.ts`** — single source of truth: array of `AreaData` objects with all unique copy (name, slug, stats, paragraph, testimonial, FAQs, related areas, hero image, install images).
- Each page file ≈ 15 lines: imports template + its data entry + the AI-generated images for that area.

## Sections (built once in template)

1. Hero — uses existing `<Hero>` component with area-specific title/subtitle and dual CTA buttons.
2. Local stats bar — reuse `<StatsBar>` with 4 area-specific stats.
3. Why solar in [Area] — 2-col with checkmark bullets; right side = AI image #1.
4. Load shedding alert box — amber/orange band, dark CTA to `/calculators`.
5. Recommended systems — 3 package cards (Starter / Popular / Premium); "Popular" card has orange border and `MOST POPULAR IN [AREA]` badge. Package data is identical across areas (per spec).
6. Local installations — 3 project cards using AI-generated install photos (images #2, #3, #4 per area). "View All [Area] Projects" link points to a `/contact?area=...` anchor for now (no Projects page exists).
7. LESCO net metering — 2-col with icon list; left = AI image #5.
8. Testimonial — large white card, area-specific quote.
9. FAQ accordion — reuse shadcn `Accordion`, 5 area-specific Q&A.
10. CTA section — dark navy with inline 3-field mini form (Name / Phone / Best time to call) submitting to the existing `submit-lead` edge function, tagged with `source: "area-page"` and `area: "[Area Name]"`. Below: green WhatsApp button with pre-filled area-specific message.

Bottom of page: **"Also serving nearby areas:"** 3 related-area links from the data file.

## SEO per page

- `<title>`: `Solar Installation in [Area] Lahore | Big Tech Solar`
- Meta description: per spec, ≤160 chars
- H1: `Solar Installation in [Area], Lahore`
- LocalBusiness JSON-LD with `areaServed: "[Area], Lahore"` injected via the existing `SiteLayout` head-management pattern (extend it to accept an optional `jsonLd` prop).
- All 10 URLs added to `public/sitemap.xml`.
- `/areas` added to sitemap as well.

## Navigation & linking

1. **Navbar** — replace the existing `Residential Solar` direct link with a dropdown containing:
   - "Residential Solar Overview" → `/residential-solar`
   - Divider, then "Areas We Serve" header
   - All 10 area links
2. **`/areas` page** — grid of 10 cards (area name, install count, avg saving, "View Solar Options →" button), matching site card style.
3. **Homepage** — new "Areas We Serve" section between existing sections: AI-generated stylized Lahore map illustration at top, 10 area pill-buttons in a grid below.
4. **Footer** — add a 5th column "Areas We Serve" linking to all 10 pages (mobile: collapses gracefully — footer grid already uses `md:grid-cols-2 lg:grid-cols-5`, will bump to `lg:grid-cols-6`).
5. **Related-area links** at bottom of every area page (3 nearest neighbours, hand-curated in data file).

## Images (AI-generated via imagegen)

Generated to `src/assets/areas/` once, reused across pages:
- 1 stylized Lahore map illustration for homepage (`lahore-map.jpg`)
- Per area (10 areas × 5 = 50 images): 1 hero/why-solar lifestyle shot, 3 installation shots, 1 LESCO/grid shot. Prompts will reference Lahore Pakistan residential context (rooftop solar on Pakistani-style homes, palm trees, local architecture).
- All `1280x720` JPGs to keep bundle size reasonable.

## Mobile

- Template uses Tailwind responsive classes throughout: single-column stack <md, stats bar uses `overflow-x-auto` on mobile, package cards stack, mini-form stacks with full-width button.
- Hero `text-3xl md:text-5xl` (≥30px on mobile, satisfies ≥28px requirement).
- Existing `<WhatsAppFAB>` already always-visible.

## Files created/edited

**New:**
- `src/data/areas.ts`
- `src/components/areas/AreaPageTemplate.tsx`
- `src/components/areas/AreaPackageCards.tsx`
- `src/components/areas/AreaMiniLeadForm.tsx`
- `src/components/site/AreasSection.tsx` (homepage block)
- `src/pages/Areas.tsx` (hub)
- `src/pages/areas/SolarDhaLahore.tsx` … `SolarLakeCityLahore.tsx` (10 files)
- `src/assets/areas/*.jpg` (~51 images)

**Edited:**
- `src/App.tsx` — 11 new routes
- `src/components/site/Navbar.tsx` — Residential Solar becomes dropdown
- `src/components/site/Footer.tsx` — add Areas We Serve column
- `src/pages/Index.tsx` — insert `<AreasSection>`
- `src/components/site/SiteLayout.tsx` — accept optional `jsonLd` prop
- `public/sitemap.xml` — add 11 URLs
- `supabase/functions/submit-lead/index.ts` — accept optional `area` field (if not already accepted)

## Out of scope

- Building a real Projects/portfolio page (the "View All [Area] Projects" link will route to `/contact` with a prefilled message until a real one exists).
- Backend changes beyond a single optional `area` field on the existing lead function.
- No changes to existing pages' copy, calculators, chat widget, or design system tokens.

## Image generation note

Generating ~51 area-context images will take a few minutes and will use image-generation credits. If you'd prefer to ship faster with **5 reusable shared images** (one set used across all 10 areas) instead of unique per-area imagery, say the word — I'll adjust.
