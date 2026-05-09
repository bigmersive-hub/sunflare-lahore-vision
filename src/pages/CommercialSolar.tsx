import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Factory,
  FileText,
  Gauge,
  Handshake,
  LineChart,
  ShieldCheck,
  Sun,
  TrendingDown,
  Warehouse,
  Wrench,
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
import { Button } from "@/components/ui/button";
import { IMG } from "@/lib/images";

const BENEFITS = [
  {
    icon: TrendingDown,
    title: "Cut Operating Costs by 60–80%",
    desc: "Electricity is the #1 line item for most Lahore factories and offices. A right-sized solar array slashes it almost overnight — and the savings compound every year as tariffs rise.",
  },
  {
    icon: Gauge,
    title: "Hedge Against Tariff Hikes",
    desc: "K-Electric and LESCO industrial tariffs have doubled in 4 years. Lock your cost per unit at PKR 8–12 for the next 25 years instead of riding the curve up.",
  },
  {
    icon: LineChart,
    title: "Payback in 2.5–4 Years",
    desc: "Industrial systems pay back faster than residential — bigger loads, better economics. After payback, every kWh is pure margin straight to your bottom line.",
  },
  {
    icon: ShieldCheck,
    title: "Production Continuity",
    desc: "Hybrid systems with industrial battery banks keep critical lines, cold storage, and servers running through outages — no diesel, no downtime.",
  },
];

const TIERS = [
  {
    badge: "SME",
    name: "25–50 kW",
    fit: "Showrooms, clinics, small offices",
    bullets: [
      "Tier-1 540W bifacial panels",
      "On-grid or hybrid configuration",
      "LESCO/IESCO net metering",
      "Bills cut from 4–6 lakh to under 1 lakh",
    ],
    image: IMG.cardCommercial,
  },
  {
    badge: "Most Popular",
    name: "100–250 kW",
    fit: "Factories, warehouses, schools",
    bullets: [
      "3-phase industrial inverters (Sungrow / Huawei)",
      "Optional 100kWh+ lithium storage",
      "SCADA-grade remote monitoring",
      "Typical ROI 3 years, 25-year output",
    ],
    image: IMG.heroOffice,
    highlighted: true,
  },
  {
    badge: "Industrial",
    name: "500 kW – 5 MW",
    fit: "Mills, plants, large campuses",
    bullets: [
      "Ground-mount or rooftop EPC delivery",
      "Custom HV/LV integration & switchgear",
      "Wheeling & banking applications handled",
      "Dedicated O&M contract included",
    ],
    image: IMG.heroRooftop,
  },
];

const INDUSTRIES = [
  { icon: Factory, label: "Textile & Garment Mills" },
  { icon: Warehouse, label: "Logistics & Cold Storage" },
  { icon: Building2, label: "Office Buildings" },
  { icon: Wrench, label: "Manufacturing & Steel" },
  { icon: Sun, label: "Agri & Food Processing" },
  { icon: Zap, label: "Hospitals & Clinics" },
];

const PROCESS = [
  { step: "01", icon: ClipboardCheck, title: "Energy Audit", desc: "We analyze 12 months of bills, load profile, and roof/ground capacity to model exact savings." },
  { step: "02", icon: FileText, title: "Engineered Proposal", desc: "Full single-line diagram, financial model, IRR, and PKR-denominated capex breakdown." },
  { step: "03", icon: Wrench, title: "EPC Delivery", desc: "AEDB-certified engineers deliver turnkey: civil, mounting, DC/AC, switchgear, commissioning." },
  { step: "04", icon: Handshake, title: "O&M Partnership", desc: "Quarterly cleaning, monitoring, performance guarantees and rapid-response service." },
];

const FAQS = [
  {
    q: "What size system does my business need?",
    a: "We size based on your last 12 months of WAPDA/K-Electric bills, your peak load, and available roof or ground area. A typical Lahore textile unit installs 250–500 kW; an SME office runs well on 50–100 kW. We model 3 scenarios in our proposal so you can pick the IRR that fits.",
  },
  {
    q: "What is the typical payback period?",
    a: "Industrial systems usually pay back in 2.5 to 4 years, depending on tariff slab and consumption pattern. After that you produce free electricity for another 21+ years — most clients see total lifetime returns of 5–8x the initial investment.",
  },
  {
    q: "Can we finance the system instead of paying upfront?",
    a: "Yes. We work with leading Pakistani banks and Islamic financing partners on State Bank's renewable energy refinance scheme — terms up to 10 years at concessional KIBOR rates. We also offer lease and PPA structures for qualifying projects.",
  },
  {
    q: "How do you handle net metering for commercial loads?",
    a: "We file and follow up every step of the LESCO/IESCO/MEPCO net metering application — load test, AEDB licensing, agreement signing — so your meter exports surplus back to the grid from day one.",
  },
  {
    q: "Do you offer ongoing operations & maintenance?",
    a: "Absolutely. Every commercial install includes 2 years of O&M (cleaning, monitoring, fault response). We offer extended O&M contracts with performance guarantees up to 25 years.",
  },
  {
    q: "Will solar disrupt our operations during installation?",
    a: "No. We schedule HV/LV cutover during planned shutdowns or off-hours. Most installs are commissioned with under 4 hours of total production downtime — often zero.",
  },
];

export default function CommercialSolar() {
  return (
    <SiteLayout
      title="Commercial & Industrial Solar in Lahore | Big Tech Solar"
      description="Turnkey commercial and industrial solar EPC for Lahore factories, mills, warehouses and offices. 25kW to 5MW systems with 2.5–4 year payback. Free energy audit and proposal."
    >
      <PageHero
        eyebrow="For Factories, Offices & Industry"
        title="Industrial-Grade Solar That Powers Profit"
        subtitle="Turnkey commercial solar EPC engineered for Lahore's industry — from a 50kW office to a 5MW mill. Audit, design, install and maintain — all under one roof."
        image={IMG.heroOffice}
      />

      {/* Intro + stats */}
      <section className="section-pad bg-background">
        <div className="container-bts grid lg:grid-cols-2 gap-12 items-center">
          <div className="reveal">
            <p className="label-caps text-solar-orange mb-3">Why C&I Solar Now</p>
            <h2 className="font-display text-3xl md:text-5xl leading-tight text-balance">
              Your biggest fixed cost just became your biggest opportunity.
            </h2>
            <p className="mt-5 text-lg text-solar-text-muted leading-relaxed">
              Industrial tariffs in Pakistan have nearly doubled since 2021. Every quarter
              you delay, you're handing margin to the grid. A bankable solar EPC turns
              that line item into an asset on your balance sheet.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { k: "70%", v: "Avg. cost reduction" },
                { k: "3 yr", v: "Typical payback" },
                { k: "25 yr", v: "System lifetime" },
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
              src={IMG.heroRooftop}
              alt="Commercial rooftop solar installation on a Lahore industrial facility"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-pad bg-solar-gray">
        <div className="container-bts">
          <SectionHeader
            eyebrow="The Business Case"
            title="What Commercial Solar Delivers"
            subtitle="More than energy — a hedge, an asset, and a competitive edge."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {BENEFITS.map((b) => (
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

      {/* System tiers */}
      <section className="section-pad bg-background">
        <div className="container-bts">
          <SectionHeader
            eyebrow="System Tiers"
            title="From 25 kW SMEs to 5 MW Industrial Plants"
            subtitle="Every project is engineered to your load profile — these are the three brackets we deliver most."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TIERS.map((s) => (
              <div
                key={s.name}
                className={`reveal rounded-2xl overflow-hidden flex flex-col ${
                  s.highlighted
                    ? "bg-solar-navy text-white shadow-elegant ring-2 ring-solar-orange md:-translate-y-2"
                    : "bg-white shadow-card"
                }`}
              >
                <div className="relative aspect-[5/3] overflow-hidden">
                  <img src={s.image} alt={`${s.name} commercial solar system`} loading="lazy" className="h-full w-full object-cover" />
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
            Have a unique site or higher load? <Link to="/contact" className="text-solar-orange font-semibold hover:underline">Request a custom EPC proposal</Link> — we deliver up to utility-scale.
          </p>
        </div>
      </section>

      {/* Industries served */}
      <section className="section-pad bg-solar-gray">
        <div className="container-bts">
          <SectionHeader
            eyebrow="Industries We Serve"
            title="Built for Pakistan's Toughest Loads"
            subtitle="From textile mills to cold storage to corporate campuses — we've engineered solar that performs in real Pakistani operating conditions."
          />
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4">
            {INDUSTRIES.map((i) => (
              <div key={i.label} className="reveal rounded-2xl bg-white p-6 shadow-card flex items-center gap-4 hover:shadow-elegant transition-shadow">
                <span className="h-12 w-12 shrink-0 rounded-xl bg-solar-orange/10 text-solar-orange flex items-center justify-center">
                  <i.icon className="h-6 w-6" />
                </span>
                <span className="font-semibold text-solar-text">{i.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-pad bg-solar-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-50 animate-mesh-drift" />
        <div className="container-bts relative">
          <SectionHeader
            onDark
            eyebrow="Our EPC Process"
            title="Audit. Engineer. Install. Maintain."
            subtitle="A bankable, four-stage delivery model refined across MWs of installed capacity."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {PROCESS.map((p) => (
              <div key={p.step} className="reveal glass-orange rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-display text-3xl text-solar-orange">{p.step}</span>
                  <span className="h-10 w-10 rounded-lg bg-solar-orange/20 text-solar-orange flex items-center justify-center">
                    <p.icon className="h-5 w-5" />
                  </span>
                </div>
                <h3 className="font-display text-xl">{p.title}</h3>
                <p className="mt-2 text-sm text-white/80 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-3 reveal">
            <Button asChild className="h-12 px-7 rounded-full font-semibold bg-solar-orange hover:bg-solar-orange/90 text-white shadow-glow">
              <Link to="/contact">Request an Energy Audit <ArrowRight className="h-4 w-4 ml-2" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="py-12 bg-background border-y border-border">
        <div className="container-bts grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {[
            { icon: ShieldCheck, label: "AEDB-Certified EPC" },
            { icon: Sun, label: "Tier-1 Bifacial Panels" },
            { icon: Handshake, label: "Bankable Financing Partners" },
            { icon: Wrench, label: "25-Year O&M Available" },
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
            <p className="label-caps text-solar-orange mb-3">Free Energy Audit</p>
            <h2 className="font-display text-3xl md:text-4xl leading-tight text-balance">
              Send your last bill — we'll model your savings and IRR in 48 hours.
            </h2>
            <p className="mt-4 text-solar-text-muted text-lg">
              No commitment. Just a clear, engineered proposal with PKR capex, payback,
              and lifetime returns. Reviewed by a senior engineer, not a call center.
            </p>
            <div className="mt-6">
              <LeadForm
                variant="full"
                ctaLabel="Request My Energy Audit"
                title="Commercial / Industrial Audit Request"
                description="Tell us about your facility. A senior engineer responds within 1 business day."
              />
            </div>
          </div>
          <div className="reveal">
            <p className="label-caps text-solar-orange mb-3">FAQ</p>
            <h2 className="font-display text-3xl md:text-4xl leading-tight text-balance">
              Common Questions from Business Owners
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
        title="Turn Your Roof Into Your Most Profitable Asset"
        subtitle="From 25kW to 5MW — engineered, financed, installed and maintained by Lahore's most trusted solar EPC."
        variant="orange"
      />
    </SiteLayout>
  );
}