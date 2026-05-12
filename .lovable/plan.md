# Solar Calculators — Implementation Plan

Add a single **Calculators** page with 4 calculators selectable via a toggle. User enters **Name + Phone** before seeing results (lead capture), then sees instant on-page results plus a WhatsApp CTA.

## Scope

**Included calculators:**
1. Solar ROI / Payback Calculator
2. Load Shedding Backup Duration Calculator
3. Generator vs Solar Cost Comparison
4. Solar System Size Estimator

**Skipped:** Net Metering Earnings Calculator.

## Navigation & Routing

- Add **Calculators** as a top-level menu item in `Navbar.tsx` (desktop + mobile) — single link, no dropdown.
- New route: `/calculators` → new page `src/pages/Calculators.tsx`.
- Add to footer's quick links and to `App.tsx` routes.

## Page Structure (`/calculators`)

```
PageHero  — "Solar Calculators for Pakistan"
            "See your savings, payback, backup hours and system size — in PKR."

[Toggle / Tabs row]
  ( ROI & Payback ) ( Backup Duration ) ( Generator vs Solar ) ( System Size )

[Selected Calculator Card]
  - Calculator-specific input fields (sliders / inputs / selects)
  - Sticky "Name + WhatsApp number" gate at bottom
  - CTA: "Show My Results"
  - On submit: validate (zod) → save lead via existing submit-lead edge function
    (source_page = /calculators, message = calculator type + inputs)
    → reveal results panel inline

[Results Panel] (revealed after submit)
  - Headline numbers (savings, years, hours, kW, etc.)
  - Plain-language summary
  - "Talk to an expert on WhatsApp" + "Book a free site visit" CTAs

[Trust strip + FAQ accordion specific to calculations]
```

A single Name + Phone gate is shared across all 4 calculators — switching tabs keeps the lead info; recalculating doesn't re-submit.

## Calculator Logic (frontend only, all in PKR)

All formulas use editable constants in `src/lib/calculators.ts` so tariffs can be tuned later.

**1. ROI / Payback**
- Inputs: monthly bill (PKR), property type, roof shading (none/some/heavy).
- Constants: avg per-unit tariff (PKR/kWh), system cost per kW (PKR), peak sun hours/day (Lahore ≈ 5), degradation 0.5%/yr, lifetime 25 yrs.
- Outputs: recommended kW, system cost, monthly savings, payback (years), 25-yr lifetime savings.

**2. Backup Duration**
- Inputs: appliances checklist (fans, lights, TV, fridge, 1-ton AC, 1.5-ton AC, water pump) with quantity, battery bank size (kWh) selector or "recommend for me".
- Outputs: total load (W), runtime hours per battery option, recommended battery kWh.

**3. Generator vs Solar**
- Inputs: generator kVA, fuel type (petrol/diesel), hours/day run, current monthly fuel cost, monthly bill.
- Constants: fuel price per litre, maintenance/yr.
- Outputs: 5-yr generator cost vs 5-yr solar cost, break-even month, CO₂ saved.

**4. System Size Estimator**
- Inputs: monthly bill OR monthly units, property type, roof area (optional).
- Outputs: recommended kW, panel count (~550W panels), inverter size, rough roof area needed.

## Lead Capture

- Reuse `submit-lead` edge function — no backend changes.
- Payload: `name`, `phone`, `source_page: "/calculators"`, `message: "[Calculator: ROI] bill=25000, property=Home, ..."`.
- Validate with zod (mirrors `LeadForm`'s schema).
- After successful submit: set `unlocked = true` in component state → render results.
- Show toast on success; WhatsApp fallback button on failure.

## Files to Create

- `src/pages/Calculators.tsx` — page shell, tab state, lead gate, results renderer.
- `src/components/calculators/RoiCalculator.tsx`
- `src/components/calculators/BackupCalculator.tsx`
- `src/components/calculators/GeneratorVsSolarCalculator.tsx`
- `src/components/calculators/SystemSizeCalculator.tsx`
- `src/components/calculators/CalculatorGate.tsx` — Name + Phone form, "Show My Results" button.
- `src/lib/calculators.ts` — shared constants + pure calculation functions (unit-testable).

## Files to Edit

- `src/App.tsx` — add `/calculators` route.
- `src/components/site/Navbar.tsx` — add "Calculators" nav item (desktop + mobile menus).
- `src/components/site/Footer.tsx` — add link under appropriate column.

## Design

- Reuse existing tokens (`solar-orange`, `solar-navy`, `glass-orange`, `shadow-card`, `rounded-2xl`).
- Tabs: pill-style toggle row, active = `bg-solar-orange text-white`, inactive = `bg-muted`.
- Result tiles: large display numbers in `font-display`, small caption in `text-solar-text-muted`.
- Mobile: tabs scroll horizontally; calculators stack vertically.
- Accessible labels, `aria-pressed` on tabs.

## SEO

- Title: "Solar Calculators Pakistan — ROI, Backup, System Size | Big Tech Solar" (<60 chars target)
- Meta description focused on PKR savings + Lahore.
- Single H1: "Solar Calculators".

## Out of Scope

- Net metering calculator.
- Persisting calculator results to the database (only the lead is stored).
- Email delivery of results (results shown on-page only).
- Editing existing pages other than nav/footer/routes.
