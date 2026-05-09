import { Link } from "react-router-dom";
import {
  Award,
  CheckCircle2,
  Droplets,
  Flame,
  Layers,
  Leaf,
  Microscope,
  ShieldCheck,
  Sun,
  Thermometer,
  Wind,
  Zap,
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

const FEATURES = [
  {
    icon: Award,
    title: "Tier-1 Bloomberg-Ranked",
    desc: "We only install panels from manufacturers on Bloomberg's Tier-1 list — Jinko, Longi, JA Solar, Canadian Solar. Bankable, financially stable, and proven over millions of installations.",
  },
  {
    icon: Layers,
    title: "Mono PERC & Bifacial Cells",
    desc: "Premium monocrystalline PERC technology generates 84%+ 25-year output. Bifacial models capture reflected light from the back side for an extra 5–15% yield.",
  },
  {
    icon: Thermometer,
    title: "Engineered for 50°C+ Heat",
    desc: "Lahore's summer pushes panel surfaces past 70°C. Our panels carry low temperature coefficients (-0.34%/°C) to keep producing when cheap panels collapse.",
  },
  {
    icon: ShieldCheck,
    title: "25-Year Performance Warranty",
    desc: "Linear power warranty: ≥84.8% rated output guaranteed at year 25. 12-year product warranty on materials and workmanship — backed by manufacturer, honored locally.",
  },
];

const SPECS = [
  {
    badge: "Standard",
    name: "545W Mono PERC",
    fit: "Residential rooftops",
    bullets: [
      "144 half-cut Mono PERC cells",
      "84.8% output at year 25",
      "Anti-reflective tempered glass",
      "PID-resistant, salt-mist & ammonia certified",
    ],
    image: IMG.panelsClose,
  },
  {
    badge: "Most Popular",
    name: "580W Bifacial",
    fit: "Homes & commercial rooftops",
    bullets: [
      "N-type TOPCon bifacial cells",
      "87.4% output at year 25",
      "Up to +15% rear-side gain",
      "30-year linear performance warranty",
    ],
    image: IMG.panelsBlue,
    highlighted: true,
  },
  {
    badge: "Industrial",
    name: "620W+ HJT Bifacial",
    fit: "Large C&I & ground-mount",
    bullets: [
      "Heterojunction (HJT) cell technology",
      "88% output at year 25, lowest LCOE",
      "Excellent low-light performance",
      "Best-in-class temp coefficient -0.24%/°C",
    ],
    image: IMG.panelsRoof,
  },
];

const RESILIENCE = [
  { icon: Sun, title: "UV Stable", desc: "EVA encapsulant rated for 25+ years of Pakistani UV without yellowing or delamination." },
  { icon: Droplets, title: "Monsoon Sealed", desc: "IP68 junction boxes and double-sealed frames laugh at Lahore's monsoon downpours." },
  { icon: Wind, title: "2400 Pa Wind Load", desc: "Certified to withstand 130+ km/h winds — far above any storm Lahore has on record." },
  { icon: Flame, title: "Class A Fire Rated", desc: "Fully fire-tested per IEC 61730 — non-combustible glass front, Class A roof rating." },
];

// Brands we install in Pakistan — duplicated for seamless marquee loop
const BRANDS = [
  { name: "LONGi", tag: "Hi-MO Series" },
  { name: "JinkoSolar", tag: "Tiger Neo" },
  { name: "JA Solar", tag: "DeepBlue 4.0" },
  { name: "Canadian Solar", tag: "TOPHiKu N-type" },
  { name: "AIKO", tag: "Neostar ABC" },
  { name: "Trina Solar", tag: "Vertex N" },
  { name: "Risen Energy", tag: "Hyper-ion" },
  { name: "Astronergy", tag: "ASTRO N" },
];

// Most-installed specific models in Pakistan (2025–26)
const PK_MODELS = [
  {
    brand: "LONGi",
    model: "Hi-MO X6 Explorer",
    watt: "580 W",
    cell: "Mono PERC HPBC",
    efficiency: "22.3%",
    note: "Pakistan's #1 selling residential panel — proven, bankable, widest service network.",
  },
  {
    brand: "JinkoSolar",
    model: "Tiger Neo N-type 78HL4-(V)",
    watt: "620 W",
    cell: "N-type TOPCon Bifacial",
    efficiency: "22.7%",
    note: "The bestseller in commercial rooftops — high yield, low LID, 30-year linear warranty.",
  },
  {
    brand: "JA Solar",
    model: "DeepBlue 4.0 Pro JAM72D40",
    watt: "595 W",
    cell: "N-type Bifacial Double Glass",
    efficiency: "23.0%",
    note: "Trusted by Pakistani EPCs for utility-scale projects — excellent low-light performance.",
  },
  {
    brand: "Canadian Solar",
    model: "TOPHiKu6 CS6.1-66TB",
    watt: "615 W",
    cell: "N-type TOPCon",
    efficiency: "22.8%",
    note: "Tier-1 N-type module favoured for industrial sheds and ground-mount in Punjab.",
  },
  {
    brand: "AIKO",
    model: "Neostar 2P 72-Cell ABC",
    watt: "625 W",
    cell: "All-Back-Contact (ABC)",
    efficiency: "24.2%",
    note: "Highest-efficiency module sold in Pakistan today — pure-black aesthetics, premium homes.",
  },
  {
    brand: "Risen Energy",
    model: "Hyper-ion RSM132-8-700BHDG",
    watt: "595 W",
    cell: "Heterojunction (HJT) Bifacial",
    efficiency: "22.9%",
    note: "HJT technology with the lowest temperature coefficient — ideal for hot Sindh/Punjab summers.",
  },
  {
    brand: "Trina Solar",
    model: "Vertex N TSM-NEG21C.20",
    watt: "605 W",
    cell: "N-type i-TOPCon",
    efficiency: "23.2%",
    note: "Premium bifacial gaining fast traction in Pakistan's commercial rooftop segment.",
  },
  {
    brand: "Astronergy",
    model: "ASTRO N7 CHSM72N(BG)-590",
    watt: "590 W",
    cell: "N-type TOPCon Bifacial",
    efficiency: "22.85%",
    note: "Tier-1 module from Chint Group — reliable, well-priced workhorse for SME installations.",
  },
];

const FAQS = [
  {
    q: "Why does panel brand matter so much?",
    a: "Two panels rated '550W' can perform very differently after 5 years in Lahore's heat. Cheap, non-Tier-1 panels often degrade 1.5–2% per year, lose their warranty when the maker exits the market, and crack under thermal stress. Tier-1 brands degrade ≤0.45% per year and the manufacturer is still around in 25 years to honor the warranty.",
  },
  {
    q: "What's the difference between Mono PERC and Bifacial?",
    a: "Mono PERC is the proven workhorse — premium efficiency at the best price per watt. Bifacial panels add a transparent back sheet that captures reflected sunlight from the roof or ground, generating 5–15% more energy from the same footprint. We recommend bifacial for white roofs, ground mounts, and any client maximizing yield per square foot.",
  },
  {
    q: "Will the panels lose efficiency over time?",
    a: "All solar panels degrade slightly. Tier-1 panels are warrantied to retain ≥84.8% of rated output at year 25, with typical real-world degradation of 0.3–0.45% per year. After 25 years they're still producing meaningfully — many systems run for 30–35 years.",
  },
  {
    q: "How are panels installed safely on my roof?",
    a: "We use galvanized steel or aluminum mounting structures engineered for your specific roof type — RCC, tin shed, or tile. All penetrations are weather-sealed with EPDM gaskets. The mounting is wind-load tested to 2400 Pa and never voids your roof warranty.",
  },
  {
    q: "Do panels need cleaning in Lahore?",
    a: "Yes — Lahore's dust and smog reduce output by 10–20% if panels go uncleaned for months. We include a free first-year cleaning, and offer affordable quarterly cleaning contracts thereafter. Self-cleaning is also possible with a soft brush and water.",
  },
  {
    q: "What happens if a panel fails?",
    a: "Tier-1 panels rarely fail outright — the failure rate is under 0.1% per year. If one does, our 5-year workmanship warranty plus the manufacturer's 12-year product warranty covers free replacement, including labor for the first 5 years.",
  },
];

export default function SolarPanels() {
  return (
    <SiteLayout
      title="Better Solar Panels for Lahore | Tier-1 Mono & Bifacial | Big Tech Solar"
      description="Premium Tier-1 Mono PERC and bifacial solar panels engineered for Lahore's heat, dust and monsoon. Jinko, Longi, JA Solar — backed by 25-year performance warranty."
    >
      <PageHero
        eyebrow="Premium Hardware"
        title="The Panels That Actually Last 25 Years in Lahore"
        subtitle="Tier-1 Mono PERC and bifacial modules from Bloomberg-ranked manufacturers — engineered for 50°C heat, monsoon, and Lahore's dust."
        image={IMG.heroPanelsClose}
      />

      {/* Brand carousel — Trusted Brands */}
      <section className="py-10 bg-white border-b border-border">
        <div className="container-bts">
          <p className="text-center label-caps text-solar-text-muted mb-6">
            Tier-1 brands we install across Pakistan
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
            <p className="label-caps text-solar-orange mb-3">Why Panel Quality Matters</p>
            <h2 className="font-display text-3xl md:text-5xl leading-tight text-balance">
              The cheapest panel becomes the most expensive in 5 years.
            </h2>
            <p className="mt-5 text-lg text-solar-text-muted leading-relaxed">
              The Lahore market is flooded with no-name modules that look identical on day
              one — and lose 30% output by year five. We refuse to install them. Every
              Big Tech Solar project uses only Bloomberg Tier-1 panels, with paperwork
              and serial numbers you can verify directly with the manufacturer.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { k: "22%+", v: "Module efficiency" },
                { k: "0.4%/yr", v: "Max degradation" },
                { k: "25 yr", v: "Performance warranty" },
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
              src={IMG.panelsClose}
              alt="Close-up of premium Tier-1 Mono PERC solar panel cells"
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
            eyebrow="What Makes Them Better"
            title="Engineered, Not Assembled"
            subtitle="Four reasons why our panels keep producing when others fade."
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

      {/* Spec tiers */}
      <section className="section-pad bg-background">
        <div className="container-bts">
          <SectionHeader
            eyebrow="Our Panel Lineup"
            title="Three Modules. Every Use Case."
            subtitle="From standard residential to utility-scale bifacial — picked for your roof and budget."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {SPECS.map((s) => (
              <div
                key={s.name}
                className={`reveal rounded-2xl overflow-hidden flex flex-col ${
                  s.highlighted
                    ? "bg-solar-navy text-white shadow-elegant ring-2 ring-solar-orange md:-translate-y-2"
                    : "bg-white shadow-card"
                }`}
              >
                <div className="relative aspect-[5/3] overflow-hidden">
                  <img src={s.image} alt={`${s.name} solar panel`} loading="lazy" className="h-full w-full object-cover" />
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
            Need help choosing? <Link to="/contact" className="text-solar-orange font-semibold hover:underline">Talk to an engineer</Link> — we'll match the panel to your roof and bill.
          </p>
        </div>
      </section>

      {/* Featured Pakistan Models */}
      <section className="section-pad bg-solar-gray">
        <div className="container-bts">
          <SectionHeader
            eyebrow="Models We Install in Pakistan"
            title="The Modules Powering Pakistani Roofs in 2025"
            subtitle="The exact viral models from each Tier-1 brand — the ones our engineers spec, source and stand behind."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-2">
            {PK_MODELS.map((m) => (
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
                    {m.watt}
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-lg bg-solar-gray px-3 py-2">
                    <div className="text-[10px] uppercase tracking-wider text-solar-text-muted font-bold">
                      Cell Type
                    </div>
                    <div className="font-semibold text-solar-text">{m.cell}</div>
                  </div>
                  <div className="rounded-lg bg-solar-gray px-3 py-2">
                    <div className="text-[10px] uppercase tracking-wider text-solar-text-muted font-bold">
                      Efficiency
                    </div>
                    <div className="font-semibold text-solar-orange">{m.efficiency}</div>
                  </div>
                </div>
                <p className="mt-4 text-sm text-solar-text-muted leading-relaxed">
                  {m.note}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-center text-sm text-solar-text-muted">
            Prices and stock change weekly — <Link to="/contact" className="text-solar-orange font-semibold hover:underline">request a live quote</Link> for the exact model that fits your project.
          </p>
        </div>
      </section>

      {/* Resilience */}
      <section className="section-pad bg-solar-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-50 animate-mesh-drift" />
        <div className="container-bts relative">
          <SectionHeader
            onDark
            eyebrow="Built for Lahore's Climate"
            title="Heat. Dust. Monsoon. Handled."
            subtitle="Every panel we install has been certified against the conditions that quietly kill cheap modules."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {RESILIENCE.map((p) => (
              <div key={p.title} className="reveal glass-orange rounded-2xl p-6">
                <span className="h-10 w-10 rounded-lg bg-solar-orange/20 text-solar-orange flex items-center justify-center mb-4">
                  <p.icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-xl">{p.title}</h3>
                <p className="mt-2 text-sm text-white/80 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="py-12 bg-background border-y border-border">
        <div className="container-bts grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {[
            { icon: Award, label: "Bloomberg Tier-1 Brands" },
            { icon: Microscope, label: "Verified Serial Numbers" },
            { icon: Leaf, label: "Recyclable Materials" },
            { icon: Zap, label: "IEC 61215 / 61730 Certified" },
          ].map((t) => (
            <div key={t.label} className="reveal flex items-center justify-center gap-3 text-solar-text">
              <t.icon className="h-6 w-6 text-solar-orange" />
              <span className="font-semibold">{t.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Lead + FAQ */}
      <section className="section-pad bg-solar-gray">
        <div className="container-bts grid lg:grid-cols-2 gap-12 items-start">
          <div className="reveal">
            <p className="label-caps text-solar-orange mb-3">Get a Panel-Level Quote</p>
            <h2 className="font-display text-3xl md:text-4xl leading-tight text-balance">
              We'll pick the right panel for your roof, climate and budget.
            </h2>
            <p className="mt-4 text-solar-text-muted text-lg">
              Tell us your bill and roof size — we'll model exact module count, brand
              options, and 25-year output in writing.
            </p>
            <div className="mt-6">
              <LeadForm
                variant="full"
                ctaLabel="Get My Panel Recommendation"
                title="Free Panel & System Quote"
                description="Reviewed by an engineer, not a call center. Reply within 2 hours."
              />
            </div>
          </div>
          <div className="reveal">
            <p className="label-caps text-solar-orange mb-3">FAQ</p>
            <h2 className="font-display text-3xl md:text-4xl leading-tight text-balance">
              Smart Questions About Solar Panels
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
        title="Spec the Right Panel for Your Roof — Free"
        subtitle="One conversation tells you exactly which Tier-1 modules fit your home or business, and how much they'll save."
        variant="orange"
      />
    </SiteLayout>
  );
}