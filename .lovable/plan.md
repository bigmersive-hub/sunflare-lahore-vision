## Goal

Merge **ROI & Payback** and **System Size** into a single detailed calculator called **"System Size & ROI"**. Replace bill-only inputs with appliance-by-appliance selection (same UX as Backup Duration) plus daily usage hours, then recommend a **hybrid** system from **6 kW upwards** with full ROI breakdown.

## Tabs after change

1. System Size & ROI (new merged, default)
2. Backup Duration
3. Generator vs Solar

ROI tab and System Size tab disappear.

## New calculator UX

**Section 1 — Property**
- Property type: Home / Office / Factory / Commercial Plaza
- Average daily sun hours (default 5, hidden behind "Advanced")
- Roof shading: None / Some / Heavy

**Section 2 — Appliances** (same +/- pattern as Backup)
- Reuse `APPLIANCES` list from `src/lib/calculators.ts`
- For each appliance row: qty (+/-) **and** "hours/day" input (default per appliance, e.g. fan 10h, LED 6h, fridge 24h, AC 6h, pump 1h, iron 0.5h, microwave 0.3h, TV 4h)
- Live tile showing **Total Connected Load (W)** and **Estimated Daily Usage (kWh)**

**Section 3 — Optional override**
- "Or enter your monthly bill (PKR)" — if filled, calculator uses max(applianceKWh, billKWh) so users without full appliance lists still get a result.

**Gate** → unlock results.

**Results (hybrid only, min 6 kW)**
- Recommended Hybrid System: **max(6, computedKw)** kW (highlight tile)
- Daily / Monthly units generated
- Panels (count, watt)
- Hybrid Inverter size (kW)
- Recommended Battery Bank (kWh) — sized to cover ~4 hrs of essential load
- Roof area (sqft)
- Estimated System Cost (PKR) — uses `hybridCostPerKw` + battery cost
- Monthly Savings (PKR)
- Payback Period (years)
- 25-Year Net Savings (PKR)
- Lifetime ROI (%)
- Small note: "Hybrid systems include battery backup and net-metering capability."

## Files

**Edit `src/lib/calculators.ts`**
- Add `defaultHoursPerDay` to each appliance in `APPLIANCES`
- Add new `calcSystemAndRoi({ loads, hoursByAppliance, propertyType, shading, monthlyBillPkr?, peakSunHours? })` returning a combined result (kW, panels, inverter, battery, roof, cost, monthlySavings, payback, lifetimeSavings, dailyKwh, monthlyUnits)
- Add `batteryCostPerKwh` constant (PKR ~90,000) and use for hybrid cost
- Enforce `recommendedKw = max(6, computed)`
- Keep old `calcRoi` / `calcSize` exports temporarily unused (or remove since only this page consumes them)

**Create `src/components/calculators/SystemRoiCalculator.tsx`**
- New merged component using appliance grid + hours inputs + property/shading/bill fields
- Gate + full results grid (8–10 ResultTiles)

**Edit `src/pages/Calculators.tsx`**
- Replace `roi` and `size` tabs with single `system` tab
- Update `TABS` array (3 entries), default tab `system`
- Remove imports of `RoiCalculator` and `SystemSizeCalculator`
- Update SEO title/description to mention "System Size, ROI & Payback"

**Delete**
- `src/components/calculators/RoiCalculator.tsx`
- `src/components/calculators/SystemSizeCalculator.tsx`

## Out of scope
- Backup and Gen-vs-Solar calculators stay unchanged
- No backend/lead-flow changes
- No design system / token changes
