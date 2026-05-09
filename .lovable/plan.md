## Add the Google Reviews section to the Homepage

Reuse the exact same Google Reviews block currently on the About page (`src/pages/About.tsx`, lines 199–232) on the Homepage, so both pages render an identical section.

### Implementation

1. **Create `src/components/site/GoogleReviews.tsx**` — a new reusable component that contains:
  - The `REVIEWS` array currently defined inline in `About.tsx` (lines 19+) — move it here so both pages share the same data.
  - The full markup of the existing "Google Reviews" `<section>` from `About.tsx` (eyebrow, headline, rating pill, 3-card grid using `<ReviewCard />`, and the "See All Reviews on Google" button).
  - No prop changes — it renders identically wherever it's used.
2. **Update `src/pages/About.tsx**`:
  - Remove the local `REVIEWS` array and the inline Google Reviews `<section>`.
  - Import and render `<GoogleReviews />` in the same spot.
  - Keep the rest of the page untouched.
3. **Update `src/pages/Index.tsx**`:
  - Import `<GoogleReviews />`.
  - Render it on the homepage just before `<Testimonials />` (line 128) so the social-proof flow is: Google Reviews → CTA.

### Out of scope

- No changes to `ReviewCard`, `Testimonials`, copy, contact data, or styling.
- No changes to other pages.

### Verification

After the edit I'll spot-check the homepage at the current 390px viewport to confirm the section renders cleanly (rating pill, 3 stacked review cards, button).