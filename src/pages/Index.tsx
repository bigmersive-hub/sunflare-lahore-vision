import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Award, Battery, Building2, Cog, Home as HomeIcon, ShieldCheck, Sparkles, Sun, Zap } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Hero } from "@/components/site/Hero";
import { SectionHeader } from "@/components/site/SectionHeader";
import { StatsBar } from "@/components/site/StatsBar";
import { GoogleReviews } from "@/components/site/GoogleReviews";
import { CTASection } from "@/components/site/CTASection";
import { LeadForm } from "@/components/site/LeadForm";
import { QuoteDialog } from "@/components/site/QuoteDialog";
import { AreasSection } from "@/components/site/AreasSection";
import { WapdaWasteCounter } from "@/components/site/WapdaWasteCounter";
import { ProjectsHomeSection } from "@/components/site/ProjectsHomeSection";
import { SunWheelSection } from "@/components/site/SunWheel/SunWheelSection";
import { Button } from "@/components/ui/button";
import { IMG } from "@/lib/images";

const VISION_FEATURES = [
  { icon: Award, label: "Unmatched Experience" },
  { icon: Sparkles, label: "Premium Quality" },
  { icon: Cog, label: "Custom Solutions" },
  { icon: Zap, label: "Seamless Process" },
  { icon: ShieldCheck, label: "5-Year Warranty" },
  { icon: Battery, label: "Smart Energy Ecosystem" },
];

const SOLUTIONS = [
  { icon: HomeIcon, title: "Residential Solar Systems", desc: "Custom-designed rooftop solar tailored for Lahore homes — built to handle our summers and slash WAPDA bills.", image: IMG.cardResidential, to: "/residential-solar" },
  { icon: Battery, title: "Solar Battery Storage", desc: "Lithium LiFePO4 batteries that power your home silently through every load shedding hour. No fuel. No noise.", image: IMG.cardBattery, to: "/battery-storage" },
  { icon: Building2, title: "Commercial Solar", desc: "Turn-key solar for factories, offices and commercial plazas. AEDB-certified, LESCO net metering handled.", image: IMG.cardCommercial, to: "/solar-panels" },
];

const Index = () => {
  const [quoteOpen, setQuoteOpen] = useState(false);
  return (
    <SiteLayout
      title="Lahore's Premier Solar Installation Company"
      description="Big Tech Solar designs and installs premium solar systems and battery storage across Lahore. End load shedding, slash your WAPDA bill, gain energy independence."
    >
      <Hero
        height="tall"
        slides={[
          { eyebrow: "Lahore's Premier Solar Company", title: "Powering a Brighter Future", subtitle: "We're creating an all-in-one home and commercial energy solution that transforms how Lahore lives, connects, and thrives.", image: IMG.heroRooftop },
          { eyebrow: "End Load Shedding", title: "An Energy Revolution for Lahore", subtitle: "Lithium battery storage keeps your home running silently through every outage — no generator, no fumes, no noise.", image: IMG.heroCity },
          { eyebrow: "Smart Storage", title: "Take Control of Your Power", subtitle: "Generate by day, store by evening, export to LESCO when you have extra. Your home becomes a self-sufficient energy hub.", image: IMG.heroBattery },
        ]}
        primaryCta={{ label: "Get Started", onClick: () => setQuoteOpen(true) }}
        secondaryCta={{ label: "Learn More", href: "#vision" }}
      />

      <WapdaWasteCounter />

      <SunWheelSection />

      {/* Vision */}
      <section id="vision" className="section-pad bg-background">
        <div className="container-bts grid md:grid-cols-2 gap-12 items-center">
          <div className="reveal rounded-2xl overflow-hidden shadow-card aspect-[4/3]">
            <img src={IMG.homeSolar} alt="Modern Lahore home with solar panels" loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div className="reveal">
            <p className="label-caps text-solar-orange mb-3">Our Vision</p>
            <h2 className="font-display text-3xl md:text-5xl leading-tight text-balance">A Smart, Self-Sufficient Energy Hub for Every Lahore Home</h2>
            <p className="mt-5 text-lg text-solar-text-muted leading-relaxed">
              Imagine a home in Lahore where solar panels capture energy, intelligent batteries store electricity through load shedding, and your property becomes a smart, self-sufficient energy hub. We're making that a reality.
            </p>
            <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4">
              {VISION_FEATURES.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3">
                  <span className="h-9 w-9 rounded-lg bg-solar-orange/10 text-solar-orange flex items-center justify-center"><Icon className="h-5 w-5" /></span>
                  <span className="font-semibold text-sm">{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="section-pad bg-solar-gray">
        <div className="container-bts">
          <SectionHeader eyebrow="What We Offer" title="Complete Solar Solutions" subtitle="Panels, batteries, hybrid inverters, monitoring — all from one trusted Lahore team." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {SOLUTIONS.map((s) => (
              <Link key={s.title} to={s.to} className="reveal group rounded-2xl overflow-hidden bg-white shadow-card hover:-translate-y-1 hover:shadow-elegant transition-all">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={s.image} alt="" loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <span className="absolute top-4 left-4 h-10 w-10 rounded-lg bg-solar-orange text-white flex items-center justify-center shadow-glow">
                    <s.icon className="h-5 w-5" />
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl">{s.title}</h3>
                  <p className="mt-2 text-solar-text-muted">{s.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-solar-orange font-semibold group-hover:gap-2.5 transition-all">
                    Explore <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Savings calculator */}
      <section className="relative section-pad bg-solar-navy text-white overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-60 animate-mesh-drift" />
        <div className="container-bts relative grid md:grid-cols-2 gap-12 items-center">
          <div className="reveal">
            <p className="label-caps text-solar-orange mb-3">Savings Calculator</p>
            <h2 className="font-display text-3xl md:text-5xl leading-tight">Save by Going Solar</h2>
            <p className="mt-5 text-white/85 text-lg max-w-md">
              WAPDA tariffs keep climbing. Tell us your monthly bill and we'll calculate exactly how much you can save — and how fast your system pays for itself in PKR.
            </p>
            <div className="mt-6 flex items-center gap-3 text-white/80 text-sm">
              <Sun className="h-5 w-5 text-solar-orange" /> Lahore averages 5.3 sun-hours daily — among the best in South Asia.
            </div>
          </div>
          <div className="reveal glass-orange rounded-2xl p-6 md:p-8">
            <LeadForm variant="calculator" onDark />
          </div>
        </div>
      </section>

      <StatsBar
        stats={[
          { value: 500, suffix: "+", label: "Installations" },
          { value: 8, suffix: " MW", label: "Deployed" },
          { value: 12, suffix: "K+ Tons", label: "CO₂ Offset" },
          { value: 98, suffix: "%", label: "Customer Satisfaction" },
        ]}
      />

      <GoogleReviews />

      <ProjectsHomeSection />

      <AreasSection />

      <CTASection
        title="Ready to Make the Switch?"
        subtitle="Join 500+ Lahore families who've already achieved energy independence with Big Tech Solar."
      />

      <QuoteDialog open={quoteOpen} onOpenChange={setQuoteOpen} />
    </SiteLayout>
  );
};

export default Index;
