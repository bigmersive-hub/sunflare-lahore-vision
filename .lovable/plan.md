# Big Tech Solar — Futuristic Marketing Site (11 pages)

A premium, multi-page React site for Big Tech Solar (Lahore). Modeled on the SunPower aesthetic — deep navy + solar orange, Playfair Display headings, Nunito Sans body — and elevated with subtle futuristic motion: animated mesh gradients in heroes, soft orange glow on CTAs, glassmorphism cards, scroll-triggered fade-ups, and an animated 24-hour solar cycle graphic. Lead forms save to a database with a private admin dashboard, and a floating WhatsApp button is always one tap away.

## Real details baked in
- **WhatsApp / Phone:** `+92 328 4415567` (click-to-call + WhatsApp deep link everywhere)
- **Office address:** `96-M LDA Avenue One, Raiwind Road, Lahore` — used on Contact page + Google Maps embed + Footer
- **Founder, install photos:** clean placeholders for now (easy swap later)

## Visual system (site-wide)
- **Colors:** Deep navy `#0A1628`, secondary `#0D1E35`, light gray `#F7F9FC`, solar orange `#FF6B2C`, text `#1A1A2E` / `#FFFFFF` / `#6B7280`
- **Typography:** Playfair Display (display headings) + Nunito Sans (body & UI), 0.15em tracking on all-caps labels
- **Futuristic touches** (additive, not loud):
  - Animated mesh-gradient hero backgrounds (slow drifting orange/navy blobs behind imagery)
  - Soft orange glow halo on primary CTAs (subtle pulse on hover)
  - Glassmorphism cards on dark sections (frosted blur + thin orange border)
  - Scroll-triggered fade-up + slight scale on every section
  - Animated 24-hour solar cycle graphic on "How Solar Works" (sun arcs across, panels pulse, battery fills)
  - Animated counter stats (numbers tick up when in view)
  - Smooth navbar transition: transparent → solid navy with blur on scroll
- **Layout:** SunPower-style alternating image/text two-columns, max-width 1200px, generous 96px section padding, fully responsive

## Navbar (every page)
- Your Big Tech Solar logo on a clean white pill background (so the black text stays crisp on the dark navy bar)
- Dropdown nav:
  - **Residential Solar** → How Solar Works · Installation Process
  - **Energy Solutions** → Better Solar Panels · Solar Battery Storage
  - **About** → About Us · Our History · Why Big Tech Solar
  - **Support** → Contact Us · Talk to an Expert
- Right side: orange "Get Started" CTA (opens quote dialog)
- Mobile: full-screen overlay menu, same structure
- Floating WhatsApp button bottom-right on every page → opens chat with `+92 328 4415567`

## The 11 pages
1. **Home** `/` — Hero carousel (3 slides), Vision, Solutions grid, Savings calculator input, Stats bar, Testimonials, Final CTA
2. **Residential Solar** `/residential-solar` — Why us, Reliable Panels, Battery Storage, Quality, Local Expertise, Financing, CTA
3. **How Solar Works** `/how-solar-works` — 5-step explainer + animated day-to-night cycle + FAQ accordion
4. **Installation Process** `/installation-process` — 7-step vertical timeline + horizontal week-by-week timeline + testimonial
5. **Better Solar Panels** `/solar-panels` — Commitment, Mono PERC, storage, warranties, brands grid (LONGi, JA, Canadian, Jinko)
6. **Solar Battery Storage** `/battery-storage` — Intelligent control, LiFePO4, vs-generator comparison, hybrid inverter, monitoring
7. **About Us** `/about` — Three pillars, Founder (placeholder), stats bar
8. **Our History** `/about/history` — Year-by-year timeline + future vision
9. **Why Big Tech Solar** `/about/why-big-tech-solar` — Vision, Perspective, 6 commitments, 3 differentiators
10. **Contact Us** `/contact` — Lead form + contact info (phone, WhatsApp, address, hours) + Google Maps embed of 96-M LDA Avenue One + 3 support cards
11. **Talk to an Expert** `/talk-to-expert` — What-to-expect steps, booking form, why-consult, direct contact

All pages: full-bleed hero, alternating sections, bottom CTA, mobile-optimized.

## Lead capture (forms + backend)
Three lead forms (Home savings calculator, Contact, Talk to Expert) plus a global "Get a Free Quote" dialog launched from any "Get Started" button.

Each form does **two things at once**:
1. **Saves to your database** (Lovable Cloud) — name, phone, city, property type, monthly bill, message, source page, timestamp
2. **"Send via WhatsApp" button** — opens WhatsApp with the message pre-filled to `+92 328 4415567` for instant chat

After submit: success toast + thank-you state. Phone validation for Pakistan format.

## Admin dashboard `/admin`
- Login-gated (email/password via Lovable Cloud auth — only you can access)
- Table of all leads, newest first, filterable by source page / property type / bill range
- Click a row → full lead detail
- Status updates: Contacted · Quoted · Won · Lost
- Export to CSV
- Mobile-friendly

## Assets & content
- **Logo** baked into navbar + footer + favicon
- **Hero & section imagery:** high-quality Unsplash solar/Lahore placeholders — easy to swap later
- **Founder, install photos:** placeholder cards/images you can replace anytime

## Technical notes (for reference)

- **Stack:** React 18 + Vite + TypeScript + Tailwind + shadcn/ui + react-router-dom
- **Fonts:** `@fontsource/playfair-display` + `@fontsource/nunito-sans` via bun, imported in `main.tsx`, wired into `tailwind.config.ts`
- **Design tokens:** All colors as HSL CSS variables in `index.css`; Tailwind extended with `solar-navy`, `solar-orange`, `solar-gray`, font families, custom keyframes (`mesh-drift`, `glow-pulse`, `fade-up`, `count-up`)
- **Animations:** Tailwind keyframes + `IntersectionObserver` hook (no heavy libs), respects `prefers-reduced-motion`
- **Backend (Lovable Cloud):**
  - `leads` table (name, phone, city, property_type, monthly_bill, message, source_page, status, created_at)
  - `user_roles` table + `app_role` enum + `has_role()` security-definer function (separate roles table — never on profile, prevents privilege escalation)
  - RLS: public can INSERT into `leads`; only users with `admin` role can SELECT/UPDATE
  - Email/password auth for admin login
- **Contact constants:** `src/lib/contact.ts` exports phone, WhatsApp, address — single source of truth
- **WhatsApp deep link:** `https://wa.me/923284415567?text={encoded message}`
- **Routing:** All 11 routes + `/admin` + `/admin/login` registered in `App.tsx` above the catch-all
- **Shared components:** `Navbar`, `Footer`, `WhatsAppFAB`, `Hero`, `SectionTwoCol`, `QuoteDialog`, `LeadForm`, `StatsBar`, `Testimonials`, `CTASection`
- **Performance:** Images lazy-loaded, fonts subset, animations gated by reduced-motion preference

## Build order
1. Design system (colors, fonts, tokens, keyframes) + shared components (Navbar, Footer, WhatsAppFAB, QuoteDialog, LeadForm, Hero, SectionTwoCol)
2. Home page (proves the visual system end-to-end)
3. Lovable Cloud: `leads` table, auth, `user_roles`, RLS policies
4. Pages 2–6 (Residential, How It Works, Installation, Panels, Batteries)
5. Pages 7–9 (About cluster)
6. Pages 10–11 (Contact with embedded Maps for 96-M LDA Avenue One, Talk to Expert)
7. Admin dashboard at `/admin` with login + leads table + status updates + CSV export
8. Mobile pass on every page + favicon + final polish

Approve and I'll start building.