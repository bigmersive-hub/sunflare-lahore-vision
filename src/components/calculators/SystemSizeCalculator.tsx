import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { calcSize, fmtNum } from "@/lib/calculators";
import { CalculatorGate } from "./CalculatorGate";
import { ResultTile } from "./ResultTile";

const TYPES = ["Home", "Office", "Factory", "Commercial Plaza"] as const;

export function SystemSizeCalculator() {
  const [bill, setBill] = useState("25000");
  const [propertyType, setPropertyType] = useState<typeof TYPES[number]>("Home");
  const [unlocked, setUnlocked] = useState(false);

  const result = useMemo(
    () => calcSize({ monthlyBillPkr: Number(bill) || 0, propertyType }),
    [bill, propertyType]
  );

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-sm font-semibold">Monthly Bill (PKR)</Label>
          <Input
            value={bill}
            onChange={(e) => setBill(e.target.value.replace(/[^0-9]/g, ""))}
            className="h-12"
            inputMode="numeric"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-sm font-semibold">Property Type</Label>
          <Select value={propertyType} onValueChange={(v) => setPropertyType(v as typeof propertyType)}>
            <SelectTrigger className="h-12"><SelectValue /></SelectTrigger>
            <SelectContent>
              {TYPES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>

      {!unlocked ? (
        <CalculatorGate
          calculatorLabel="System Size Estimator"
          inputsSummary={`bill=${bill}, type=${propertyType}`}
          onUnlock={() => setUnlocked(true)}
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <ResultTile
            label="System Size"
            value={`${fmtNum(result.recommendedKw)} kW`}
            caption={`~${result.monthlyUnits} units/month`}
            highlight
          />
          <ResultTile label="Solar Panels" value={`${result.panelCount}`} caption="Tier-1, ~580 W each" />
          <ResultTile label="Inverter" value={`${fmtNum(result.inverterKw)} kW`} caption="Hybrid recommended" />
          <ResultTile label="Roof Area Needed" value={`${result.roofAreaSqft} sqft`} caption="Approx clear roof" />
        </div>
      )}
    </div>
  );
}