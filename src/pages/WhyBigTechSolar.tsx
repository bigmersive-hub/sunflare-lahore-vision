import { Link } from "react-router-dom";
import {
  Award,
  BadgeCheck,
  Banknote,
  Battery,
  ClipboardCheck,
  HeartHandshake,
  HeadphonesIcon,
  LineChart,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Sun,
  Wrench,
  Zap,
} from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { CTASection } from "@/components/site/CTASection";
import { TrustBadges } from "@/components/site/TrustBadges";
import { Button } from "@/components/ui/button";
import { IMG } from "@/lib/images";
import { whatsappLink } from "@/lib/contact";

const DIFFERENTIATORS = [
  {
    icon: HeartHandshake,
    title: "Friend-First, Not Sales-First",
    desc: "Founder Awais leads every consultation personally. We tell you what your home actually needs — even if it means a smaller system or no system at all.",
  },
  {
    icon: Banknote,
    title: "Up to 15% More Affordable",
    desc: "Our customers consistently report our quotes come in 10–15% below other Lahore vendors — for the same Tier-1 hardware. No middlemen, no upsell.",
  },
  {
    icon: Sparkles,
    title: "Tier-1 Hardware Only",
    desc: "Bloomberg Tier-1 panels, lithium LiFePO4 batteries, and globally trusted hybrid inverters. We don't touch grey-market or refurbished components.",
  },
  {
    icon: ClipboardCheck,
    title: "Installed Exactly as Quoted",
    desc: "What's on your quotation is what arrives on your roof. Same brand, same model, same wattage. Verified by you on installation day.",
  },
  {
    icon: Wrench,
    title: "AEDB-Certified Installations",
    desc: "Our installation crews are AEDB-certified and trained in-house. Clean cabling, proper earthing, weather-sealed conduits — work that lasts 25+ years.",
  },
  {
    icon: HeadphonesIcon,
    title: "Lifetime After-Sales Support",
    desc: "We pick up the phone. Our customers stay with us for years because we treat post-installation service as seriously as the installation itself.",
  },
];

const STATS = [
  { value: "500+", label: "Lahore Installations" },
  { value: "5.0★", label: "Google Rating" },
  { value: "21+", label: "5-Star Reviews" },
  { value: "25 yr", label: "Panel Warranty" },
];

const PROCESS = [
  { icon: MessageCircle, title: "Free Consultation", desc: "Share your bill, roof, and goals. We give honest advice — even if you don't hire us." },
  { icon: LineChart, title: "Custom Design", desc: "We size your system precisely — no oversell, no undersize. You see the math." },
  { icon: Zap, title: "Pro Installation", desc: "AEDB-certified team, premium materials, on-time delivery. Exactly as quoted." },
  { icon: ShieldCheck, title: "Lifetime Support", desc: "Net-metering, monitoring, maintenance. We're a phone call away — for life." },
];

const COMPARISON = [
  { feature: "Tier-1 Bloomberg panels", us: true, them: "Grey-market or unbranded" },
  { feature: "Lithium LiFePO4 batteries", us: true, them: "Lead-acid or low-cycle lithium" },
  { feature: "AEDB-certified install crew", us: true, them: "Subcontracted labour" },
  { feature: "Free consultation (no hire required)", us: true, them: "Quote only after deposit" },
  { feature: "Net-metering handled end-to-end", us: true, them: "Customer's responsibility" },
  { feature: "Founder-led customer service", us: true, them: "Call-center handoff" },
  { feature: "Lifetime after-sales support", us: true, them: "Warranty period only" },
];

export default function WhyBigTechSolar() {
  return (
    <SiteLayout
      title="Why Big Tech Solar — Lahore's Most Trusted Solar Company"
      description="Six reasons Lahore homeowners choose Big Tech Solar: honest advice, Tier-1 hardware, certified installs, lifetime support. 500+ installations, 5.0★ on Google."
    >
      <PageHero
        eyebrow="What Sets Us Apart"
        title="Why Big Tech Solar"
        subtitle="Premium hardware, certified installs, and a founder who picks up the phone. Here's what makes us Lahore's most trusted solar partner."
        image={IMG.heroPremium}
      />

      {/* Trust strip */}
      <section className="bg-solar-gray border-y border-border py-8">
        <div className="container-bts reveal">
          <TrustBadges variant="light" />
        </div>
      </section>

      {/* Stats */}
      <section className="section-pad bg-background">
        <div className="container-bts">
          <div className="text-center max-w-2xl mx-auto reveal">
            <p className="label-caps text-solar-orange mb-3">By the Numbers</p>
            <h2 className="font-display text-3xl md:text-4xl text-balance">
              Built on Trust, Proven by Results
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map((s) => (
              <div key={s.label} className="reveal text-center rounded-2xl bg-solar-gray border border-border p-6 md:p-8">
                <p className="font-display text-4xl md:text-5xl text-solar-orange">{s.value}</p>
                <p className="mt-2 text-sm text-solar-text-muted font-semibold uppercase tracking-wider">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Differentiators */}
      <section className="section-pad bg-solar-gray">
        <div className="container-bts">
          <div className="text-center max-w-2xl mx-auto reveal">
            <p className="label-caps text-solar-orange mb-3">Six Reasons to Choose Us</p>
            <h2 className="font-display text-3xl md:text-5xl text-balance">
              The Big Tech Solar Difference
            </h2>
            <p className="mt-4 text-lg text-solar-text-muted">
              Don't just take our word for it — read the 21+ five-star Google reviews from Lahore homeowners who've gone solar with us.
            </p>
          </div>
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DIFFERENTIATORS.map((d) => (
              <article key={d.title} className="reveal rounded-2xl bg-white p-7 shadow-card border border-border hover:shadow-elegant transition-shadow">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-solar-orange/10 text-solar-orange">
                  <d.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-xl">{d.title}</h3>
                <p className="mt-2 text-solar-text-muted leading-relaxed">{d.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="section-pad bg-background">
        <div className="container-bts">
          <div className="text-center max-w-2xl mx-auto reveal">
            <p className="label-caps text-solar-orange mb-3">Big Tech Solar vs Other Vendors</p>
            <h2 className="font-display text-3xl md:text-4xl text-balance">
              See the Difference Side-by-Side
            </h2>
          </div>

          <div className="mt-10 reveal rounded-2xl border border-border overflow-hidden shadow-card">
            <div className="grid grid-cols-[1.4fr_1fr_1fr] bg-solar-navy text-white text-sm md:text-base">
              <div className="p-4 md:p-5 font-semibold">Feature</div>
              <div className="p-4 md:p-5 font-semibold text-center bg-solar-orange">Big Tech Solar</div>
              <div className="p-4 md:p-5 font-semibold text-center text-white/80">Typical Vendor</div>
            </div>
            {COMPARISON.map((row, i) => (
              <div
                key={row.feature}
                className={`grid grid-cols-[1.4fr_1fr_1fr] text-sm md:text-base border-t border-border ${
                  i % 2 === 0 ? "bg-white" : "bg-solar-gray"
                }`}
              >
                <div className="p-4 md:p-5 font-medium text-solar-text">{row.feature}</div>
                <div className="p-4 md:p-5 flex items-center justify-center">
                  <BadgeCheck className="h-6 w-6 text-solar-orange" />
                </div>
                <div className="p-4 md:p-5 text-center text-solar-text-muted text-xs md:text-sm">
                  {row.them}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-pad bg-solar-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-40 pointer-events-none" />
        <div className="container-bts relative">
          <div className="text-center max-w-2xl mx-auto reveal">
            <p className="label-caps text-solar-orange mb-3">Our Process</p>
            <h2 className="font-display text-3xl md:text-5xl text-balance">
              Four Steps. Zero Surprises.
            </h2>
          </div>
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS.map((p, i) => (
              <div key={p.title} className="reveal rounded-2xl bg-white/5 border border-white/10 p-6 backdrop-blur">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-solar-orange text-white">
                    <p.icon className="h-5 w-5" />
                  </span>
                  <span className="font-display text-2xl text-solar-orange">0{i + 1}</span>
                </div>
                <h3 className="mt-4 font-display text-xl">{p.title}</h3>
                <p className="mt-2 text-white/70 leading-relaxed text-sm">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder note */}
      <section className="section-pad bg-background">
        <div className="container-bts">
          <div className="reveal max-w-3xl mx-auto rounded-3xl bg-gradient-to-br from-solar-gray to-white border border-border p-8 md:p-12 text-center shadow-card">
            <Award className="h-10 w-10 text-solar-orange mx-auto" />
            <p className="mt-5 font-display text-2xl md:text-3xl text-solar-text leading-snug text-balance">
              "Every customer — whether their roof fits 3 panels or 300 — deserves the maximum value their investment can return. No upselling. No shortcuts."
            </p>
            <p className="mt-6 font-semibold text-solar-text">Muhammad Awais Javed</p>
            <p className="text-sm text-solar-text-muted">Founder & CEO, Big Tech Solar</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild className="h-12 px-6 rounded-full bg-solar-orange hover:bg-solar-orange/90 text-white">
                <a href={whatsappLink("Hi Awais, I'd like a free solar consultation.")} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-4 w-4 mr-2" /> Talk to Awais
                </a>
              </Button>
              <Button asChild variant="outline" className="h-12 px-6 rounded-full border-2">
                <Link to="/about">Read His Story</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to Join 500+ Lahore Homes Going Solar with Us?"
        subtitle="Get a free, no-obligation quote. No deposit. No pressure. Just honest numbers for your roof."
        variant="navy"
      />
    </SiteLayout>
  );
}