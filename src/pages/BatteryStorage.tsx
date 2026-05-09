import { Link } from "react-router-dom";
import {
  BatteryCharging,
  CheckCircle2,
  Clock,
  Cpu,
  Factory,
  Flame,
  Gauge,
  Home as HomeIcon,
  Layers,
  ShieldCheck,
  Snowflake,
  Sun,
  Volume2,
  Zap,
  ZapOff,
} from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeader } from "@/components/site/SectionHeader";
import { LeadForm } from "@/components/site/LeadForm";
import { CTASection } from "@/components/site/CTASection";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { IMG } from "@/lib/images";
import batteryHero from "@/assets/battery-hero.jpg";
import battery5kwh from "@/assets/battery-residential-5kwh.jpg";
import battery10kwh from "@/assets/battery-residential-10kwh.jpg";
import battery20kwh from "@/assets/battery-residential-20kwh.jpg";
import batterySme from "@/assets/battery-commercial-sme.jpg";
import batteryIndustrial from "@/assets/battery-commercial-industrial.jpg";
import batteryUtility from "@/assets/battery-commercial-utility.jpg";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "LiFePO4 Chemistry — Safe by Design",
    desc: "Lithium Iron Phosphate cells are thermally stable and non-combustible. Unlike lead-acid or NMC batteries, they don't off-gas, leak acid, or catch fire — safe to install indoors next to your inverter.",
  },
  {
    icon: Clock,
    title: "6,000+ Cycles · 10-Year Warranty",
    desc: "A premium LiFePO4 battery delivers 6,000–8,000 full charge cycles at 80% depth-of-discharge — that's 15–20 years of daily load shedding cover. Lead-acid tubular dies in 18 months.",
  },
  {
    icon: Volume2,
    title: "Silent. No Fumes. No Generator.",
    desc: "Zero noise, zero emissions, zero maintenance. Your AC, fridge and lights stay on through 10-hour outages without a single rumble from the gali outside.",
  },
  {
    icon: Gauge,
    title: "Smart BMS & App Monitoring",
    desc: "Built-in Battery Management System balances every cell, prevents over-charge and over-discharge, and streams live state-of-charge to your phone — locally or anywhere in Pakistan.",
  },
];

// Battery brands available in Pakistan — duplicated for seamless marquee loop
const BRANDS = [
  { name: "Dyness", tag: "Powerbox · Tower" },
  { name: "Pylontech", tag: "US3000C · Force L2" },
  { name: "BYD", tag: "Battery-Box Premium" },
  { name: "Huawei LUNA", tag: "LUNA2000" },
  { name: "Sungrow", tag: "SBR / SBH Series" },
  { name: "Inverex", tag: "Aerox · Veyron" },
  { name: "Soluna", tag: "S12 EU / Pack" },
  { name: "Felicity", tag: "LPBA48 Series" },
  { name: "AlphaESS", tag: "SMILE Series" },
  { name: "Narada", tag: "48NPFC Rack" },
];

// Most-installed specific battery models in Pakistan (2025–26)
const PK_BATTERIES = [
  {
    brand: "Dyness",
    model: "Powerbox F-Series 5.12 kWh",
    capacity: "5.12 kWh",
    chem: "LiFePO4 wall-mount",
    cycles: "6,000+ cycles",
    note: "Pakistan's #1 selling residential battery — wall-mount, plug-and-play, works with most hybrid inverters.",
    fit: "Residential",
  },
  {
    brand: "Pylontech",
    model: "US3000C 3.55 kWh (Stackable)",
    capacity: "3.55 kWh / module",
    chem: "LiFePO4 rack",
    cycles: "6,000 cycles",
    note: "The bankable workhorse — stack up to 16 modules (56 kWh). Trusted by EPCs, 10-year warranty.",
    fit: "Residential / SME",
  },
  {
    brand: "BYD",
    model: "Battery-Box Premium HVS / HVM",
    capacity: "5.1 – 22.1 kWh",
    chem: "LiFePO4 high-voltage",
    cycles: "6,000 cycles",
    note: "German-engineered modular HV battery — pairs beautifully with Sungrow, SMA and Goodwe hybrid inverters.",
    fit: "Premium homes",
  },
  {
    brand: "Huawei LUNA",
    model: "LUNA2000-5/10/15-S0",
    capacity: "5 / 10 / 15 kWh",
    chem: "LiFePO4 modular",
    cycles: "6,000 cycles",
    note: "Pairs with Huawei SUN2000 hybrid inverters — 100% DoD, 10-year warranty, app-controlled.",
    fit: "Residential / SME",
  },
  {
    brand: "Sungrow",
    model: "SBR HV Battery 9.6 – 25.6 kWh",
    capacity: "9.6 – 25.6 kWh",
    chem: "LiFePO4 stackable",
    cycles: "6,000 cycles",
    note: "Industrial-grade modular pack — most popular choice for 10kW+ hybrid villas in DHA & Bahria Town.",
    fit: "Large homes",
  },
  {
    brand: "Inverex",
    model: "Aerox Lithium 5.12 kWh",
    capacity: "5.12 kWh",
    chem: "LiFePO4 wall-mount",
    cycles: "6,000 cycles",
    note: "Pakistan-supported brand with the widest local service network — affordable, parallel-stackable.",
    fit: "Residential",
  },
  {
    brand: "Soluna",
    model: "S12 EU Pack 5.12 / 10.24 kWh",
    capacity: "5.12 – 30.72 kWh",
    chem: "LiFePO4 wall / rack",
    cycles: "6,000 cycles",
    note: "European-design LiFePO4 with active balancing — strong fit for off-grid farmhouses and clinics.",
    fit: "Residential / Off-grid",
  },
  {
    brand: "Narada",
    model: "48NPFC100 Rack Battery",
    capacity: "5.12 kWh / module",
    chem: "LiFePO4 19″ rack",
    cycles: "6,000+ cycles",
    note: "Telecom-grade rack battery — favoured for commercial banks of 50–200 kWh in factories and data rooms.",
    fit: "Commercial / Industrial",
  },
];

// Residential capacity tiers
const RESIDENTIAL_TIERS = [
  {
    badge: "Essential Backup",
    name: "5 kWh",
    fit: "Fans, lights, fridge, 1 ton AC for 4–6 hrs",
    bullets: [
      "Single wall-mount LiFePO4 unit",
      "Powers essentials through 6+ hour outages",
      "Pairs with 3–5 kW hybrid inverter",
      "Ideal for 1–2 bedroom apartments",
    ],
    image: battery5kwh,
  },
  {
    badge: "Most Popular",
    name: "10 kWh",
    fit: "Whole house · 2 ACs · 8–10 hrs cover",
    bullets: [
      "Two stacked 5 kWh modules or single 10 kWh wall pack",
      "Runs full home through Lahore's longest summer outages",
      "Pairs with 5–8 kW hybrid inverter",
      "Sweet spot for 5–10 marla homes",
    ],
    image: battery10kwh,
    highlighted: true,
  },
  {
    badge: "Premium Villa",
    name: "15–20 kWh",
    fit: "3+ ACs · Full backup · True off-grid capable",
    bullets: [
      "Modular HV stack (BYD HVM / Sungrow SBH)",
      "Powers 1 kanal+ houses with multiple ACs",
      "Pairs with 10–15 kW hybrid inverter",
      "Optional generator-free off-grid mode",
    ],
    image: battery20kwh,
  },
];

// Commercial capacity tiers
const COMMERCIAL_TIERS = [
  {
    badge: "SME",
    name: "30 – 50 kWh",
    fit: "Showrooms, clinics, small offices",
    bullets: [
      "Pylontech / Dyness rack stacks",
      "Backs lighting, ACs, POS & servers through 8 hrs",
      "Reduces diesel-genset runtime by 90%+",
      "ROI improves with peak-shaving on TOU tariffs",
    ],
    image: batterySme,
  },
  {
    badge: "Industrial",
    name: "100 – 250 kWh",
    fit: "Factories, schools, cold storage, hospitals",
    bullets: [
      "Narada / BYD / Huawei rack systems",
      "Critical-load UPS replacement + peak shaving",
      "3-phase integration with industrial hybrid inverters",
      "SCADA monitoring, remote alarms",
    ],
    image: batteryIndustrial,
    highlighted: true,
  },
  {
    badge: "Utility",
    name: "500 kWh – 2 MWh",
    fit: "Mills, plants, large campuses, mini-grids",
    bullets: [
      "Containerised BESS (Battery Energy Storage System)",
      "Demand-charge reduction & black-start capability",
      "PPA / wheeling-friendly designs",
      "20-year O&M contract included",
    ],
    image: batteryUtility,
  },
];

const COMPARE = [
  {
    icon: ZapOff,
    bad: "Lead-Acid Tubular",
    points: [
      "Dies in 18–24 months",
      "Daily watering, acid fumes",
      "Only 50% usable depth",
      "Heavy, must sit in ventilated room",
    ],
  },
  {
    icon: BatteryCharging,
    bad: "Cheap LiFePO4 (No-Name)",
    points: [
      "Counterfeit cells, weak BMS",
      "Warranty unenforceable in Pakistan",
      "Capacity drops 30% in year 2",
      "No app, no monitoring",
    ],
  },
  {
    icon: ShieldCheck,
    good: "Tier-1 LiFePO4 (Big Tech Solar)",
    points: [
      "10-year warranty, 6,000+ cycles",
      "Grade-A CATL / EVE / BYD cells",
      "100% depth-of-discharge",
      "Local service, app monitoring, certified install",
    ],
  },
];

const FAQS = [
  {
    q: "How long does a lithium battery last in Pakistan's heat?",
    a: "A premium LiFePO4 battery rated at 6,000 cycles typically lasts 15–20 years even with daily Lahore load shedding. The built-in BMS protects cells from heat by throttling charge rates above 50 °C — far better than lead-acid which dies in under 2 years from heat alone.",
  },
  {
    q: "What size battery do I need for my home?",
    a: "Rough rule: 5 kWh covers fans/lights/fridge + 1 AC for 4–6 hours. 10 kWh covers a typical 5-marla home with 2 ACs through a full 8-hour outage. 15–20 kWh runs a 1-kanal villa with 3+ ACs. Send us your last LESCO bill and we'll size it precisely.",
  },
  {
    q: "Can I use a battery without solar panels?",
    a: "Yes — many Lahore clients install a battery with a hybrid inverter first (charging from WAPDA at off-peak rates) and add solar panels in phase 2. The battery still pays for itself by ending generator fuel costs and powering through outages.",
  },
  {
    q: "Is LiFePO4 really safer than lithium-ion phone batteries?",
    a: "Completely. LiFePO4 (Lithium Iron Phosphate) is thermally stable up to 270 °C — it does not enter thermal runaway like NMC batteries used in phones and EVs. Even punctured, a LiFePO4 cell smoulders rather than ignites. That's why we install them indoors with confidence.",
  },
  {
    q: "How much does a 10 kWh battery cost in Pakistan?",
    a: "Tier-1 10 kWh LiFePO4 batteries (Dyness, Pylontech, BYD) currently range from PKR 6.5–9 lakh installed, depending on brand and inverter compatibility. Cheap no-name units cost less but typically need replacement within 3 years — making them more expensive over the system's lifetime.",
  },
  {
    q: "Will it work with my existing solar inverter?",
    a: "If your inverter is a hybrid model (Sungrow, Solis, Growatt, Huawei, Goodwe, Inverex Aerox/Veyron), yes — we just need its battery-communication protocol to pair correctly. If you have an on-grid-only inverter, you'll need to upgrade to hybrid to add a battery.",
  },
  {
    q: "What warranty do I get?",
    a: "10-year manufacturer warranty on all Tier-1 LiFePO4 batteries we install (capacity guaranteed to ≥70% at year 10), plus a 5-year Big Tech Solar workmanship warranty on the installation, wiring and BMS commissioning. We service every battery we sell.",
  },
];

export default function BatteryStorage() {
  return (
    <SiteLayout
      title="Solar Battery Storage in Lahore | LiFePO4 Lithium Batteries | Big Tech Solar"
      description="Premium LiFePO4 lithium batteries for Lahore homes and businesses — Dyness, Pylontech, BYD, Huawei, Sungrow. End load shedding silently. 10-year warranty, 6,000+ cycles."
    >
      <PageHero
        eyebrow="Beat Load Shedding"
        title="Silent Backup. No Fumes. No Generator."
        subtitle="Premium LiFePO4 lithium battery systems for Lahore homes and industry — Tier-1 brands, 10-year warranty, indoor-safe."
        image={batteryHero}
      />

      {/* Brand carousel — Trusted Brands */}
      <section className="py-10 bg-white border-b border-border">
        <div className="container-bts">
          <p className="text-center label-caps text-solar-text-muted mb-6">
            Tier-1 battery brands we install across Pakistan
          </p>
        </div>
        <div
          className="relative overflow-hidden group"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          }}
        >
          <div className="flex gap-4 w-max animate-marquee group-hover:[animation-play-state:paused]">
            {[...BRANDS, ...BRANDS].map((b, i) => (
              <div
                key={`${b.name}-${i}`}
                className="shrink-0 min-w-[220px] rounded-xl border border-border bg-solar-gray px-6 py-5 flex flex-col items-center justify-center hover:border-solar-orange hover:shadow-card transition-all"
              >
                <span className="font-display text-2xl text-solar-navy tracking-tight">
                  {b.name}
                </span>
                <span className="mt-1 text-xs uppercase tracking-wider text-solar-text-muted font-semibold">
                  {b.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="section-pad bg-background">
        <div className="container-bts grid lg:grid-cols-2 gap-12 items-center">
          <div className="reveal">
            <p className="label-caps text-solar-orange mb-3">Why a Battery Now</p>
            <h2 className="font-display text-3xl md:text-5xl leading-tight text-balance">
              The day load shedding ends in your house.
            </h2>
            <p className="mt-5 text-lg text-solar-text-muted leading-relaxed">
              In Lahore, the grid still drops 4–10 hours on peak days. A diesel generator
              burns PKR 600/hour, fills your home with fumes, and wakes the kids. A
              modern LiFePO4 battery kicks in within 20 milliseconds — silent, clean,
              automatic — and refills from your solar panels every morning.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { k: "10 yr", v: "Warranty" },
                { k: "6,000+", v: "Cycles" },
                { k: "20 ms", v: "Switchover" },
              ].map((s) => (
                <div key={s.k} className="rounded-xl bg-solar-gray p-4 text-center">
                  <div className="font-display text-2xl md:text-3xl text-solar-orange">{s.k}</div>
                  <div className="text-xs md:text-sm text-solar-text-muted mt-1">{s.v}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="reveal rounded-2xl overflow-hidden shadow-elegant aspect-[4/3]">
            <img
              src={batteryHero}
              alt="Wall-mounted LiFePO4 lithium battery installed indoors next to a hybrid solar inverter in a Lahore home"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-pad bg-solar-gray">
        <div className="container-bts">
          <SectionHeader
            eyebrow="Why LiFePO4"
            title="The Chemistry That Belongs in Your Living Room"
            subtitle="Four reasons LiFePO4 has replaced lead-acid and NMC across every serious solar install in Pakistan."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {FEATURES.map((b) => (
              <div key={b.title} className="reveal rounded-2xl bg-white p-6 md:p-8 shadow-card hover:shadow-elegant transition-shadow">
                <div className="flex items-start gap-4">
                  <span className="h-12 w-12 shrink-0 rounded-xl bg-solar-orange/10 text-solar-orange flex items-center justify-center">
                    <b.icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl md:text-2xl">{b.title}</h3>
                    <p className="mt-2 text-solar-text-muted leading-relaxed">{b.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Residential capacities */}
      <section className="section-pad bg-background">
        <div className="container-bts">
          <SectionHeader
            eyebrow="For Your Home"
            title="Residential Battery Capacities"
            subtitle="From a 5 kWh essentials backup to a 20 kWh whole-villa pack — sized to your home and your AC load."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {RESIDENTIAL_TIERS.map((s) => (
              <div
                key={s.name}
                className={`reveal rounded-2xl overflow-hidden flex flex-col ${
                  s.highlighted
                    ? "bg-solar-navy text-white shadow-elegant ring-2 ring-solar-orange md:-translate-y-2"
                    : "bg-white shadow-card"
                }`}
              >
                <div className="relative aspect-[5/3] overflow-hidden">
                  <img src={s.image} alt={`${s.name} home battery system`} loading="lazy" className="h-full w-full object-cover" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-solar-orange text-white text-xs font-bold uppercase tracking-wider shadow-glow">
                    {s.badge}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-display text-2xl">{s.name}</h3>
                  <p className={`mt-1 text-sm font-semibold ${s.highlighted ? "text-solar-orange" : "text-solar-text-muted"}`}>
                    {s.fit}
                  </p>
                  <ul className="mt-5 space-y-2.5 flex-1">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-solar-orange" />
                        <span className={s.highlighted ? "text-white/90" : "text-solar-text"}>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commercial capacities */}
      <section className="section-pad bg-solar-gray">
        <div className="container-bts">
          <SectionHeader
            eyebrow="For Your Business"
            title="Commercial & Industrial Battery Capacities"
            subtitle="From 30 kWh SME backup banks to multi-MWh containerised BESS — engineered for Pakistani industrial loads."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {COMMERCIAL_TIERS.map((s) => (
              <div
                key={s.name}
                className={`reveal rounded-2xl overflow-hidden flex flex-col ${
                  s.highlighted
                    ? "bg-solar-navy text-white shadow-elegant ring-2 ring-solar-orange md:-translate-y-2"
                    : "bg-white shadow-card"
                }`}
              >
                <div className="relative aspect-[5/3] overflow-hidden">
                  <img src={s.image} alt={`${s.name} commercial battery system`} loading="lazy" className="h-full w-full object-cover" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-solar-orange text-white text-xs font-bold uppercase tracking-wider shadow-glow">
                    {s.badge}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-display text-2xl">{s.name}</h3>
                  <p className={`mt-1 text-sm font-semibold ${s.highlighted ? "text-solar-orange" : "text-solar-text-muted"}`}>
                    {s.fit}
                  </p>
                  <ul className="mt-5 space-y-2.5 flex-1">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-solar-orange" />
                        <span className={s.highlighted ? "text-white/90" : "text-solar-text"}>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-solar-text-muted">
            Need a custom BESS sizing? <Link to="/contact" className="text-solar-orange font-semibold hover:underline">Talk to a battery engineer</Link> — we'll model load profiles, peak shaving and ROI.
          </p>
        </div>
      </section>

      {/* Featured Pakistan Battery Models */}
      <section className="section-pad bg-background">
        <div className="container-bts">
          <SectionHeader
            eyebrow="Models We Install in Pakistan"
            title="The Battery Modules Powering Pakistani Homes & Industry"
            subtitle="The exact LiFePO4 packs from each Tier-1 brand — the ones our engineers spec, source and stand behind."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {PK_BATTERIES.map((m) => (
              <div
                key={m.model}
                className="reveal rounded-2xl bg-white p-6 md:p-7 shadow-card hover:shadow-elegant transition-shadow border border-border"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="label-caps text-solar-orange">{m.brand}</p>
                    <h3 className="mt-1 font-display text-xl md:text-2xl leading-tight">
                      {m.model}
                    </h3>
                  </div>
                  <span className="shrink-0 rounded-full bg-solar-navy text-white text-xs font-bold px-3 py-1.5">
                    {m.capacity}
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-lg bg-solar-gray px-3 py-2">
                    <div className="text-[10px] uppercase tracking-wider text-solar-text-muted font-bold">
                      Chemistry
                    </div>
                    <div className="font-semibold text-solar-text">{m.chem}</div>
                  </div>
                  <div className="rounded-lg bg-solar-gray px-3 py-2">
                    <div className="text-[10px] uppercase tracking-wider text-solar-text-muted font-bold">
                      Cycle Life
                    </div>
                    <div className="font-semibold text-solar-orange">{m.cycles}</div>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-2 text-xs">
                  <span className="px-2 py-1 rounded-md bg-solar-orange/10 text-solar-orange font-bold uppercase tracking-wider">
                    {m.fit}
                  </span>
                </div>
                <p className="mt-4 text-sm text-solar-text-muted leading-relaxed">
                  {m.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison: lead-acid vs cheap LiFePO4 vs Tier-1 */}
      <section className="section-pad bg-solar-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-50 animate-mesh-drift" />
        <div className="container-bts relative">
          <SectionHeader
            onDark
            eyebrow="Why Brand Matters"
            title="Three Batteries. Three Very Different Outcomes."
            subtitle="The market is flooded with lead-acid and counterfeit lithium. Here's what you actually get."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {COMPARE.map((c) => {
              const isGood = !!c.good;
              return (
                <div
                  key={c.bad ?? c.good}
                  className={`reveal rounded-2xl p-6 ${
                    isGood
                      ? "bg-solar-orange text-white shadow-glow ring-2 ring-white/20"
                      : "glass-orange"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`h-11 w-11 shrink-0 rounded-xl flex items-center justify-center ${
                      isGood ? "bg-white/20 text-white" : "bg-white/10 text-solar-orange"
                    }`}>
                      <c.icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-xl leading-tight">
                      {c.bad ?? c.good}
                    </h3>
                  </div>
                  <ul className="space-y-2 text-sm">
                    {c.points.map((p) => (
                      <li key={p} className="flex items-start gap-2">
                        <CheckCircle2 className={`h-4 w-4 shrink-0 mt-0.5 ${isGood ? "text-white" : "text-solar-orange"}`} />
                        <span className={isGood ? "text-white" : "text-white/85"}>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="py-12 bg-background border-y border-border">
        <div className="container-bts grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {[
            { icon: ShieldCheck, label: "Tier-1 LiFePO4 Only" },
            { icon: Cpu, label: "Smart BMS + App" },
            { icon: Snowflake, label: "Indoor-Safe Install" },
            { icon: Zap, label: "20 ms UPS Switchover" },
          ].map((t) => (
            <div key={t.label} className="reveal flex items-center justify-center gap-3 text-solar-text">
              <t.icon className="h-6 w-6 text-solar-orange" />
              <span className="font-semibold">{t.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Lead form + FAQ */}
      <section className="section-pad bg-solar-gray">
        <div className="container-bts grid lg:grid-cols-2 gap-12 items-start">
          <div className="reveal">
            <p className="label-caps text-solar-orange mb-3">Get Your Free Quote</p>
            <h2 className="font-display text-3xl md:text-4xl leading-tight text-balance">
              Tell us your bill and outage hours — we'll size your battery in PKR.
            </h2>
            <p className="mt-4 text-solar-text-muted text-lg">
              Our Lahore team responds within 2 hours, 7 days a week. No call centers, no spam.
            </p>
            <div className="mt-6">
              <LeadForm
                variant="full"
                ctaLabel="Get My Free Battery Quote"
                title="Free Battery Storage Quote"
                description="Quick form. Real engineer reviews it. Reply within 2 hours."
              />
            </div>
          </div>
          <div className="reveal">
            <p className="label-caps text-solar-orange mb-3">FAQ</p>
            <h2 className="font-display text-3xl md:text-4xl leading-tight text-balance">
              Common Questions About Solar Batteries
            </h2>
            <Accordion type="single" collapsible className="mt-6 bg-white rounded-2xl shadow-card border border-border px-2">
              {FAQS.map((f, i) => (
                <AccordionItem key={f.q} value={`item-${i}`} className="px-4">
                  <AccordionTrigger className="text-left font-semibold text-solar-text hover:text-solar-orange">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-solar-text-muted leading-relaxed">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <CTASection
        title="End Load Shedding in Your Home or Factory This Month"
        subtitle="Tier-1 LiFePO4 batteries, expertly installed across Lahore. 10-year warranty, silent backup, app monitoring."
        variant="orange"
      />
    </SiteLayout>
  );
}