import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { calcGenVsSolar, fmtNum, fmtPKR } from "@/lib/calculators";
import { CalculatorGate } from "./CalculatorGate";
import { ResultTile } from "./ResultTile";

export function GeneratorVsSolarCalculator() {
  const [kva, setKva] = useState("10");
  const [fuel, setFuel] = useState<"petrol" | "diesel">("petrol");
  const [hours, setHours] = useState("4");
  const [bill, setBill] = useState("25000");
  const [unlocked, setUnlocked] = useState(false);

  const result = useMemo(
    () =>
      calcGenVsSolar({
        generatorKva: Number(kva) || 0,
        fuel,
        hoursPerDay: Number(hours) || 0,
        monthlyBillPkr: Number(bill) || 0,
      }),
    [kva, fuel, hours, bill]
  );

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-sm font-semibold">Generator Size (kVA)</Label>
          <Input value={kva} onChange={(e) => setKva(e.target.value.replace(/[^0-9.]/g, ""))} className="h-12" inputMode="decimal" />
        </div>
        <div className="space-y-1.5">
          <Label className="text-sm font-semibold">Fuel</Label>
          <Select value={fuel} onValueChange={(v) => setFuel(v as typeof fuel)}>
            <SelectTrigger className="h-12"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="petrol">Petrol</SelectItem>
              <SelectItem value="diesel">Diesel</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label className="text-sm font-semibold">Hours Run / Day</Label>
          <Input value={hours} onChange={(e) => setHours(e.target.value.replace(/[^0-9.]/g, ""))} className="h-12" inputMode="decimal" />
        </div>
        <div className="space-y-1.5">
          <Label className="text-sm font-semibold">Monthly Electricity Bill (PKR)</Label>
          <Input value={bill} onChange={(e) => setBill(e.target.value.replace(/[^0-9]/g, ""))} className="h-12" inputMode="numeric" />
        </div>
      </div>

      {!unlocked ? (
        <CalculatorGate
          calculatorLabel="Generator vs Solar"
          inputsSummary={`kva=${kva}, fuel=${fuel}, hours=${hours}, bill=${bill}`}
          onUnlock={() => setUnlocked(true)}
        />
      ) : (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <ResultTile label="Monthly Fuel Cost" value={fmtPKR(result.monthlyFuelCost)} caption="At today's prices" />
            <ResultTile label="5-Year Generator Cost" value={fmtPKR(result.fiveYearGeneratorCost)} caption="Fuel + maintenance + bill" />
            <ResultTile label="5-Year Solar Cost" value={fmtPKR(result.fiveYearSolarCost)} caption="Hybrid system installed" />
            <ResultTile
              label="Net 5-Yr Savings"
              value={fmtPKR(result.netSavings)}
              caption="Money back in your pocket"
              highlight
            />
            <ResultTile
              label="Break-even"
              value={
                isFinite(result.breakEvenMonths)
                  ? `${fmtNum(result.breakEvenMonths, 0)} months`
                  : "—"
              }
              caption="When solar pays for itself"
            />
            <ResultTile
              label="CO₂ Saved (5 yrs)"
              value={`${fmtNum(result.co2SavedKg / 1000)} tons`}
              caption="vs running the generator"
            />
          </div>
        </div>
      )}
    </div>
  );
}