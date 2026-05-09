## About Us page — Big Tech Solar

Build a full About page at `/about` centered on founder **Muhammad Awais Javed**, with embedded Google Maps, Google-style review highlights, and trust badges deployed site-wide.

---

### 1. New page: `src/pages/About.tsx`

**Sections (top to bottom):**

1. **PageHero** — Eyebrow "Our Story", title "Powered by Purpose, Built on Trust", subtitle introducing Big Tech Solar as Lahore's most client-first solar company. Background uses existing `IMG.heroTeam` (will swap to founder photo once provided).

2. **Trust Badges Strip** — Horizontal row of 4 pill badges directly under hero:
   - ⭐ Highly Rated on Google
   - 🏠 500+ Installations in Lahore
   - 🛡️ Trusted & Certified
   - 🤝 Friend-First Consultation

3. **Founder Section — "Meet the Founder"** (2-column, image left, story right)
   - **Image**: placeholder slot for Awais's photo (`src/assets/founder-awais.jpg` — user will upload). Until uploaded, uses `IMG.founder`.
   - **Heading**: "Muhammad Awais Javed — Founder & CEO"
   - **Story copy** (emotional, research-backed origin):
     > Muhammad Awais Javed didn't stumble into solar — he studied his way in. As a young entrepreneur watching Lahore's families struggle with rising bills and unreliable grids, he spent months in technical training, panel-factory research, and on-roof apprenticeships before ever quoting a single client.
     >
     > His belief is simple: every customer — whether their roof fits 3 panels or 300 — deserves the **maximum value their investment can return**. No upselling. No shortcuts. No client treated as "just a job."
     >
     > Today, Awais leads every consultation personally. He treats every client like a friend, and that's why Big Tech Solar gives **free, honest consultations to everyone — whether you hire us or not**. The proof is in our Google reviews.

4. **Values Strip** — 3 icon cards: *Honest Advice*, *Premium Hardware Only*, *Lifetime Support*.

5. **"Find Us" — Google Maps embed** (full-width section, navy background)
   - Resolve the share link `https://share.google/7UalriXZN9oc8UAM6` to a permanent embed URL and use a standard Google Maps `<iframe>` (same pattern as Contact page's `CONTACT.mapsEmbed`).
   - Alongside the map: address card + "Read all reviews on Google" CTA button linking to the Google Business Profile.

6. **Google Reviews Highlight** — Section titled "What Lahore Says About Us"
   - 3 Google-styled review cards (Google "G" mark, 5 stars, reviewer name, snippet, "Posted on Google").
   - Uses 3 representative testimonials reinforcing the "free consultation / friend-first" message.
   - Below cards: aggregate badge (★ 4.9 · "Highly Rated on Google") + button "See all reviews on Google".
   - **Note**: live API pull is out of scope for this step (would need a Google Places API key). These will be hand-curated cards styled to look native — easy to swap to live data later.

7. **CTASection** — "Ready for an honest solar consultation?" with "Talk to Awais" + WhatsApp buttons.

---

### 2. Site-wide trust badges

Create reusable component `src/components/site/TrustBadges.tsx` (small pill row, accepts `variant: "light" | "dark" | "compact"`).

Inject it into:
- **Footer** (`src/components/site/Footer.tsx`) — compact dark variant above the copyright row.
- **CTASection** (`src/components/site/CTASection.tsx`) — light variant under subtitle.
- **Homepage hero area** (`src/pages/Index.tsx`) — directly below hero stats.

---

### 3. Routing

In `src/App.tsx`, replace the `<ComingSoon … />` route for `/about` with `<About />`.

---

### 4. Founder photo handling

A placeholder image file path `src/assets/founder-awais.jpg` will be referenced in the page. Once you share Awais's photo in chat, I'll save it to that path and it will appear automatically — no code changes needed.

---

### 5. Google Maps link resolution

The share link `https://share.google/7UalriXZN9oc8UAM6` is a Google short URL. I'll resolve it during implementation to extract the canonical Maps URL + embed URL + Place ID, and store them in `src/lib/contact.ts` as `CONTACT.googleBusinessUrl` and `CONTACT.googleEmbed` so they're reusable.

---

### Technical details

- All copy uses semantic tokens (`text-solar-text`, `bg-solar-navy`, `text-solar-orange`) — no raw colors.
- Reuses existing `PageHero`, `SectionHeader`, `CTASection`, `SiteLayout` components.
- New components are small and focused: `TrustBadges`, `ReviewCard`, `FounderSection`.
- SEO: page `<title>` "About Big Tech Solar — Founder Muhammad Awais Javed" (<60 chars), meta description under 160 chars, single H1.
- Reveal animations on scroll using existing `reveal` utility.

---

### What I need from you to finish

1. **Awais's photo** — drag it into chat and I'll wire it in.
2. Confirm the **review snippets** I draft are OK, or paste 2–3 real ones you'd like featured verbatim.
