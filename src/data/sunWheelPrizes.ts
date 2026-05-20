export type SunWheelPrize = {
  key: string;
  label: string;
  short: string; // shown on wheel segment
  weight: number; // probability weight
  emoji: string;
};

// Weights are relative — they don't need to sum to 100.
export const SUN_WHEEL_PRIZES: SunWheelPrize[] = [
  { key: "energy_audit",      label: "Free On-Site Energy Audit & Shading Analysis", short: "Free Energy Audit",      weight: 25, emoji: "🔍" },
  { key: "cleaning_year",     label: "Free First-Year Panel Cleaning (4 visits)",    short: "Free Year of Cleaning",  weight: 15, emoji: "✨" },
  { key: "net_metering",      label: "Free Net-Metering Paperwork & NEPRA Filing",    short: "Free Net-Metering",      weight: 15, emoji: "📄" },
  { key: "warranty_plus",     label: "+1 Year Extended Workmanship Warranty",        short: "+1 Yr Warranty",         weight: 12, emoji: "🛡️" },
  { key: "monitoring",        label: "Free Smart Monitoring App + Setup",            short: "Free Monitoring",        weight: 12, emoji: "📲" },
  { key: "surge_protector",   label: "Free Surge Protector (installed)",             short: "Free Surge Protector",   weight: 10, emoji: "⚡" },
  { key: "db_upgrade",        label: "Free DB Box Upgrade & Wiring Check",           short: "Free DB Upgrade",        weight: 8,  emoji: "🔧" },
  { key: "grand_bundle",      label: "GRAND: Free EV Charger Pre-Wiring + Audit + Cleaning Bundle", short: "🌟 EV Charger Bundle", weight: 3, emoji: "🌟" },
];