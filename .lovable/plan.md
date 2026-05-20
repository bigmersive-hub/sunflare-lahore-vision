# Sun Wheel — Spin to Win (Margin-Safe)

A gamified lead-capture wheel for the Big Tech Solar homepage. No cash discounts — every prize is a free service or value-add that costs us time/inventory, not margin.

## Where it goes
- New section on homepage, placed **between the WAPDA Waste Counter and the Services grid** (top-of-page energy, before they scroll into product detail).
- Also accessible as a small floating "🎁 Spin & Win" button (bottom-right, hidden on mobile keyboard open).

## The 8 prize slices

| # | Prize | Probability | Real cost to us |
|---|-------|------------|-----------------|
| 1 | Free on-site energy audit & shading analysis | 25% | 1 surveyor visit |
| 2 | Free first-year panel cleaning (4 visits) | 15% | ~Rs. 4,000 labor |
| 3 | Free net-metering paperwork & NEPRA filing | 15% | Staff time only |
| 4 | +1 year extended workmanship warranty | 12% | Negligible |
| 5 | Free smart monitoring app + setup | 12% | One-time config |
| 6 | Free surge protector (installed) | 10% | ~Rs. 3,500 part |
| 7 | Free DB box upgrade & wiring check | 8% | ~Rs. 5,000 |
| 8 | 🌟 GRAND: Free EV charger pre-wiring + audit + cleaning bundle | 3% | ~Rs. 8,000 total |

All prizes valid only on a confirmed solar installation booked within 60 days.

## User flow

```text
[Spin & Win button]
      ↓
[Modal opens]
  "Enter your WhatsApp number to spin"
  [+92 ___ _______]  [SPIN →]
      ↓
[Validate: phone format + check DB for prior spin]
      ↓
   ┌──already spun?──→ "You've already claimed [prize]. Tap to resume on WhatsApp →"
   │
   └──new number──→ [Wheel animates 3s, lands on weighted slice]
                          ↓
                    [Prize reveal + confetti]
                    "You won: Free Energy Audit 🎉"
                    "Code: SUN-A4F9K2"
                          ↓
                    [Big green button: "Claim on WhatsApp →"]
                          ↓
                    Opens wa.me/<biz>?text=Hi! I won "Free Energy Audit" 
                    on the Sun Wheel. My code is SUN-A4F9K2. 
                    My WhatsApp: +92xxx. Please book my consultation.
```

## Anti-abuse
- **One spin per phone number, ever** — enforced server-side via unique constraint on `phone`.
- Phone must be valid Pakistani mobile format (`+92 3XX XXXXXXX`).
- Rate limit: max 5 spin attempts per IP per hour (prevents automated probing).
- Prize code = 8-char alphanumeric, stored in DB, marked `claimed` when staff confirms in the admin view.

## Admin side (lightweight)
- Add `sun_wheel_spins` to the existing admin dashboard.
- Columns: date, phone, prize won, code, status (pending / claimed / expired), linked lead.
- Admin can mark a code as "claimed" or "expired" (60-day auto-expiry).
- Each spin also auto-creates/updates a row in `leads` (source_page = `sun-wheel`) so it flows into your existing pipeline.

## Visual design
- Circular SVG wheel, 8 segments, alternating navy `#0A1628` and orange `#FF6B2C`.
- Sun-ray pointer at top, gold tip.
- Spin button styled like existing primary CTAs.
- Confetti burst on win (canvas-confetti, ~6KB).
- Sound off by default, small mute toggle.
- Section background: same dark navy band as WAPDA counter for visual rhythm.

## Technical details

**New table: `sun_wheel_spins`**
- `id` uuid PK
- `phone` text UNIQUE NOT NULL (enforces one-spin rule)
- `prize_key` text (e.g. `energy_audit`)
- `prize_label` text
- `code` text UNIQUE
- `status` enum: `pending` | `claimed` | `expired`
- `ip` text (for rate limiting)
- `lead_id` uuid (FK soft link to `leads`)
- `created_at`, `claimed_at`, `expires_at`

**RLS:** anon can INSERT (with phone+IP rate-limit check via edge function), only admins can SELECT/UPDATE.

**Edge function: `sun-wheel-spin`**
- Validates phone format
- Checks IP rate limit (last hour)
- Checks if phone already spun → returns existing prize
- Picks weighted random slice server-side (never trust client)
- Generates unique code
- Inserts spin row + upserts lead row
- Returns `{ prize, code, segmentIndex }` so the wheel animates to land on the correct slice

**Files to create**
- `supabase/functions/sun-wheel-spin/index.ts`
- `src/components/site/SunWheel/Wheel.tsx` (SVG wheel + spin animation)
- `src/components/site/SunWheel/SpinModal.tsx` (phone entry → spin → reveal)
- `src/components/site/SunWheel/SunWheelSection.tsx` (homepage band)
- `src/components/site/SunWheel/FloatingSpinButton.tsx`
- `src/data/sunWheelPrizes.ts` (prize config — single source of truth, also used by edge function via shared constants)

**Files to edit**
- `src/pages/Index.tsx` — insert `<SunWheelSection />` between WAPDA counter and Services
- `src/App.tsx` — mount `<FloatingSpinButton />` globally
- Admin dashboard page — add Sun Wheel tab

**Migration**
- Create `sun_wheel_spins` table + `spin_status` enum + RLS policies + index on `phone`.

## What this gets you
- **Every spin = a verified WhatsApp lead** in your existing pipeline.
- **Zero margin erosion** — worst case prize costs ~Rs. 8,000 on a system that nets you 6-figures.
- **High perceived value** — "Free energy audit + cleaning + monitoring" sounds bigger than "5% off".
- **Built-in scarcity** — "one spin per number, ever" + 60-day expiry pushes booking urgency.

Ready to build when you approve.