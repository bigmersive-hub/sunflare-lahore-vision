export type ProjectBadge = "HYBRID" | "NET METERING" | "OFF-GRID" | "COMMERCIAL";
export type ProjectCategory = "Residential" | "Commercial" | "Hybrid" | "Net Metering" | "Off-Grid";

export interface Project {
  id: string;
  area: string;
  badge: ProjectBadge;
  sizeKw: number;
  systemLabel: string;          // "10 kW Hybrid System"
  panels: string;               // "20 × LONGi Hi-MO6 500W"
  battery: string;              // "10kWh Pylontech LiFePO4" | "None"
  backupHours: number;          // 0 if no battery
  beforePkr: number;
  afterPkr: number;
  installed: string;            // "March 2025"
  categories: ProjectCategory[];
}

export const PROJECTS: Project[] = [
  {
    id: "dha-phase-5",
    area: "DHA Phase 5",
    badge: "HYBRID",
    sizeKw: 10,
    systemLabel: "10 kW Hybrid System",
    panels: "20 × LONGi Hi-MO6 500W",
    battery: "10kWh Pylontech LiFePO4",
    backupHours: 8,
    beforePkr: 45000,
    afterPkr: 4200,
    installed: "March 2025",
    categories: ["Residential", "Hybrid"],
  },
  {
    id: "gulberg-iii",
    area: "Gulberg III",
    badge: "NET METERING",
    sizeKw: 8,
    systemLabel: "8 kW Net Metering System",
    panels: "16 × Jinko Tiger Neo 500W",
    battery: "None",
    backupHours: 0,
    beforePkr: 32000,
    afterPkr: 2800,
    installed: "January 2025",
    categories: ["Residential", "Net Metering"],
  },
  {
    id: "johar-town",
    area: "Johar Town",
    badge: "HYBRID",
    sizeKw: 12,
    systemLabel: "12 kW Hybrid System",
    panels: "24 × LONGi Hi-MO7 500W",
    battery: "15kWh LiFePO4",
    backupHours: 10,
    beforePkr: 55000,
    afterPkr: 5100,
    installed: "February 2025",
    categories: ["Residential", "Hybrid"],
  },
  {
    id: "bahria-town",
    area: "Bahria Town",
    badge: "HYBRID",
    sizeKw: 6,
    systemLabel: "6 kW Hybrid System",
    panels: "12 × JA Solar 500W",
    battery: "5kWh LiFePO4",
    backupHours: 5,
    beforePkr: 22000,
    afterPkr: 2100,
    installed: "April 2025",
    categories: ["Residential", "Hybrid"],
  },
  {
    id: "model-town",
    area: "Model Town",
    badge: "NET METERING",
    sizeKw: 15,
    systemLabel: "15 kW Net Metering System",
    panels: "30 × Trina Vertex 500W",
    battery: "None",
    backupHours: 0,
    beforePkr: 68000,
    afterPkr: 5500,
    installed: "December 2024",
    categories: ["Residential", "Net Metering"],
  },
  {
    id: "kot-lakhpat",
    area: "Kot Lakhpat Industrial",
    badge: "COMMERCIAL",
    sizeKw: 50,
    systemLabel: "50 kW Commercial System",
    panels: "100 × LONGi Hi-MO6 500W",
    battery: "None",
    backupHours: 0,
    beforePkr: 220000,
    afterPkr: 18000,
    installed: "November 2024",
    categories: ["Commercial", "Net Metering"],
  },
  {
    id: "wapda-town",
    area: "Wapda Town",
    badge: "HYBRID",
    sizeKw: 8,
    systemLabel: "8 kW Hybrid System",
    panels: "16 × Canadian Solar 500W",
    battery: "10kWh LiFePO4",
    backupHours: 8,
    beforePkr: 30000,
    afterPkr: 2600,
    installed: "May 2025",
    categories: ["Residential", "Hybrid"],
  },
  {
    id: "garden-town",
    area: "Garden Town",
    badge: "HYBRID",
    sizeKw: 10,
    systemLabel: "10 kW Hybrid System",
    panels: "20 × Jinko Tiger Neo 500W",
    battery: "10kWh LiFePO4",
    backupHours: 8,
    beforePkr: 42000,
    afterPkr: 3800,
    installed: "April 2025",
    categories: ["Residential", "Hybrid"],
  },
  {
    id: "askari-10",
    area: "Askari 10",
    badge: "OFF-GRID",
    sizeKw: 5,
    systemLabel: "5 kW Off-Grid System",
    panels: "10 × JA Solar 500W",
    battery: "15kWh LiFePO4",
    backupHours: 14,
    beforePkr: 18000,
    afterPkr: 0,
    installed: "March 2025",
    categories: ["Residential", "Off-Grid"],
  },
];

export const PROJECT_FILTERS: ("All" | ProjectCategory)[] = [
  "All",
  "Residential",
  "Commercial",
  "Hybrid",
  "Net Metering",
  "Off-Grid",
];