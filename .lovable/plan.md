## Goal

Align the site's SEO metadata with the verified Search Console property (`bigtechsolar.pk`) and submit the sitemap so Google can index every public route.

## Why this matters

Right now every canonical, `og:url`, sitemap entry, and JSON-LD URL points at `https://bigtechsolar.lovable.app`. Google has only verified `https://bigtechsolar.pk`, so:

- It can't attribute search performance from the canonical URLs to the verified property.
- Submitting `lovable.app/sitemap.xml` inside the `bigtechsolar.pk` property would be rejected (cross-property sitemap).
- Social previews and rich results would point users away from your real domain.

## Changes

### 1. Switch the canonical domain to `bigtechsolar.pk`

- `src/components/site/SiteLayout.tsx` — change `SITE_URL` constant from `https://bigtechsolar.lovable.app` to `https://bigtechsolar.pk`. This automatically updates per-route canonical, `og:url`, and `twitter:url` tags on every page.
- `index.html` — update absolute URLs in `og:image`, `og:url`, `twitter:image`, and the `LocalBusiness` JSON-LD `image` + `url` fields to use `bigtechsolar.pk`.

### 2. Regenerate the sitemap on the real domain

- `public/sitemap.xml` — replace all `<loc>` entries to use `https://bigtechsolar.pk/...` (same 12 routes, just new host).
- `public/robots.txt` — update the `Sitemap:` directive to `https://bigtechsolar.pk/sitemap.xml`.
- `public/llms.txt` — links are relative, no change needed.

### 3. Submit the sitemap to Google Search Console

Once the changes are published and `bigtechsolar.pk` serves the updated `sitemap.xml`, submit it via the connected Search Console:

```
PUT /webmasters/v3/sites/https%3A%2F%2Fbigtechsolar.pk%2F/sitemaps/https%3A%2F%2Fbigtechsolar.pk%2Fsitemap.xml
```

I'll run this through the Google Search Console connector after you publish.

### 4. Mark the GSC finding fixed

After submission succeeds, mark `gsc:gsc` fixed in the SEO panel.

## Prerequisites

- `bigtechsolar.pk` is connected as a custom domain on this Lovable project and is currently `Active` (serving the published app). If it isn't connected yet, do that first under **Project Settings → Domains**, otherwise the new canonical URLs and sitemap won't actually resolve.
- The Google Search Console connector is linked to this project so I can call the submit API on your behalf. If it isn't, I'll trigger the connect flow before step 3.

## What I won't change

- No content, layout, or copy changes.
- Lovable preview URL keeps working — only the canonical / advertised URL changes.
- Nothing in the calculators, game, or backend logic.

## Open question

Should the staging URL (`bigtechsolar.lovable.app`) be set to `noindex` so it doesn't compete with `bigtechsolar.pk` in search results? Recommended yes, but it requires a small per-route head check (only add `<meta robots="noindex">` when `window.location.hostname` is the lovable.app preview). Tell me if you want that included.
