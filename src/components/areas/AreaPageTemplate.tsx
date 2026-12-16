import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Zap, CheckCircle2, ArrowRight, FileText, FileCheck2, PlugZap, LineChart, Wallet, Loader2, MessageCircle, Star, Quote,
} from "lucide-react";
import { z } from "zod";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Hero } from "@/components/site/Hero";
import { StatsBar } from "@/components/site/StatsBar";
import { SectionHeader } from "@/components/site/SectionHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { CONTACT, whatsappLink } from "@/lib/contact";
import { cn } from "@/lib/utils";
import { AREAS, AreaData } from "@/data/areas";

const SITE_URL = "https://bigtechsolar.pk";

const packages = [
  {
    title: "5 Marla Home",
    badge: null,
    system: "6kW Hybrid",
    panels: "12 × 500W Mono PERC",
    battery: "5kWh LiFePO4",
    inverter: "6kW Hybrid Inverter",
    idealFor: "Rs. 15,000–25,000/month bill",
    saving: "Rs. 13,000–20,000",
  },
  {
    title: "10 Marla Home",
    badge: "MOST POPULAR",
    system: "10kW Hybrid",
    panels: "20 × 500W Mono PERC",
    battery: "10kWh LiFePO4",
    inverter: "10kW Hybrid Inverter",
    idealFor: "Rs. 30,000–50,000/month bill",
    saving: "Rs. 27,000–42,000",
  },
  {
    title: "1 Kanal / Commercial",
    badge: null,
    system: "15–20kW Hybrid",
    panels: "30–40 × 500W Mono PERC",
    battery: "15–20kWh LiFePO4",
    inverter: "15–20kW Hybrid Inverter",
    idealFor: "Rs. 60,000+/month bill",
    saving: "Rs. 50,000–90,000",
  },
];

const miniSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  phone: z.string().trim().min(7, "Enter a valid phone").max(30).regex(/^[+()0-9 \-]+$/, "Numbers, +, spaces and dashes only"),
  callTime: z.string().trim().max(80).optional().or(z.literal("")),
});

function formatPkr(n: number) {
  return `Rs. ${n.toLocaleString("en-PK")}`;
}

export function AreaPageTemplate({ area }: { area: AreaData }) {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", phone: "", callTime: "" });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const title = `Solar Installation in ${area.name} Lahore`;
  const description = `Big Tech Solar installs premium solar systems in ${area.name}, Lahore. AEDB-certified, LESCO net metering support, lithium batteries & hybrid inverters. Free site survey.`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: CONTACT.brand,
    url: SITE_URL,
    image: `${SITE_URL}/og-image.jpg`,
    description,
    telephone: CONTACT.phoneDisplay,
    priceRange: "PKR 750,000 - 2,000,000",
    address: {
      "@type": "PostalAddress",
      streetAddress: "G7 Future Tower Extension, Jubilee Town LDA, Avenue One",
      addressLocality: "Lahore",
      addressRegion: "Punjab",
      addressCountry: "Pakistan",
    },
    openingHoursSpecification: [{
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "19:00",
    }],
    areaServed: { "@type": "Place", name: `${area.name}, Lahore` },
  };

  const relatedAreas = area.related
    .map((slug) => AREAS.find((a) => a.slug === slug))
    .filter((a): a is AreaData => !!a);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = miniSchema.safeParse(form);
    if (!parsed.success) {
      toast({ title: "Check the form", description: parsed.error.issues[0]?.message, variant: "destructive" });
      return;
    }
    setSubmitting(true);
    const { data, error } = await supabase.functions.invoke("submit-lead", {
      body: {
        name: form.name.trim(),
        phone: form.phone.trim(),
        city: area.name,
        property_type: "Home",
        message: form.callTime ? `Best time to call: ${form.callTime}` : null,
        source_page: `/${area.slug}`,
      },
    });
    setSubmitting(false);
    const ok = !error && data && (data as { ok?: boolean }).ok !== false;
    if (!ok) {
      toast({ title: "Couldn't submit just now", description: "Please try WhatsApp instead.", variant: "destructive" });
      return;
    }
    setDone(true);
    toast({ title: "Thank you!", description: "Our team will contact you shortly." });
  };

  const waMessage = `Hi Big Tech Solar, I'm from ${area.name} and would like a free solar site survey.`;

  return (
    <SiteLayout title={`${title} | Big Tech Solar`} description={description} jsonLd={jsonLd}>
      {/* 1. HERO */}
      <Hero
        height="short"
        eyebrow={`Serving ${area.name} Since 2020`}
        title={`Solar Installation in ${area.name}, Lahore`}
        subtitle={`Big Tech Solar has installed ${area.installations}+ solar systems in ${area.shortName}. Join your neighbours in cutting WAPDA bills by up to 90%.`}
        image={area.heroImage}
        primaryCta={{ label: "Get Free Site Survey", href: "#area-cta" }}
        secondaryCta={{ label: `View ${area.shortName} Projects`, href: "#area-installs" }}
      />
      <div className="bg-solar-navy/95 text-white/85 text-xs sm:text-sm py-3 text-center px-4">
        ⚡ AEDB Certified&nbsp;&nbsp;|&nbsp;&nbsp;✅ LESCO Net Metering&nbsp;&nbsp;|&nbsp;&nbsp;📍 Serving {area.name} Since 2020
      </div>

      {/* 2. LOCAL STATS BAR */}
      {(() => {
        const cap = area.totalCapacity.trim().split(/\s+/);
        const capNum = parseFloat(cap[0]);
        const capUnit = cap[1] || "kW";
        const capValue = capUnit.toUpperCase() === "MW" ? Math.round(capNum * 1000) : Math.round(capNum);
        return (
          <StatsBar
            stats={[
              { value: area.installations, suffix: "+", label: `Installations in ${area.shortName}` },
              { value: area.avgSavingPkr, label: "Avg Monthly Saving (PKR)" },
              { value: capValue, suffix: " kW", label: "Total Capacity Installed" },
              { value: area.loadSheddingHours, suffix: " hrs", label: "Avg Daily Load Shedding" },
            ]}
          />
        );
      })()}

      {/* 3. WHY SOLAR IN AREA */}
      <section className="section-pad bg-background">
        <div className="container-bts grid md:grid-cols-2 gap-12 items-center">
          <div className="reveal">
            <p className="label-caps text-solar-orange mb-3">Why {area.shortName}</p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl leading-tight text-balance">
              Why {area.shortName} Residents Are Going Solar Fast
            </h2>
            <p className="mt-5 text-lg text-solar-text-muted leading-relaxed">{area.whyParagraph}</p>
            <ul className="mt-8 space-y-3">
              {[
                `Beat load shedding — ${area.loadSheddingHours} hours daily in ${area.shortName}`,
                `Eliminate WAPDA bills averaging ${formatPkr(area.avgSavingPkr)}/month in savings`,
                `LESCO net metering approved for ${area.shortName} feeders`,
                `Property value increases with solar installation`,
              ].map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-solar-orange flex-shrink-0 mt-0.5" />
                  <span className="text-solar-text">{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal rounded-2xl overflow-hidden shadow-card aspect-[4/3]">
            <img src={area.whyImage} alt={`Solar installation in ${area.name} Lahore`} loading="lazy" className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      {/* 4. LOAD SHEDDING ALERT BOX */}
      <section className="bg-gradient-orange py-12 md:py-14">
        <div className="container-bts flex flex-col md:flex-row items-center gap-6 text-white text-center md:text-left">
          <Zap className="h-14 w-14 flex-shrink-0" />
          <div className="flex-1">
            <h3 className="font-display text-2xl md:text-3xl">{area.shortName} Load Shedding: {area.loadSheddingHours} Hours Daily</h3>
            <p className="mt-2 text-white/95 max-w-3xl">
              Homes in {area.shortName} face an average of {area.loadSheddingHours} hours of load shedding per day. A Big Tech Solar hybrid system with lithium battery backup keeps your home fully powered through every outage — silently and automatically.
            </p>
          </div>
          <Button asChild className="h-12 px-6 rounded-full bg-solar-navy hover:bg-solar-navy/90 text-white font-semibold whitespace-nowrap">
            <Link to="/calculators">Calculate My Backup System <ArrowRight className="h-4 w-4 ml-2" /></Link>
          </Button>
        </div>
      </section>

      {/* 5. RECOMMENDED SYSTEMS */}
      <section className="section-pad bg-solar-gray">
        <div className="container-bts">
          <SectionHeader
            eyebrow={`Popular in ${area.shortName}`}
            title={`Most Popular Solar Systems in ${area.shortName}`}
            subtitle={`Based on our installations in ${area.shortName}, these are the most common system sizes.`}
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {packages.map((p, i) => {
              const popular = i === 1;
              return (
                <div
                  key={p.title}
                  className={cn(
                    "reveal relative rounded-2xl bg-white p-6 md:p-7 shadow-card flex flex-col",
                    popular && "border-2 border-solar-orange md:-translate-y-2 md:scale-[1.02] shadow-elegant"
                  )}
                >
                  {popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-solar-orange text-white text-[10px] font-bold tracking-wider px-3 py-1.5 rounded-full whitespace-nowrap uppercase">
                      Most Popular in {area.shortName}
                    </span>
                  )}
                  <h3 className="font-display text-2xl">{p.title}</h3>
                  <p className="mt-1 text-solar-orange font-semibold">{p.system}</p>
                  <ul className="mt-5 space-y-2 text-sm text-solar-text-muted">
                    <li><span className="font-semibold text-solar-text">Panels:</span> {p.panels}</li>
                    <li><span className="font-semibold text-solar-text">Battery:</span> {p.battery}</li>
                    <li><span className="font-semibold text-solar-text">Inverter:</span> {p.inverter}</li>
                    <li><span className="font-semibold text-solar-text">Ideal for:</span> {p.idealFor}</li>
                  </ul>
                  <div className="mt-5 pt-4 border-t border-border">
                    <p className="text-xs uppercase tracking-wider text-solar-text-muted">Est. Monthly Saving</p>
                    <p className="font-display text-xl text-solar-navy">{p.saving}</p>
                  </div>
                  <Button asChild className="mt-6 h-11 w-full bg-solar-orange hover:bg-solar-orange/90 text-white rounded-full">
                    <a href="#area-cta">Get This Package <ArrowRight className="h-4 w-4 ml-2" /></a>
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. LOCAL INSTALLATIONS */}
      <section id="area-installs" className="section-pad bg-background">
        <div className="container-bts">
          <SectionHeader
            eyebrow="Local Projects"
            title={`Recent Big Tech Solar Installations in ${area.shortName}`}
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {area.installImages.map((img, i) => (
              <div key={i} className="reveal rounded-2xl overflow-hidden bg-white shadow-card group">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={img} alt={`${area.name} solar installation project ${i + 1}`} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-5">
                  <p className="label-caps text-solar-orange">{area.shortName} · 2025</p>
                  <h4 className="mt-1 font-display text-lg">{i === 0 ? "Hybrid Residential" : i === 1 ? "Net-Metering System" : "Battery Backup Build"}</h4>
                  <p className="mt-1 text-sm text-solar-text-muted">{i === 0 ? "10kW" : i === 1 ? "15kW" : "8kW"} system with lithium battery and full monitoring.</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/contact" className="text-solar-orange font-semibold inline-flex items-center gap-2 hover:gap-3 transition-all">
              View All {area.shortName} Projects <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. LESCO NET METERING */}
      <section className="section-pad bg-solar-gray">
        <div className="container-bts grid md:grid-cols-2 gap-12 items-center">
          <div className="reveal order-2 md:order-1 rounded-2xl overflow-hidden shadow-card aspect-[4/3]">
            <img src={area.lescoImage} alt={`LESCO net metering in ${area.name}`} loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div className="reveal order-1 md:order-2">
            <p className="label-caps text-solar-orange mb-3">Net Metering</p>
            <h2 className="font-display text-3xl md:text-4xl leading-tight">Net Metering in {area.shortName} — We Handle Everything</h2>
            <p className="mt-5 text-solar-text-muted">
              Big Tech Solar manages your complete LESCO net metering application for {area.shortName}. We know the local feeder codes, submission process, and typical approval timelines. Most {area.shortName} applications are approved within 6–10 weeks.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                { i: FileText, t: "Site survey and system design" },
                { i: FileCheck2, t: "Complete LESCO documentation" },
                { i: PlugZap, t: "Grid connection coordination" },
                { i: LineChart, t: "Net metering unit tracking" },
                { i: Wallet, t: "Monthly credit on your WAPDA bill" },
              ].map(({ i: Icon, t }) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="h-9 w-9 rounded-lg bg-solar-orange/10 text-solar-orange flex items-center justify-center flex-shrink-0">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-medium pt-1.5">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIAL */}
      <section className="section-pad bg-background">
        <div className="container-bts max-w-3xl">
          <div className="reveal relative bg-white rounded-2xl shadow-elegant p-8 md:p-12 border border-border">
            <Quote className="absolute -top-5 left-8 h-12 w-12 text-solar-orange bg-white p-2 rounded-full shadow-card" />
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-solar-orange text-solar-orange" />
              ))}
            </div>
            <p className="font-display text-xl md:text-2xl leading-relaxed text-solar-text">
              "{area.testimonial.quote}"
            </p>
            <div className="mt-6 pt-6 border-t border-border">
              <p className="font-semibold">{area.testimonial.author}</p>
              <p className="text-sm text-solar-text-muted">{area.testimonial.location}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="section-pad bg-solar-gray">
        <div className="container-bts max-w-3xl">
          <SectionHeader eyebrow="FAQ" title={`Solar in ${area.shortName} — Common Questions`} />
          <Accordion type="single" collapsible className="mt-10 reveal">
            {area.faqs.map((f, i) => (
              <AccordionItem key={i} value={`q${i}`}>
                <AccordionTrigger className="text-left font-display text-lg">{f.q}</AccordionTrigger>
                <AccordionContent className="text-solar-text-muted text-base leading-relaxed">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* 10. CTA WITH MINI FORM */}
      <section id="area-cta" className="relative section-pad bg-solar-navy text-white overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-50 animate-mesh-drift" />
        <div className="container-bts relative grid md:grid-cols-2 gap-12 items-center">
          <div className="reveal">
            <p className="label-caps text-solar-orange mb-3">Free Site Survey</p>
            <h2 className="font-display text-3xl md:text-5xl leading-tight">Get Your Free Solar Survey in {area.shortName}</h2>
            <p className="mt-5 text-white/85 text-lg max-w-md">
              Our team visits {area.shortName} every week. Book your free site survey today — no obligation, no pressure.
            </p>
          </div>
          <div className="reveal glass-orange rounded-2xl p-6 md:p-8">
            {done ? (
              <div className="text-center py-6">
                <h3 className="font-display text-2xl text-white">You're all set</h3>
                <p className="mt-2 text-white/80">A {area.shortName} specialist will reach out shortly.</p>
                <Button asChild className="mt-6 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full">
                  <a href={whatsappLink(waMessage)} target="_blank" rel="noreferrer">
                    <MessageCircle className="h-4 w-4 mr-2" /> Continue on WhatsApp
                  </a>
                </Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-3">
                <Input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your Name"
                  className="h-12 bg-white/10 border-white/20 text-white placeholder:text-white/60"
                  required
                />
                <Input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="Phone Number (+92 3XX XXXXXXX)"
                  className="h-12 bg-white/10 border-white/20 text-white placeholder:text-white/60"
                  inputMode="tel"
                  required
                />
                <Input
                  value={form.callTime}
                  onChange={(e) => setForm({ ...form, callTime: e.target.value })}
                  placeholder="Best Time to Call (e.g. 5–7pm)"
                  className="h-12 bg-white/10 border-white/20 text-white placeholder:text-white/60"
                />
                <Button type="submit" disabled={submitting} className="h-12 w-full bg-solar-orange hover:bg-solar-orange/90 text-white font-semibold rounded-full shadow-glow">
                  {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <>Book Free Survey for {area.shortName} <ArrowRight className="h-4 w-4 ml-2" /></>}
                </Button>
                <a
                  href={whatsappLink(waMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 flex items-center justify-center gap-2 h-11 w-full rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold transition-colors"
                >
                  <MessageCircle className="h-4 w-4" /> Or WhatsApp us directly
                </a>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* RELATED AREAS */}
      <section className="bg-background py-10 border-t border-border">
        <div className="container-bts text-center">
          <p className="label-caps text-solar-text-muted mb-4">Also serving nearby areas</p>
          <div className="flex flex-wrap justify-center gap-3">
            {relatedAreas.map((r) => (
              <Link
                key={r.slug}
                to={`/${r.slug}`}
                className="px-5 py-2.5 rounded-full bg-solar-gray hover:bg-solar-orange hover:text-white font-semibold text-sm transition-colors border border-border"
              >
                Solar in {r.shortName} →
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}