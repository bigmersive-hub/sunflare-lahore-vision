import dhaImg from "@/assets/projects/dha-phase-5.jpg";
import gulbergImg from "@/assets/projects/gulberg-iii.jpg";
import joharImg from "@/assets/projects/johar-town.jpg";
import bahriaImg from "@/assets/projects/bahria-town.jpg";
import modelImg from "@/assets/projects/model-town.jpg";
import kotLakhpatImg from "@/assets/projects/kot-lakhpat.jpg";
import wapdaImg from "@/assets/projects/wapda-town.jpg";
import gardenImg from "@/assets/projects/garden-town.jpg";
import askariImg from "@/assets/projects/askari-10.jpg";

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
  image: string;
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
    beforePkr: 95000,
    afterPkr: 6500,
    installed: "March 2025",
    categories: ["Residential", "Hybrid"],
    image: dhaImg,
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
    beforePkr: 72000,
    afterPkr: 0,
    installed: "January 2025",
    categories: ["Residential", "Net Metering"],
    image: gulbergImg,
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
    beforePkr: 115000,
    afterPkr: 8200,
    installed: "February 2025",
    categories: ["Residential", "Hybrid"],
    image: joharImg,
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
    beforePkr: 58000,
    afterPkr: 4500,
    installed: "April 2025",
    categories: ["Residential", "Hybrid"],
    image: bahriaImg,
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
    beforePkr: 135000,
    afterPkr: 0,
    installed: "December 2024",
    categories: ["Residential", "Net Metering"],
    image: modelImg,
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
    beforePkr: 480000,
    afterPkr: 38000,
    installed: "November 2024",
    categories: ["Commercial", "Net Metering"],
    image: kotLakhpatImg,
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
    beforePkr: 70000,
    afterPkr: 5800,
    installed: "May 2025",
    categories: ["Residential", "Hybrid"],
    image: wapdaImg,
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
    beforePkr: 88000,
    afterPkr: 6400,
    installed: "April 2025",
    categories: ["Residential", "Hybrid"],
    image: gardenImg,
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
    beforePkr: 52000,
    afterPkr: 0,
    installed: "March 2025",
    categories: ["Residential", "Off-Grid"],
    image: askariImg,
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