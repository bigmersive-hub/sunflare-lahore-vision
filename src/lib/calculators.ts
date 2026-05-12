// Editable constants for Pakistan / Lahore solar calculations.
// Values are rough averages and can be tuned without UI changes.

export const SOLAR_CONST = {
  tariffPerUnit: 60,            // PKR per kWh (avg slab incl. taxes for typical residential)
  systemCostPerKw: 155000,      // PKR per kW installed (on-grid, 2026 estimate)
  hybridCostPerKw: 185000,      // PKR per kW with hybrid inverter (battery costed separately)
  peakSunHours: 5,              // Lahore avg
  panelWatt: 580,               // Tier-1 panel
  inverterOversize: 1.1,
  degradationPerYear: 0.005,
  lifetimeYears: 25,
  batteryUsableFraction: 0.9,   // lithium DoD
  // Generator
  petrolPricePerLitre: 280,
  dieselPricePerLitre: 290,
  petrolLitresPerKwh: 0.35,
  dieselLitresPerKwh: 0.28,
  generatorMaintPerYear: 25000,
  // CO2
  kgCo2PerKwhGrid: 0.45,
  kgCo2PerLitreFuel: 2.6,
  // Hybrid extras
  batteryCostPerKwh: 70000,     // PKR per kWh of lithium battery
  minHybridKw: 6,               // we only sell hybrid systems 6 kW and up
  maxHybridKw: 16,              // cap recommendation at 16 kW residential/SMB
  maxBatteryKwh: 32,            // cap battery bank at 32 kWh
  financeMonths: 36,            // 0% partner financing horizon for "from PKR/mo" display
};

export const APPLIANCES = [
  { id: "fan", label: "Ceiling Fan", watts: 80, defaultHours: 10 },
  { id: "led", label: "LED Light", watts: 12, defaultHours: 6 },
  { id: "tv", label: "LED TV", watts: 100, defaultHours: 4 },
  { id: "fridge", label: "Refrigerator", watts: 200, defaultHours: 24 },
  { id: "ac1", label: "Inverter AC (1 ton)", watts: 900, defaultHours: 6 },
  { id: "ac15", label: "Inverter AC (1.5 ton)", watts: 1300, defaultHours: 6 },
  { id: "pump", label: "Water Pump", watts: 750, defaultHours: 1 },
  { id: "iron", label: "Iron", watts: 1000, defaultHours: 0.5 },
  { id: "microwave", label: "Microwave", watts: 1100, defaultHours: 0.3 },
] as const;

export type ApplianceId = typeof APPLIANCES[number]["id"];

export const fmtPKR = (n: number) => {
  if (!isFinite(n)) return "—";
  if (n >= 10_000_000) return `PKR ${(n / 10_000_000).toFixed(2)} Cr`;
  if (n >= 100_000) return `PKR ${(n / 100_000).toFixed(2)} Lac`;
  return `PKR ${Math.round(n).toLocaleString("en-PK")}`;
};

export const fmtNum = (n: number, digits = 1) =>
  isFinite(n) ? n.toLocaleString("en-PK", { maximumFractionDigits: digits }) : "—";

// ---------- ROI / Payback ----------
export interface RoiInput {
  monthlyBillPkr: number;
  shading: "none" | "some" | "heavy";
}
export interface RoiResult {
  recommendedKw: number;
  systemCost: number;
  monthlySavings: number;
  paybackYears: number;
  lifetimeSavings: number;
  monthlyUnits: number;
}
export function calcRoi({ monthlyBillPkr, shading }: RoiInput): RoiResult {
  const c = SOLAR_CONST;
  const monthlyUnits = monthlyBillPkr / c.tariffPerUnit;
  const dailyUnits = monthlyUnits / 30;
  const shadeFactor = shading === "none" ? 1 : shading === "some" ? 0.85 : 0.65;
  const recommendedKw = Math.max(1, dailyUnits / (c.peakSunHours * shadeFactor));
  const systemCost = recommendedKw * c.systemCostPerKw;
  const monthlySavings = monthlyBillPkr * 0.9; // bulk offset for net-metered residential
  const paybackYears = systemCost / (monthlySavings * 12);
  // 25-yr savings with degradation
  let lifetime = 0;
  for (let y = 0; y < c.lifetimeYears; y++) {
    lifetime += monthlySavings * 12 * Math.pow(1 - c.degradationPerYear, y);
  }
  return {
    recommendedKw: round1(recommendedKw),
    systemCost,
    monthlySavings,
    paybackYears: round1(paybackYears),
    lifetimeSavings: lifetime,
    monthlyUnits: Math.round(monthlyUnits),
  };
}

// ---------- Backup duration ----------
export interface BackupInput {
  loads: Record<string, number>; // applianceId -> qty
  batteryKwh: number;
}
export interface BackupResult {
  totalLoadW: number;
  runtimeHours: number;
  recommendedBatteryKwh: number;
  perOption: { kwh: number; hours: number }[];
}
export function calcBackup({ loads, batteryKwh }: BackupInput): BackupResult {
  const totalLoadW = APPLIANCES.reduce(
    (sum, a) => sum + (loads[a.id] || 0) * a.watts,
    0
  );
  const usable = batteryKwh * SOLAR_CONST.batteryUsableFraction * 1000; // Wh
  const runtimeHours = totalLoadW > 0 ? usable / totalLoadW : 0;
  const recommendedBatteryKwh = Math.min(
    SOLAR_CONST.maxBatteryKwh,
    Math.max(
      5,
      Math.ceil(((totalLoadW * 4) / 1000 / SOLAR_CONST.batteryUsableFraction) * 2) / 2
    )
  ); // size for ~4 hrs backup, round to 0.5 kWh, clamp 5–32
  const perOption = [5, 10, 16, 20, 25, 32].map((kwh) => ({
    kwh,
    hours: totalLoadW > 0 ? round1((kwh * SOLAR_CONST.batteryUsableFraction * 1000) / totalLoadW) : 0,
  }));
  return {
    totalLoadW,
    runtimeHours: round1(runtimeHours),
    recommendedBatteryKwh,
    perOption,
  };
}

// ---------- Generator vs Solar ----------
export interface GenVsSolarInput {
  generatorKva: number;
  fuel: "petrol" | "diesel";
  hoursPerDay: number;
  monthlyBillPkr: number;
}
export interface GenVsSolarResult {
  monthlyFuelCost: number;
  fiveYearGeneratorCost: number;
  fiveYearSolarCost: number;
  netSavings: number;
  breakEvenMonths: number;
  co2SavedKg: number;
}
export function calcGenVsSolar({
  generatorKva,
  fuel,
  hoursPerDay,
  monthlyBillPkr,
}: GenVsSolarInput): GenVsSolarResult {
  const c = SOLAR_CONST;
  const kw = generatorKva * 0.8 * 0.6; // load factor
  const dailyKwh = kw * hoursPerDay;
  const litresPerKwh = fuel === "petrol" ? c.petrolLitresPerKwh : c.dieselLitresPerKwh;
  const fuelPrice = fuel === "petrol" ? c.petrolPricePerLitre : c.dieselPricePerLitre;
  const monthlyFuelCost = dailyKwh * 30 * litresPerKwh * fuelPrice;
  const annualGen = monthlyFuelCost * 12 + c.generatorMaintPerYear;
  const fiveYearGeneratorCost = annualGen * 5 + monthlyBillPkr * 12 * 5;

  // Solar hybrid sized to cover bill + ~half generator load
  const monthlyUnits = monthlyBillPkr / c.tariffPerUnit + dailyKwh * 30 * 0.5;
  const recKw = Math.max(3, monthlyUnits / 30 / c.peakSunHours);
  const solarCapex = recKw * c.hybridCostPerKw;
  const solarOpexPerYear = monthlyBillPkr * 12 * 0.1; // small residual
  const fiveYearSolarCost = solarCapex + solarOpexPerYear * 5;

  const netSavings = fiveYearGeneratorCost - fiveYearSolarCost;
  const monthlySavings = (annualGen + monthlyBillPkr * 12) / 12 - solarOpexPerYear / 12;
  const breakEvenMonths = monthlySavings > 0 ? Math.ceil(solarCapex / monthlySavings) : Infinity;
  const co2SavedKg =
    dailyKwh * 365 * 5 * c.kgCo2PerLitreFuel * litresPerKwh +
    (monthlyBillPkr / c.tariffPerUnit) * 12 * 5 * c.kgCo2PerKwhGrid;

  return {
    monthlyFuelCost,
    fiveYearGeneratorCost,
    fiveYearSolarCost,
    netSavings,
    breakEvenMonths,
    co2SavedKg,
  };
}

// ---------- System size estimator ----------
export interface SizeInput {
  monthlyBillPkr: number;
  propertyType: "Home" | "Office" | "Factory" | "Commercial Plaza";
}
export interface SizeResult {
  recommendedKw: number;
  panelCount: number;
  inverterKw: number;
  roofAreaSqft: number;
  monthlyUnits: number;
}
export function calcSize({ monthlyBillPkr, propertyType }: SizeInput): SizeResult {
  const c = SOLAR_CONST;
  const monthlyUnits = monthlyBillPkr / c.tariffPerUnit;
  const dailyUnits = monthlyUnits / 30;
  const buffer = propertyType === "Factory" ? 1.2 : propertyType === "Commercial Plaza" ? 1.15 : 1.0;
  const recommendedKw = Math.max(1, (dailyUnits / c.peakSunHours) * buffer);
  const panelCount = Math.ceil((recommendedKw * 1000) / c.panelWatt);
  const inverterKw = round1(recommendedKw * c.inverterOversize);
  const roofAreaSqft = Math.ceil(panelCount * 22); // ~22 sqft / 580W panel
  return {
    recommendedKw: round1(recommendedKw),
    panelCount,
    inverterKw,
    roofAreaSqft,
    monthlyUnits: Math.round(monthlyUnits),
  };
}

function round1(n: number) {
  return Math.round(n * 10) / 10;
}

// ---------- Combined System Size + ROI (hybrid only, min 6 kW) ----------
export interface SystemRoiInput {
  loads: Record<string, number>;            // applianceId -> qty
  hours: Record<string, number>;            // applianceId -> hours/day
  propertyType: "Home" | "Office" | "Factory" | "Commercial Plaza";
  shading: "none" | "some" | "heavy";
  monthlyBillPkr?: number;                  // optional override / cross-check
  peakSunHours?: number;                    // optional advanced override
}
export interface SystemRoiResult {
  totalLoadW: number;
  applianceDailyKwh: number;
  effectiveDailyKwh: number;
  monthlyUnits: number;
  recommendedKw: number;
  panelCount: number;
  inverterKw: number;
  batteryKwh: number;
  roofAreaSqft: number;
  systemCost: number;
  monthlyInstallment: number;
  monthlySavings: number;
  paybackYears: number;
  lifetimeSavings: number;
  lifetimeRoiPct: number;
}
export function calcSystemAndRoi({
  loads,
  hours,
  propertyType,
  shading,
  monthlyBillPkr,
  peakSunHours,
}: SystemRoiInput): SystemRoiResult {
  const c = SOLAR_CONST;
  const sun = peakSunHours && peakSunHours > 0 ? peakSunHours : c.peakSunHours;

  const totalLoadW = APPLIANCES.reduce(
    (sum, a) => sum + (loads[a.id] || 0) * a.watts,
    0
  );
  const applianceDailyKwh = APPLIANCES.reduce(
    (sum, a) => sum + ((loads[a.id] || 0) * a.watts * (hours[a.id] ?? a.defaultHours)) / 1000,
    0
  );
  const billDailyKwh = monthlyBillPkr && monthlyBillPkr > 0
    ? monthlyBillPkr / c.tariffPerUnit / 30
    : 0;
  const effectiveDailyKwh = Math.max(applianceDailyKwh, billDailyKwh);

  const shadeFactor = shading === "none" ? 1 : shading === "some" ? 0.85 : 0.65;
  const buffer = propertyType === "Factory" ? 1.2 : propertyType === "Commercial Plaza" ? 1.15 : 1.05;
  const computedKw = (effectiveDailyKwh / (sun * shadeFactor)) * buffer;
  const recommendedKw = Math.min(
    c.maxHybridKw,
    Math.max(c.minHybridKw, Math.ceil(computedKw * 2) / 2)
  );

  const panelCount = Math.ceil((recommendedKw * 1000) / c.panelWatt);
  const inverterKw = round1(recommendedKw * c.inverterOversize);
  // battery sized for ~4 hours of total connected load, min 5 kWh, round to 0.5
  const batteryRaw = (totalLoadW * 4) / 1000 / c.batteryUsableFraction;
  const batteryKwh = Math.min(
    c.maxBatteryKwh,
    Math.max(5, Math.ceil(batteryRaw * 2) / 2)
  );
  const roofAreaSqft = Math.ceil(panelCount * 22);

  const systemCost = recommendedKw * c.hybridCostPerKw + batteryKwh * c.batteryCostPerKwh;
  const monthlyInstallment = Math.round(systemCost / c.financeMonths);
  const monthlyUnits = Math.round(effectiveDailyKwh * 30);
  const monthlySavings = monthlyUnits * c.tariffPerUnit * 0.9;
  const paybackYears = monthlySavings > 0 ? systemCost / (monthlySavings * 12) : Infinity;

  let lifetime = 0;
  for (let y = 0; y < c.lifetimeYears; y++) {
    lifetime += monthlySavings * 12 * Math.pow(1 - c.degradationPerYear, y);
  }
  const lifetimeSavings = lifetime - systemCost;

  return {
    totalLoadW,
    applianceDailyKwh: round1(applianceDailyKwh),
    effectiveDailyKwh: round1(effectiveDailyKwh),
    monthlyUnits,
    recommendedKw,
    panelCount,
    inverterKw,
    batteryKwh,
    roofAreaSqft,
    systemCost,
    monthlyInstallment,
    monthlySavings,
    paybackYears: round1(paybackYears),
    lifetimeSavings,
    lifetimeRoiPct: Math.round((lifetimeSavings / systemCost) * 100),
  };
}