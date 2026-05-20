import { IMG } from "@/lib/images";

export interface AreaFAQ {
  q: string;
  a: string;
}

export interface AreaData {
  slug: string;            // url path after /
  name: string;            // display: "DHA Lahore"
  shortName: string;       // for body copy: "DHA"
  installations: number;
  avgSavingPkr: number;
  totalCapacity: string;   // "1.8 MW" / "850 kW"
  loadSheddingHours: number;
  whyParagraph: string;
  testimonial: {
    quote: string;
    author: string;
    location: string;
  };
  faqs: AreaFAQ[];
  related: string[];       // slugs of 3 nearby areas
  heroImage: string;
  whyImage: string;
  lescoImage: string;
  installImages: [string, string, string];
}

const I = IMG;

export const AREAS: AreaData[] = [
  {
    slug: "solar-dha-lahore",
    name: "DHA Lahore",
    shortName: "DHA",
    installations: 120,
    avgSavingPkr: 88000,
    totalCapacity: "1.8 MW",
    loadSheddingHours: 4,
    whyParagraph:
      "DHA Lahore residents enjoy some of the city's best infrastructure — but even DHA faces 4+ hours of load shedding daily, and WAPDA bills in DHA regularly exceed Rs. 50,000/month for larger homes. With premium properties and high energy consumption from multiple ACs and large spaces, DHA homeowners see the fastest ROI on solar in all of Lahore. Big Tech Solar has completed 120+ installations across DHA Phase 1 through Phase 9.",
    testimonial: {
      quote:
        "We have a 1 Kanal house in DHA Phase 5 with 4 ACs running. Our WAPDA bill was Rs. 1,15,000/month. After Big Tech Solar installed our 15kW hybrid system, we pay under Rs. 8,500. Best decision we ever made.",
      author: "Tariq Ahmed",
      location: "DHA Phase 5",
    },
    faqs: [
      { q: "How many solar installations has Big Tech Solar done in DHA?", a: "120+ installations across DHA Phase 1–9, from 5kW residential systems to 25kW commercial units." },
      { q: "What is the average load shedding in DHA and how does solar help?", a: "DHA faces around 4 hours of daily load shedding. A hybrid solar system with lithium battery backup covers every outage silently — no generator noise or fumes." },
      { q: "Is LESCO net metering available in DHA?", a: "Yes, fully available. We handle all LESCO paperwork, feeder coordination and final approval for DHA connections." },
      { q: "How much does a 10kW solar system cost in DHA, Lahore?", a: "Approximately Rs. 9,00,000–11,00,000 fully installed, including panels, hybrid inverter, lithium battery and net metering paperwork." },
      { q: "How long does installation take in DHA?", a: "2–3 days for a standard residential install in DHA, with minimal disruption to your daily routine." },
    ],
    related: ["solar-bahria-town-lahore", "solar-askari-lahore", "solar-lake-city-lahore"],
    heroImage: I.heroRooftop,
    whyImage: I.homeSolar,
    lescoImage: I.monitoring,
    installImages: [I.panelsRoof, I.heroInstall, I.heroPremium],
  },
  {
    slug: "solar-gulberg-lahore",
    name: "Gulberg",
    shortName: "Gulberg",
    installations: 85,
    avgSavingPkr: 70000,
    totalCapacity: "1.1 MW",
    loadSheddingHours: 6,
    whyParagraph:
      "Gulberg is Lahore's commercial and residential heart — and with 6+ hours of load shedding hitting both homes and businesses, solar is no longer optional. Whether it's your MM Alam Road restaurant, your Gulberg office, or your family home, Big Tech Solar has the right system. We've completed 85+ installations across Gulberg I, II, III, IV and V.",
    testimonial: {
      quote:
        "My restaurant in Gulberg was spending Rs. 2,80,000/month on WAPDA and generators combined. Big Tech Solar's commercial system cut that to Rs. 18,000. The ROI was under 2 years.",
      author: "Asif Malik",
      location: "Gulberg II",
    },
    faqs: [
      { q: "How many solar installations has Big Tech Solar done in Gulberg?", a: "85+ installations across Gulberg I through V — residential, restaurants, offices and retail." },
      { q: "What is the average load shedding in Gulberg and how does solar help?", a: "Gulberg faces around 6 hours daily — critical for businesses. Our hybrid systems keep operations running through every outage." },
      { q: "Is LESCO net metering available in Gulberg?", a: "Yes, including 3-phase commercial connections. We handle the entire net metering application end-to-end." },
      { q: "How much does a 10kW solar system cost in Gulberg, Lahore?", a: "Approximately Rs. 9,00,000–10,50,000 fully installed with hybrid inverter and lithium battery." },
      { q: "How long does installation take in Gulberg?", a: "1–2 days for residential, 2–4 days for commercial. We schedule around your business hours." },
    ],
    related: ["solar-model-town-lahore", "solar-garden-town-lahore", "solar-johar-town-lahore"],
    heroImage: I.heroCity,
    whyImage: I.cardCommercial,
    lescoImage: I.warranty,
    installImages: [I.heroOffice, I.cardCommercial, I.heroInstall],
  },
  {
    slug: "solar-johar-town-lahore",
    name: "Johar Town",
    shortName: "Johar Town",
    installations: 95,
    avgSavingPkr: 65000,
    totalCapacity: "1.2 MW",
    loadSheddingHours: 8,
    whyParagraph:
      "Johar Town families face up to 8 hours of daily load shedding — one of the highest in Lahore's major residential areas. With average bills of Rs. 65,000–1,10,000/month and long outages, solar with battery backup isn't just a saving — it's a necessity. Big Tech Solar is the most installed solar company in Johar Town with 95+ completed projects across all blocks.",
    testimonial: {
      quote:
        "We were dealing with 8–10 hours of loadshedding in Johar Town Block E. After the 10kWh battery system, we don't even notice when WAPDA goes. Our bill dropped from Rs. 85,000 to Rs. 6,500.",
      author: "Usman Raza",
      location: "Johar Town Block E",
    },
    faqs: [
      { q: "How many solar installations has Big Tech Solar done in Johar Town?", a: "95+ projects across every Johar Town block — the highest count of any solar company in the area." },
      { q: "What is the average load shedding in Johar Town and how does solar help?", a: "Around 8 hours daily. Full lithium battery backup is highly recommended so your home runs uninterrupted." },
      { q: "Is LESCO net metering available in Johar Town?", a: "Yes — Johar Town feeders are approved. We handle the application, drawings and metering coordination." },
      { q: "How much does a 10kW solar system cost in Johar Town, Lahore?", a: "Approximately Rs. 8,50,000–10,00,000 fully installed including panels, hybrid inverter and battery." },
      { q: "How long does installation take in Johar Town?", a: "1–2 days for a standard residential system, including commissioning and app setup." },
    ],
    related: ["solar-wapda-town-lahore", "solar-garden-town-lahore", "solar-valencia-town-lahore"],
    heroImage: I.heroFamily,
    whyImage: I.homeLit,
    lescoImage: I.monitoring,
    installImages: [I.panelsRoof, I.heroInstall, I.techInspect],
  },
  {
    slug: "solar-bahria-town-lahore",
    name: "Bahria Town",
    shortName: "Bahria Town",
    installations: 70,
    avgSavingPkr: 62000,
    totalCapacity: "900 kW",
    loadSheddingHours: 6,
    whyParagraph:
      "Bahria Town Lahore is built on the promise of a premium lifestyle — but load shedding still hits 6+ hours daily, and WAPDA bills for larger Bahria homes regularly cross Rs. 80,000/month. With wide rooftops perfect for solar panels and high energy consumption from modern amenities, Bahria homes deliver excellent solar performance. Big Tech Solar has 70+ installations across Bahria Town's sectors.",
    testimonial: {
      quote:
        "The team at Big Tech Solar was professional from survey to installation. Our Bahria Town home now runs completely on solar through the day. Saving Rs. 70,000 every month.",
      author: "Sana Nawaz",
      location: "Bahria Town Sector C",
    },
    faqs: [
      { q: "How many solar installations has Big Tech Solar done in Bahria Town?", a: "70+ installations across Bahria Town sectors — both Awami and standard villas." },
      { q: "What is the average load shedding in Bahria Town and how does solar help?", a: "Around 6 hours daily. A hybrid system with lithium battery handles it fully — silently and automatically." },
      { q: "Is LESCO net metering available in Bahria Town?", a: "Yes, Bahria Town has approved net metering. We coordinate with the housing society and LESCO on your behalf." },
      { q: "How much does a 10kW solar system cost in Bahria Town, Lahore?", a: "Approximately Rs. 8,00,000–10,00,000 fully installed." },
      { q: "How long does installation take in Bahria Town?", a: "2–3 days for standard homes; we coordinate access and security passes with the society management." },
    ],
    related: ["solar-dha-lahore", "solar-lake-city-lahore", "solar-valencia-town-lahore"],
    heroImage: I.heroPremium,
    whyImage: I.cardResidential,
    lescoImage: I.warranty,
    installImages: [I.heroRooftop, I.heroInstall, I.panelsRoof],
  },
  {
    slug: "solar-model-town-lahore",
    name: "Model Town",
    shortName: "Model Town",
    installations: 60,
    avgSavingPkr: 95000,
    totalCapacity: "850 kW",
    loadSheddingHours: 5,
    whyParagraph:
      "Model Town's large, established homes with spacious rooftops are ideal for solar. With average WAPDA bills of Rs. 80,000–1,40,000/month for older, larger homes and 5 hours of daily load shedding, Model Town residents have among the highest solar ROI in Lahore. Our systems are designed specifically for Model Town's larger homes and high energy consumption.",
    testimonial: {
      quote:
        "We have an old Model Town home with a big roof. Big Tech Solar installed 24 panels with full net metering. Down from Rs. 1,25,000 to Rs. 0 per month — we even export back to LESCO.",
      author: "Dr. Khalid Mehmood",
      location: "Model Town Block J",
    },
    faqs: [
      { q: "How many solar installations has Big Tech Solar done in Model Town?", a: "60+ projects across all Model Town blocks, mostly larger residential systems." },
      { q: "What is the average load shedding in Model Town and how does solar help?", a: "Around 5 hours daily — fully covered by a hybrid system with lithium battery backup." },
      { q: "Is LESCO net metering available in Model Town?", a: "Yes, Model Town is fully approved. We file the application and follow it through to approval." },
      { q: "How much does a 10kW solar system cost in Model Town, Lahore?", a: "Approximately Rs. 9,50,000–12,00,000 for the larger homes typical of Model Town." },
      { q: "How long does installation take in Model Town?", a: "2–3 days for the larger Model Town homes, including roof preparation and clean-up." },
    ],
    related: ["solar-gulberg-lahore", "solar-garden-town-lahore", "solar-askari-lahore"],
    heroImage: I.homeSolar,
    whyImage: I.homeLit,
    lescoImage: I.warranty,
    installImages: [I.heroRooftop, I.panelsRoof, I.heroInstall],
  },
  {
    slug: "solar-askari-lahore",
    name: "Askari",
    shortName: "Askari",
    installations: 45,
    avgSavingPkr: 58000,
    totalCapacity: "600 kW",
    loadSheddingHours: 4,
    whyParagraph:
      "Askari Housing Society residents value reliability, discipline, and quality — which is exactly what Big Tech Solar delivers. With security-conscious installations that comply with Askari's strict building rules, our AEDB-certified team has completed 45+ installations across Askari 10 and 11. Minimal disruption during installation, clean workmanship, and full documentation provided.",
    testimonial: {
      quote:
        "As an Askari resident, I was concerned about installation quality and compliance. Big Tech Solar met every requirement and the system has been flawless for 8 months.",
      author: "Brig (R) Imran Khan",
      location: "Askari 10",
    },
    faqs: [
      { q: "How many solar installations has Big Tech Solar done in Askari?", a: "45+ installations across Askari 10 and 11, all compliant with society building rules." },
      { q: "What is the average load shedding in Askari and how does solar help?", a: "Around 4 hours daily — a 10kWh lithium battery handles it comfortably." },
      { q: "Is LESCO net metering available in Askari?", a: "Yes, Askari connections are supported and we manage the full net metering process." },
      { q: "How much does a 10kW solar system cost in Askari, Lahore?", a: "Approximately Rs. 8,50,000–10,50,000 fully installed." },
      { q: "How long does installation take in Askari?", a: "2 days — clean, quiet and society-compliant installation with full documentation." },
    ],
    related: ["solar-dha-lahore", "solar-model-town-lahore", "solar-bahria-town-lahore"],
    heroImage: I.heroConsultant,
    whyImage: I.cardResidential,
    lescoImage: I.warranty,
    installImages: [I.heroRooftop, I.heroInstall, I.techInspect],
  },
  {
    slug: "solar-wapda-town-lahore",
    name: "Wapda Town",
    shortName: "Wapda Town",
    installations: 55,
    avgSavingPkr: 60000,
    totalCapacity: "700 kW",
    loadSheddingHours: 8,
    whyParagraph:
      "Wapda Town — ironically named after the power utility itself — faces some of Lahore's longest load shedding schedules at 8+ hours daily. Middle-income families here are hit hardest by rising tariffs. Big Tech Solar offers the most cost-effective hybrid systems specifically sized for Wapda Town homes, with flexible payment options to make solar accessible for every household.",
    testimonial: {
      quote:
        "The irony of living in Wapda Town and suffering the most loadshedding was not lost on me. Big Tech Solar solved it completely. Rs. 65,000 monthly saving. Highly recommend.",
      author: "Adnan Butt",
      location: "Wapda Town Phase 1",
    },
    faqs: [
      { q: "How many solar installations has Big Tech Solar done in Wapda Town?", a: "55+ installations across Wapda Town Phase 1 and 2." },
      { q: "What is the average load shedding in Wapda Town and how does solar help?", a: "Around 8 hours daily — full lithium battery backup is essential and we size systems accordingly." },
      { q: "Is LESCO net metering available in Wapda Town?", a: "Yes, fully supported. We handle the entire LESCO application for Wapda Town residents." },
      { q: "How much does a 10kW solar system cost in Wapda Town, Lahore?", a: "Approximately Rs. 7,50,000–9,50,000 fully installed." },
      { q: "How long does installation take in Wapda Town?", a: "1–2 days for a standard home system." },
    ],
    related: ["solar-johar-town-lahore", "solar-valencia-town-lahore", "solar-garden-town-lahore"],
    heroImage: I.heroFamily,
    whyImage: I.homeLit,
    lescoImage: I.monitoring,
    installImages: [I.panelsRoof, I.heroInstall, I.heroRooftop],
  },
  {
    slug: "solar-garden-town-lahore",
    name: "Garden Town",
    shortName: "Garden Town",
    installations: 40,
    avgSavingPkr: 75000,
    totalCapacity: "520 kW",
    loadSheddingHours: 6,
    whyParagraph:
      "Garden Town's mix of residential homes and commercial properties makes it one of Lahore's most diverse solar markets. From family homes to clinics, offices and small factories, Big Tech Solar has installed 40+ systems in Garden Town. The area's central location means fast installation response times and easy access for our service team.",
    testimonial: {
      quote:
        "Big Tech Solar installed a system for our clinic in Garden Town. Medical equipment runs perfectly on solar backup. Zero interruption during load shedding. Professional team.",
      author: "Dr. Ayesha Siddiqui",
      location: "Garden Town",
    },
    faqs: [
      { q: "How many solar installations has Big Tech Solar done in Garden Town?", a: "40+ residential and commercial installations in Garden Town." },
      { q: "What is the average load shedding in Garden Town and how does solar help?", a: "Around 6 hours daily — critical for medical and commercial facilities. Our hybrid systems guarantee uptime." },
      { q: "Is LESCO net metering available in Garden Town?", a: "Yes, for both commercial and residential connections." },
      { q: "How much does a 10kW solar system cost in Garden Town, Lahore?", a: "Approximately Rs. 8,00,000–10,00,000 fully installed." },
      { q: "How long does installation take in Garden Town?", a: "1–2 days residential, 2–3 days commercial." },
    ],
    related: ["solar-model-town-lahore", "solar-gulberg-lahore", "solar-johar-town-lahore"],
    heroImage: I.heroOffice,
    whyImage: I.cardCommercial,
    lescoImage: I.warranty,
    installImages: [I.heroOffice, I.heroInstall, I.cardCommercial],
  },
  {
    slug: "solar-valencia-town-lahore",
    name: "Valencia Town",
    shortName: "Valencia Town",
    installations: 35,
    avgSavingPkr: 55000,
    totalCapacity: "450 kW",
    loadSheddingHours: 7,
    whyParagraph:
      "Valencia Town's planned layout and modern homes are ideal for rooftop solar. With 7 hours of daily load shedding and growing energy costs, Valencia Town residents are switching to solar faster than ever. Big Tech Solar has 35+ installations in Valencia Town, with systems sized perfectly for the area's typical 5–10 marla homes.",
    testimonial: {
      quote:
        "The installation in Valencia Town was done in one day. Clean, professional work. Our bill went from Rs. 68,000 to Rs. 4,800. Couldn't be happier.",
      author: "Fahad Mirza",
      location: "Valencia Town Block A",
    },
    faqs: [
      { q: "How many solar installations has Big Tech Solar done in Valencia Town?", a: "35+ installations across Valencia Town blocks." },
      { q: "What is the average load shedding in Valencia Town and how does solar help?", a: "Around 7 hours daily — battery backup is highly recommended and we include it as standard." },
      { q: "Is LESCO net metering available in Valencia Town?", a: "Yes, Valencia Town is approved. We file and follow up the full application." },
      { q: "How much does a 10kW solar system cost in Valencia Town, Lahore?", a: "Approximately Rs. 7,50,000–9,00,000 fully installed." },
      { q: "How long does installation take in Valencia Town?", a: "1–2 days for the standard 5–10 marla homes typical of Valencia." },
    ],
    related: ["solar-bahria-town-lahore", "solar-johar-town-lahore", "solar-wapda-town-lahore"],
    heroImage: I.heroRooftop,
    whyImage: I.cardResidential,
    lescoImage: I.monitoring,
    installImages: [I.heroRooftop, I.panelsRoof, I.heroInstall],
  },
  {
    slug: "solar-lake-city-lahore",
    name: "Lake City",
    shortName: "Lake City",
    installations: 30,
    avgSavingPkr: 92000,
    totalCapacity: "400 kW",
    loadSheddingHours: 5,
    whyParagraph:
      "Lake City is Lahore's premium golf course community — and its large, modern villas with generous rooftops are perfect for high-capacity solar systems. Lake City residents typically have higher energy consumption and higher bills, making the savings from solar exceptionally attractive. Big Tech Solar has installed 30+ premium systems in Lake City with full net metering support.",
    testimonial: {
      quote:
        "We invested in a 20kW system for our Lake City villa. Big Tech Solar handled everything perfectly. From Rs. 1,85,000/month WAPDA bill to under Rs. 12,000. Unbelievable ROI.",
      author: "Ahmed Nadeem",
      location: "Lake City Sector M-7",
    },
    faqs: [
      { q: "How many solar installations has Big Tech Solar done in Lake City?", a: "30+ premium villa installations in Lake City sectors." },
      { q: "What is the average load shedding in Lake City and how does solar help?", a: "Around 5 hours daily — a hybrid system with sizable lithium battery covers it fully." },
      { q: "Is LESCO net metering available in Lake City?", a: "Yes, Lake City net metering is supported. We handle the entire process." },
      { q: "How much does a 10kW solar system cost in Lake City, Lahore?", a: "Lake City villas typically run 15–20kW systems at Rs. 12,00,000–18,00,000 fully installed." },
      { q: "How long does installation take in Lake City?", a: "2–3 days for the larger villa systems common in Lake City." },
    ],
    related: ["solar-dha-lahore", "solar-bahria-town-lahore", "solar-valencia-town-lahore"],
    heroImage: I.heroPremium,
    whyImage: I.homeSolar,
    lescoImage: I.warranty,
    installImages: [I.heroPremium, I.heroRooftop, I.heroInstall],
  },
];

export const getAreaBySlug = (slug: string) => AREAS.find((a) => a.slug === slug);