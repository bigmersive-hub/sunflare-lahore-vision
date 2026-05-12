import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { calcRoi, fmtNum, fmtPKR } from "@/lib/calculators";
import { CalculatorGate } from "./CalculatorGate";
import { ResultTile } from "./ResultTile";

export function RoiCalculator() {
  const [bill, setBill] = useState("25000");
  const [shading, setShading] = useState<"none" | "some" | "heavy">("none");
  const [unlocked, setUnlocked] = useState(false);

  const result = useMemo(
    () => calcRoi({ monthlyBillPkr: Number(bill) || 0, shading }),
    [bill, shading]
  );

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-sm font-semibold">Monthly WAPDA Bill (PKR)</Label>
          <Input
            value={bill}
            onChange={(e) => setBill(e.target.value.replace(/[^0-9]/g, ""))}
            inputMode="numeric"
            placeholder="25000"
            className="h-12"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-sm font-semibold">Roof Shading</Label>
          <Select value={shading} onValueChange={(v) => setShading(v as typeof shading)}>
            <SelectTrigger className="h-12"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="none">No shading (open roof)</SelectItem>
              <SelectItem value="some">Some shading (trees / nearby buildings)</SelectItem>
              <SelectItem value="heavy">Heavy shading</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {!unlocked ? (
        <CalculatorGate
          calculatorLabel="ROI Calculator"
          inputsSummary={`bill=${bill}, shading=${shading}`}
          onUnlock={() => setUnlocked(true)}
        />
      ) : (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <ResultTile
              label="Recommended System"
              value={`${fmtNum(result.recommendedKw)} kW`}
              caption={`Covers ~${fmtNum(result.monthlyUnits, 0)} units/month`}
              highlight
            />
            <ResultTile label="Estimated System Cost" value={fmtPKR(result.systemCost)} caption="Installed, on-grid" />
            <ResultTile label="Monthly Savings" value={fmtPKR(result.monthlySavings)} caption="vs current bill" />
            <ResultTile label="Payback Period" value={`${fmtNum(result.paybackYears)} yrs`} caption="At current tariffs" />
            <ResultTile
              label="25-Year Savings"
              value={fmtPKR(result.lifetimeSavings)}
              caption="Net of panel degradation"
            />
            <ResultTile
              label="Lifetime ROI"
              value={`${fmtNum((result.lifetimeSavings / result.systemCost) * 100, 0)}%`}
              caption="Total return on investment"
            />
          </div>
          <p className="text-xs text-solar-text-muted">
            Estimates are indicative based on Lahore averages. A free site visit gives you exact numbers.
          </p>
        </div>
      )}
    </div>
  );
}