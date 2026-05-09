import { Calendar, CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { LeadForm } from "@/components/site/LeadForm";
import { CTASection } from "@/components/site/CTASection";
import { TrustBadges } from "@/components/site/TrustBadges";
import { Button } from "@/components/ui/button";
import { CONTACT, mailLink, telLink, whatsappLink } from "@/lib/contact";
import { IMG } from "@/lib/images";

const PROMISES = [
  { icon: CheckCircle2, title: "100% Free Consultation", desc: "No deposit, no commitment, no obligation. We'll quote even if you're just exploring." },
  { icon: Clock, title: "Reply Within 2 Hours", desc: "During business hours, a Big Tech Solar specialist gets back to you the same day." },
  { icon: ShieldCheck, title: "Honest Sizing & Pricing", desc: "We tell you what your home actually needs — even if that means a smaller system." },
  { icon: Sparkles, title: "Founder-Led Service", desc: "Awais himself reviews every quote. Personal attention, not a call-center handoff." },
];

const PREP_LIST = [
  "Your last 1–3 months' electricity bills (so we can size accurately)",
  "Approximate roof area available for panels (or just your address)",
  "Whether you want backup during load shedding (battery storage)",
  "Any specific brands or budget range in mind",
];

const FAQ = [
  { q: "Is the consultation really free?", a: "Yes — completely. We don't charge for site visits, sizing, or quotation. Whether you hire us or not, you walk away with honest numbers for your roof." },
  { q: "How long does a consultation take?", a: "A phone or WhatsApp consultation takes 15–20 minutes. An on-site visit takes 30–45 minutes including roof inspection and shading analysis." },
  { q: "Do you serve areas outside Lahore?", a: "Our primary service area is Lahore and the surrounding districts. For projects further out, please reach out — we evaluate case by case." },
  { q: "What's the typical payback period in Lahore?", a: "Most residential systems pay for themselves in 3–4 years through bill savings + net-metering exports. After that, your electricity is essentially free for 20+ years." },
];

export default function TalkToExpert() {
  return (
    <SiteLayout
      title="Talk to a Solar Expert — Free Consultation"
      description="Talk directly to a Big Tech Solar specialist. Free, no-obligation consultation by call, WhatsApp, or email. Honest sizing, transparent pricing, founder-led service."
    >
      <PageHero
        eyebrow="Free Consultation"
        title="Talk to a Solar Expert"
        subtitle="Personalized advice from Lahore-based solar specialists. No pressure, no upsell — just honest answers about whether solar makes sense for your home or business."
        image={IMG.heroConsultant}
      />

      {/* Trust badges */}
      <section className="bg-solar-gray border-y border-border py-8">
        <div className="container-bts reveal">
          <TrustBadges variant="light" />
        </div>
      </section>

      {/* 3 contact channels */}
      <section className="section-pad bg-background">
        <div className="container-bts">
          <div className="text-center max-w-2xl mx-auto reveal">
            <p className="label-caps text-solar-orange mb-3">Reach Us Directly</p>
            <h2 className="font-display text-3xl md:text-5xl text-balance">Choose How You'd Like to Connect</h2>
            <p className="mt-4 text-lg text-solar-text-muted">Pick whichever is easiest for you — we'll respond within 2 hours.</p>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {/* WhatsApp */}
            <a
              href={whatsappLink("Hi Big Tech Solar, I'd like a free consultation about going solar.")}
              target="_blank"
              rel="noreferrer"
              className="reveal group rounded-2xl bg-white p-7 shadow-card border border-border hover:shadow-elegant hover:-translate-y-1 transition-all"
            >
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-[#25D366]/10 text-[#25D366] group-hover:bg-[#25D366] group-hover:text-white transition-colors">
                <MessageCircle className="h-7 w-7" />
              </span>
              <h3 className="mt-5 font-display text-xl">WhatsApp</h3>
              <p className="mt-1 text-sm text-solar-text-muted">Fastest. Reply within minutes during business hours.</p>
              <p className="mt-4 font-semibold text-solar-text">{CONTACT.phoneDisplay}</p>
              <p className="mt-3 inline-flex items-center text-sm font-semibold text-[#25D366]">Chat now →</p>
            </a>

            {/* Phone */}
            <a
              href={telLink}
              className="reveal group rounded-2xl bg-white p-7 shadow-card border border-border hover:shadow-elegant hover:-translate-y-1 transition-all"
            >
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-solar-orange/10 text-solar-orange group-hover:bg-solar-orange group-hover:text-white transition-colors">
                <Phone className="h-7 w-7" />
              </span>
              <h3 className="mt-5 font-display text-xl">Call Us</h3>
              <p className="mt-1 text-sm text-solar-text-muted">Mon–Sat, 9am–7pm. Talk to a real specialist.</p>
              <p className="mt-4 font-semibold text-solar-text">{CONTACT.phoneDisplay}</p>
              <p className="mt-3 inline-flex items-center text-sm font-semibold text-solar-orange">Tap to call →</p>
            </a>

            {/* Email */}
            <a
              href={mailLink}
              className="reveal group rounded-2xl bg-white p-7 shadow-card border border-border hover:shadow-elegant hover:-translate-y-1 transition-all"
            >
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-solar-orange/10 text-solar-orange group-hover:bg-solar-orange group-hover:text-white transition-colors">
                <Mail className="h-7 w-7" />
              </span>
              <h3 className="mt-5 font-display text-xl">Email</h3>
              <p className="mt-1 text-sm text-solar-text-muted">Best for detailed enquiries with attachments.</p>
              <p className="mt-4 font-semibold text-solar-text break-all">{CONTACT.email}</p>
              <p className="mt-3 inline-flex items-center text-sm font-semibold text-solar-orange">Send email →</p>
            </a>
          </div>

          {/* Office card */}
          <div className="reveal mt-6 rounded-2xl bg-solar-navy text-white p-6 md:p-8 grid md:grid-cols-[auto_1fr_auto] items-center gap-6">
            <span className="hidden md:inline-flex h-14 w-14 items-center justify-center rounded-xl bg-solar-orange text-white">
              <MapPin className="h-7 w-7" />
            </span>
            <div>
              <p className="label-caps text-solar-orange">Or visit our office</p>
              <p className="mt-1 font-semibold">{CONTACT.address}</p>
              <p className="text-sm text-white/70 mt-1">{CONTACT.hours}</p>
            </div>
            <Button asChild className="rounded-full bg-white text-solar-navy hover:bg-white/90 h-11 px-6 font-semibold">
              <a href={CONTACT.mapsLink} target="_blank" rel="noreferrer">Get Directions</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Form + Promises */}
      <section className="section-pad bg-solar-gray">
        <div className="container-bts grid lg:grid-cols-[1.1fr_1fr] gap-10">
          <div className="reveal rounded-3xl bg-white p-7 md:p-10 shadow-card border border-border">
            <p className="label-caps text-solar-orange mb-3">Or Send Us Your Details</p>
            <h2 className="font-display text-3xl md:text-4xl mb-6 text-balance">Get a Custom Solar Quote</h2>
            <p className="text-solar-text-muted mb-6">Fill in a few details and a specialist will get back to you within 2 hours with a personalized recommendation.</p>
            <LeadForm variant="full" ctaLabel="Request My Free Quote" />
          </div>

          <div className="reveal space-y-6">
            <div>
              <p className="label-caps text-solar-orange mb-3">Our Promise to You</p>
              <h2 className="font-display text-3xl md:text-4xl text-balance">Why Lahore Trusts Big Tech Solar</h2>
            </div>
            <ul className="space-y-4">
              {PROMISES.map((p) => (
                <li key={p.title} className="flex gap-4 rounded-2xl bg-white border border-border p-5 shadow-card">
                  <span className="shrink-0 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-solar-orange/10 text-solar-orange">
                    <p.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg leading-tight">{p.title}</h3>
                    <p className="mt-1 text-sm text-solar-text-muted leading-relaxed">{p.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What to prepare */}
      <section className="section-pad bg-background">
        <div className="container-bts grid lg:grid-cols-2 gap-12 items-center">
          <div className="reveal rounded-3xl overflow-hidden shadow-elegant aspect-[4/3]">
            <img src={IMG.team} alt="Big Tech Solar consultant on a call with a Lahore homeowner" loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div className="reveal">
            <p className="label-caps text-solar-orange mb-3">Before Your Call</p>
            <h2 className="font-display text-3xl md:text-4xl text-balance">What to Have Ready (Optional)</h2>
            <p className="mt-4 text-solar-text-muted leading-relaxed">
              You don't need anything to get started — but the more you can share, the more accurate your quote will be from the very first conversation.
            </p>
            <ul className="mt-6 space-y-3">
              {PREP_LIST.map((item) => (
                <li key={item} className="flex gap-3 items-start">
                  <CheckCircle2 className="h-5 w-5 text-solar-orange shrink-0 mt-0.5" />
                  <span className="text-solar-text">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild className="h-12 px-6 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white">
                <a href={whatsappLink("Hi Big Tech Solar, I'd like a free consultation.")} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-4 w-4 mr-2" /> WhatsApp Now
                </a>
              </Button>
              <Button asChild variant="outline" className="h-12 px-6 rounded-full border-2">
                <a href={telLink}><Phone className="h-4 w-4 mr-2" /> Call {CONTACT.phoneDisplay}</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad bg-solar-gray">
        <div className="container-bts">
          <div className="text-center max-w-2xl mx-auto reveal">
            <p className="label-caps text-solar-orange mb-3">Frequently Asked</p>
            <h2 className="font-display text-3xl md:text-4xl text-balance">Quick Answers Before You Call</h2>
          </div>
          <div className="mt-12 grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {FAQ.map((f) => (
              <article key={f.q} className="reveal rounded-2xl bg-white p-6 shadow-card border border-border">
                <h3 className="font-display text-lg flex items-start gap-2">
                  <Zap className="h-5 w-5 text-solar-orange shrink-0 mt-1" />
                  <span>{f.q}</span>
                </h3>
                <p className="mt-3 text-solar-text-muted leading-relaxed text-sm">{f.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Still Have Questions?"
        subtitle="The fastest way to get clarity is a 15-minute call. No commitment — just honest answers."
        variant="navy"
      />
    </SiteLayout>
  );
}