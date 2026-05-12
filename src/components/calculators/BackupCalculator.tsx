import { useMemo, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { APPLIANCES, calcBackup, fmtNum } from "@/lib/calculators";
import { CalculatorGate } from "./CalculatorGate";
import { ResultTile } from "./ResultTile";

export function BackupCalculator() {
  const [loads, setLoads] = useState<Record<string, number>>({ fan: 2, led: 4, tv: 1, fridge: 1 });
  const [batteryKwh, setBatteryKwh] = useState("10");
  const [unlocked, setUnlocked] = useState(false);

  const result = useMemo(
    () => calcBackup({ loads, batteryKwh: Number(batteryKwh) || 0 }),
    [loads, batteryKwh]
  );

  const inc = (id: string, d: number) =>
    setLoads((l) => ({ ...l, [id]: Math.max(0, (l[id] || 0) + d) }));

  return (
    <div className="space-y-6">
      <div>
        <Label className="text-sm font-semibold mb-3 block">Select your appliances during load-shedding</Label>
        <div className="grid sm:grid-cols-2 gap-2">
          {APPLIANCES.map((a) => (
            <div key={a.id} className="flex items-center justify-between rounded-xl border border-border bg-white px-4 py-2.5">
              <div>
                <p className="font-semibold text-sm">{a.label}</p>
                <p className="text-xs text-solar-text-muted">{a.watts} W each</p>
              </div>
              <div className="flex items-center gap-2">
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
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-sm font-semibold">Battery Bank Size</Label>
          <Select value={batteryKwh} onValueChange={setBatteryKwh}>
            <SelectTrigger className="h-12"><SelectValue /></SelectTrigger>
            <SelectContent>
              {[5, 10, 16, 20, 25, 32].map((k) => (
                <SelectItem key={k} value={String(k)}>{k} kWh</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="rounded-xl bg-solar-gray border border-border px-4 py-3">
          <p className="label-caps text-solar-orange">Total Load</p>
          <p className="font-display text-2xl text-solar-navy">{fmtNum(result.totalLoadW, 0)} W</p>
        </div>
      </div>

      {!unlocked ? (
        <CalculatorGate
          calculatorLabel="Backup Duration Calculator"
          inputsSummary={`load=${result.totalLoadW}W, battery=${batteryKwh}kWh`}
          onUnlock={() => setUnlocked(true)}
        />
      ) : (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-3">
            <ResultTile
              label="Backup Time"
              value={`${fmtNum(result.runtimeHours)} hours`}
              caption={`On a ${batteryKwh} kWh battery bank`}
              highlight
            />
            <ResultTile
              label="Recommended Battery"
              value={`${fmtNum(result.recommendedBatteryKwh)} kWh`}
              caption="For ~4 hrs comfortable backup"
            />
          </div>
          <div>
            <p className="label-caps text-solar-orange mb-2">Battery Size vs Runtime</p>
            <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
              {result.perOption.map((o) => (
                <div key={o.kwh} className="rounded-xl border border-border bg-white p-3 text-center">
                  <p className="font-display text-lg text-solar-navy">{o.kwh} kWh</p>
                  <p className="text-xs text-solar-text-muted">{fmtNum(o.hours)} hrs</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}