import { useMemo, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { APPLIANCES, calcSystemAndRoi, fmtNum, fmtPKR } from "@/lib/calculators";
import { CalculatorGate } from "./CalculatorGate";
import { ResultTile } from "./ResultTile";

const TYPES = ["Home", "Office", "Factory", "Commercial Plaza"] as const;

export function SystemRoiCalculator() {
  const [propertyType, setPropertyType] = useState<typeof TYPES[number]>("Home");
  const [shading, setShading] = useState<"none" | "some" | "heavy">("none");
  const [bill, setBill] = useState("");
  const [loads, setLoads] = useState<Record<string, number>>({
    fan: 4, led: 8, tv: 1, fridge: 1, ac15: 1,
  });
  const [hours, setHours] = useState<Record<string, number>>(
    Object.fromEntries(APPLIANCES.map((a) => [a.id, a.defaultHours]))
  );
  const [unlocked, setUnlocked] = useState(false);

  const result = useMemo(
    () => calcSystemAndRoi({
      loads,
      hours,
      propertyType,
      shading,
      monthlyBillPkr: Number(bill) || undefined,
    }),
    [loads, hours, propertyType, shading, bill]
  );

  const inc = (id: string, d: number) =>
    setLoads((l) => ({ ...l, [id]: Math.max(0, (l[id] || 0) + d) }));

  const setHour = (id: string, v: string) => {
    const n = Math.max(0, Math.min(24, Number(v) || 0));
    setHours((h) => ({ ...h, [id]: n }));
  };

  return (
    <div className="space-y-6">
      {/* Property */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-sm font-semibold">Property Type</Label>
          <Select value={propertyType} onValueChange={(v) => setPropertyType(v as typeof propertyType)}>
            <SelectTrigger className="h-12"><SelectValue /></SelectTrigger>
            <SelectContent>
              {TYPES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label className="text-sm font-semibold">Roof Shading</Label>
          <Select value={shading} onValueChange={(v) => setShading(v as typeof shading)}>
            <SelectTrigger className="h-12"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="none">No shading (open roof)</SelectItem>
              <SelectItem value="some">Some shading</SelectItem>
              <SelectItem value="heavy">Heavy shading</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Appliances */}
      <div>
        <Label className="text-sm font-semibold mb-3 block">Add your appliances and daily usage</Label>
        <div className="grid sm:grid-cols-2 gap-2">
          {APPLIANCES.map((a) => (
            <div key={a.id} className="rounded-xl border border-border bg-white px-4 py-2.5">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-semibold text-sm truncate">{a.label}</p>
                  <p className="text-xs text-solar-text-muted">{a.watts} W each</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => inc(a.id, -1)}
                    className="h-8 w-8 rounded-full border border-border flex items-center justify-center hover:bg-solar-gray"
                    aria-label={`Decrease ${a.label}`}
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-6 text-center font-semibold">{loads[a.id] || 0}</span>
                  <button
                    type="button"
                    onClick={() => inc(a.id, 1)}
                    className="h-8 w-8 rounded-full border border-border flex items-center justify-center hover:bg-solar-gray"
                    aria-label={`Increase ${a.label}`}
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <div className="mt-2 flex items-center gap-2">
                <Label className="text-xs text-solar-text-muted shrink-0">Hours / day</Label>
                <Input
                  value={hours[a.id] ?? a.defaultHours}
                  onChange={(e) => setHour(a.id, e.target.value.replace(/[^0-9.]/g, ""))}
                  inputMode="decimal"
                  className="h-8 text-sm"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live totals + optional bill */}
      <div className="grid sm:grid-cols-3 gap-3">
        <div className="rounded-xl bg-solar-gray border border-border px-4 py-3">
          <p className="label-caps text-solar-orange">Total Connected Load</p>
          <p className="font-display text-2xl text-solar-navy">{fmtNum(result.totalLoadW, 0)} W</p>
        </div>
        <div className="rounded-xl bg-solar-gray border border-border px-4 py-3">
          <p className="label-caps text-solar-orange">Estimated Daily Use</p>
          <p className="font-display text-2xl text-solar-navy">{fmtNum(result.applianceDailyKwh)} kWh</p>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold">Monthly Bill (PKR) — optional</Label>
          <Input
            value={bill}
            onChange={(e) => setBill(e.target.value.replace(/[^0-9]/g, ""))}
            inputMode="numeric"
            placeholder="e.g. 35000"
            className="h-12"
          />
        </div>
      </div>

      {!unlocked ? (
        <CalculatorGate
          calculatorLabel="System Size & ROI Calculator"
          inputsSummary={`type=${propertyType}, load=${result.totalLoadW}W, dailyKwh=${result.effectiveDailyKwh}, bill=${bill || "n/a"}`}
          onUnlock={() => setUnlocked(true)}
        />
      ) : (
        <div className="space-y-4">
          {/* Hero summary — savings-first framing */}
          <div className="rounded-3xl bg-gradient-to-br from-solar-orange to-solar-orange/80 text-white p-6 md:p-7 shadow-glow">
            <p className="label-caps text-white/90 mb-1">Your Recommended Hybrid Solar</p>
            <div className="flex flex-wrap items-end gap-x-6 gap-y-2">
              <p className="font-display text-4xl md:text-5xl leading-none">
                {fmtNum(result.recommendedKw)} kW
              </p>
              <p className="text-white/90 text-sm md:text-base">
                + {fmtNum(result.batteryKwh)} kWh battery backup
              </p>
            </div>
            <div className="mt-5 grid sm:grid-cols-3 gap-3">
              <div className="rounded-2xl bg-white/10 backdrop-blur px-4 py-3">
                <p className="text-white/80 text-xs uppercase tracking-wide">Starts from</p>
                <p className="font-display text-2xl">{fmtPKR(result.systemCost)}</p>
                <p className="text-white/80 text-xs mt-0.5">or ~{fmtPKR(result.monthlyInstallment)}/mo on easy installments</p>
              </div>
              <div className="rounded-2xl bg-white/10 backdrop-blur px-4 py-3">
                <p className="text-white/80 text-xs uppercase tracking-wide">You save</p>
                <p className="font-display text-2xl">{fmtPKR(result.monthlySavings)}/mo</p>
                <p className="text-white/80 text-xs mt-0.5">on your electricity bill</p>
              </div>
              <div className="rounded-2xl bg-white/10 backdrop-blur px-4 py-3">
                <p className="text-white/80 text-xs uppercase tracking-wide">Pays back in</p>
                <p className="font-display text-2xl">{fmtNum(result.paybackYears)} yrs</p>
                <p className="text-white/80 text-xs mt-0.5">then 100% free electricity</p>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <ResultTile
              label="Energy Generated"
              value={`~${fmtNum(result.monthlyUnits, 0)} units/mo`}
              caption="Covers your monthly usage"
            />
            <ResultTile label="Solar Panels" value={`${result.panelCount}`} caption="Tier-1, ~580 W each" />
            <ResultTile label="Hybrid Inverter" value={`${fmtNum(result.inverterKw)} kW`} caption="On-grid + backup" />
            <ResultTile label="Battery Bank" value={`${fmtNum(result.batteryKwh)} kWh`} caption="Lithium, ~4 hrs essentials" />
            <ResultTile label="Roof Area Needed" value={`${result.roofAreaSqft} sqft`} caption="Approx clear roof" />
            <ResultTile
              label="25-Year Net Savings"
              value={fmtPKR(result.lifetimeSavings)}
              caption={`Lifetime ROI ~${result.lifetimeRoiPct}% — money back in your pocket`}
              highlight
            />
          </div>
          <p className="text-xs text-solar-text-muted">
            Indicative pricing for hybrid systems including Tier-1 panels, hybrid inverter, lithium battery and standard installation.
            Easy monthly installments available via partner banks. Final numbers depend on your roof and tariff slab — book a free site visit for an exact quote.
          </p>
        </div>
      )}
    </div>
  );
}