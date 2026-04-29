import { Link } from "react-router-dom";
import {
  ArrowRight,
  BatteryCharging,
  CheckCircle2,
  CircleDollarSign,
  Clock,
  FileCheck2,
  Home as HomeIcon,
  Leaf,
  ShieldCheck,
  Sun,
  TrendingDown,
  Wrench,
  Zap,
} from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeader } from "@/components/site/SectionHeader";
import { LeadForm } from "@/components/site/LeadForm";
import { CTASection } from "@/components/site/CTASection";
import { Testimonials } from "@/components/site/Testimonials";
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
    title: "Slash WAPDA Bills by up to 90%",
    desc: "Most Lahore homes cut their monthly LESCO bill from PKR 40,000+ down to under PKR 4,000 within the first billing cycle.",
  },
  {
    icon: BatteryCharging,
    title: "End Load Shedding for Good",
    desc: "Pair panels with lithium storage and your AC, fans, fridge and lights keep running silently — no generator, no fumes.",
  },
  {
    icon: CircleDollarSign,
    title: "Pays Itself Back in 3–4 Years",
    desc: "After payback your system generates free electricity for another 20+ years. Total lifetime savings often cross PKR 1 crore.",
  },
  {
    icon: Leaf,
    title: "A Cleaner Lahore",
    desc: "An average 10kW home system offsets ~12 tons of CO₂ per year — the equivalent of planting 200 trees annually.",
  },
];

const SYSTEMS = [
  {
    badge: "Most Popular",
    name: "5 kW Hybrid",
    fit: "1–2 ACs · Bills 15k–30k",
    bullets: [
      "10–12 Tier-1 Mono PERC panels",
      "5kW hybrid inverter (Solis / Growatt)",
      "Optional 5kWh lithium battery",
      "LESCO net metering included",
    ],
    image: IMG.cardResidential,
  },
  {
    badge: "Best Value",
    name: "10 kW Hybrid",
    fit: "3–4 ACs · Bills 30k–60k",
    bullets: [
      "20–22 Tier-1 Mono PERC panels",
      "10kW hybrid inverter",
      "10kWh lithium battery (LiFePO4)",
      "Smart monitoring app",
    ],
    image: IMG.panelsRoof,
    highlighted: true,
  },
  {
    badge: "Premium",
    name: "15 kW+ Hybrid",
    fit: "5+ ACs · Bills 60k+",
    bullets: [
      "30+ premium Tier-1 panels",
      "15kW+ hybrid inverter",
      "15kWh+ lithium battery bank",
      "Whole-home backup, zero outages",
    ],
    image: IMG.homeLit,
  },
];

const PROCESS = [
  { step: "01", icon: HomeIcon, title: "Free Site Survey", desc: "Our Lahore team visits your home, inspects the roof, measures shade and load." },
  { step: "02", icon: FileCheck2, title: "Custom Design & Quote", desc: "You receive a tailored system design with PKR savings projection — no obligation." },
  { step: "03", icon: Wrench, title: "Professional Installation", desc: "AEDB-certified engineers install in 2–4 days with zero damage to your roof." },
  { step: "04", icon: Zap, title: "Net Metering & Go-Live", desc: "We handle every LESCO form so your meter spins backwards from day one." },
];

const FAQS = [
  {
    q: "How much does a residential solar system cost in Lahore?",
    a: "A typical 5kW on-grid system starts around PKR 7–9 lakh, and a 10kW hybrid system with lithium battery ranges from PKR 18–25 lakh — depending on panels, inverter brand and battery size. We quote everything in writing, in PKR, with zero hidden charges.",
  },
  {
    q: "How long does installation take?",
    a: "Most homes are up and running in 2–4 days. LESCO net metering approval typically takes another 30–45 days, but your system runs and saves you money the entire time.",
  },
  {
    q: "What happens during load shedding?",
    a: "If you have a hybrid system with battery storage, your home keeps running silently — fans, lights, fridge and even ACs depending on battery size. Without battery (on-grid only), the system shuts off during outages for safety.",
  },
  {
    q: "Do solar panels work in Lahore's summer heat?",
    a: "Yes — and they're built for it. We only install Tier-1 Mono PERC panels rated for 85°C operation, and our designs account for Lahore's dust, heat and monsoon. Annual cleaning is included for the first year.",
  },
  {
    q: "What warranty do I get?",
    a: "25 years on panels (performance), 10 years on inverters and batteries, and a 5-year Big Tech Solar workmanship warranty on the full installation. We service everything we install.",
  },
  {
    q: "Can I add a battery later?",
    a: "Absolutely. All our hybrid inverters are battery-ready — you can start with on-grid only and add LiFePO4 storage anytime. Many customers do this in year 2 once they see their savings.",
  },
];

export default function ResidentialSolar() {
  return (
    <SiteLayout
      title="Residential Solar Installation in Lahore"
      description="Premium residential solar systems for Lahore homes. Cut your WAPDA bill by up to 90%, end load shedding, and pay back your investment in 3–4 years. Free survey and quote."
    >
      <PageHero
        eyebrow="For Lahore Homes"
        title="Residential Solar That Pays for Itself"
        subtitle="Custom rooftop solar and lithium storage designed for Lahore's climate, your roof, and your monthly bill — installed by AEDB-certified engineers."
        image={IMG.heroFamily}
      />

      {/* Intro + key stats */}
      <section className="section-pad bg-background">
        <div className="container-bts grid lg:grid-cols-2 gap-12 items-center">
          <div className="reveal">
            <p className="label-caps text-solar-orange mb-3">Why Now</p>
            <h2 className="font-display text-3xl md:text-5xl leading-tight text-balance">
              WAPDA tariffs went up 155% in 4 years. Solar didn't.
            </h2>
            <p className="mt-5 text-lg text-solar-text-muted leading-relaxed">
              Every month you wait, you're paying LESCO money you could be saving. A
              properly designed solar system locks in your electricity cost for the next
              25 years — at a fraction of grid rates.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { k: "85%", v: "Avg. bill reduction" },
                { k: "3.5 yr", v: "Typical payback" },
                { k: "25 yr", v: "Panel warranty" },
              ].map((s) => (
                <div key={s.k} className="rounded-xl bg-solar-gray p-4 text-center">
                  <div className="font-display text-2xl md:text-3xl text-solar-orange">{s.k}</div>
                  <div className="text-xs md:text-sm text-solar-text-muted mt-1">{s.v}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="reveal rounded-2xl overflow-hidden shadow-elegant aspect-[4/3]">
            <img src={IMG.homeSolar} alt="Lahore home with rooftop solar panels installed by Big Tech Solar" loading="lazy" className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-pad bg-solar-gray">
        <div className="container-bts">
          <SectionHeader
            eyebrow="The Benefits"
            title="What Residential Solar Means for Your Family"
            subtitle="More than just lower bills — it's energy independence, comfort and a hedge against tariff hikes."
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

      {/* System sizes */}
      <section className="section-pad bg-background">
        <div className="container-bts">
          <SectionHeader
            eyebrow="System Sizes"
            title="Find the Right System for Your Home"
            subtitle="Three configurations that cover 90% of Lahore homes. Every install is custom-engineered to your roof and load."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {SYSTEMS.map((s) => (
              <div
                key={s.name}
                className={`reveal rounded-2xl overflow-hidden flex flex-col ${
                  s.highlighted
                    ? "bg-solar-navy text-white shadow-elegant ring-2 ring-solar-orange md:-translate-y-2"
                    : "bg-white shadow-card"
                }`}
              >
                <div className="relative aspect-[5/3] overflow-hidden">
                  <img src={s.image} alt={`${s.name} solar system`} loading="lazy" className="h-full w-full object-cover" />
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
                        <CheckCircle2 className={`h-5 w-5 shrink-0 mt-0.5 ${s.highlighted ? "text-solar-orange" : "text-solar-orange"}`} />
                        <span className={s.highlighted ? "text-white/90" : "text-solar-text"}>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-solar-text-muted">
            Not sure which size fits? <Link to="/contact" className="text-solar-orange font-semibold hover:underline">Talk to an expert</Link> — we'll size it from your last 3 LESCO bills.
          </p>
        </div>
      </section>

      {/* Process */}
      <section className="section-pad bg-solar-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-50 animate-mesh-drift" />
        <div className="container-bts relative">
          <SectionHeader
            onDark
            eyebrow="How It Works"
            title="From First Call to Lower Bills in 4 Steps"
            subtitle="A proven process refined over 500+ Lahore installations."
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
              <Link to="/installation-process">See the Full Process <ArrowRight className="h-4 w-4 ml-2" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="py-12 bg-background border-y border-border">
        <div className="container-bts grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {[
            { icon: ShieldCheck, label: "AEDB Certified" },
            { icon: Sun, label: "Tier-1 Mono PERC Panels" },
            { icon: Clock, label: "5-Year Workmanship Warranty" },
            { icon: Zap, label: "LESCO Net Metering Handled" },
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
              Tell us about your home — we'll size your system and project savings in PKR.
            </h2>
            <p className="mt-4 text-solar-text-muted text-lg">
              Our Lahore team responds within 2 hours, 7 days a week. No call centers, no spam.
            </p>
            <div className="mt-6">
              <LeadForm
                variant="full"
                ctaLabel="Get My Free Solar Quote"
                title="Free Residential Solar Quote"
                description="Quick form. Real engineer reviews it. Reply within 2 hours."
              />
            </div>
          </div>
          <div className="reveal">
            <p className="label-caps text-solar-orange mb-3">FAQ</p>
            <h2 className="font-display text-3xl md:text-4xl leading-tight text-balance">
              Common Questions from Lahore Homeowners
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

      <Testimonials />

      <CTASection
        title="Your Lower Electricity Bill Starts with One Free Survey"
        subtitle="500+ Lahore homes already running on Big Tech Solar. Yours could be next."
        variant="orange"
      />
    </SiteLayout>
  );
}