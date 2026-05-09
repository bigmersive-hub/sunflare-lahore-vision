import { Link } from "react-router-dom";
import { Award, ExternalLink, HeartHandshake, MessageCircle, ShieldCheck, Sparkles, Star } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { CTASection } from "@/components/site/CTASection";
import { TrustBadges } from "@/components/site/TrustBadges";
import { ReviewCard } from "@/components/site/ReviewCard";
import { Button } from "@/components/ui/button";
import { CONTACT, whatsappLink } from "@/lib/contact";
import { IMG } from "@/lib/images";
import founderPhoto from "@/assets/founder-awais.jpg";

const VALUES = [
  { icon: HeartHandshake, title: "Honest Advice", desc: "Free consultation for everyone — whether you hire us or not. We tell you what your home actually needs." },
  { icon: Sparkles, title: "Premium Hardware Only", desc: "Tier-1 panels, lithium LiFePO4 batteries, and hybrid inverters from globally trusted brands. No grey-market shortcuts." },
  { icon: ShieldCheck, title: "Lifetime Support", desc: "Our relationship doesn't end at handover. Monitoring, maintenance and a team that picks up the phone — for life." },
];

const REVIEWS = [
  {
    name: "Muhammad Amjad",
    initial: "M",
    date: "a month ago",
    text: "I had a great experience with Big Tech Solar Energy. Everything was installed exactly as committed. The installation was completed on time, and the material used was the same as agreed upon. I obtained quotations from three other vendors, and their rates were almost 15% higher than Big Tech Solar. I am very satisfied with both the installation and the after-installation services.",
    color: "#1A73E8",
  },
  {
    name: "Farrukh Khurshed",
    initial: "F",
    date: "3 months ago",
    text: "Highly recommended. Customer support is on next level and Awais is a very nice person to deal and discuss your solar project.",
    color: "#E8710A",
  },
  {
    name: "Muhammad Adnan",
    initial: "M",
    date: "3 months ago",
    text: "I recently had my solar system installed by Big Tech Solar Company, and I am truly impressed with their work. Their team was highly professional, punctual, and very cooperative throughout the entire process. The installation was done neatly and efficiently, and they guided me properly at every step. I highly appreciate their quality of work and excellent customer service.",
    color: "#137333",
  },
  {
    name: "Syed Tahir",
    initial: "S",
    date: "3 months ago",
    text: "I am residing in Saudia and my biggest challenge was to find a reliable company who can install solar system in my absence without compromising the quality. I was lucky enough to find Big Tech Solar (Awais Sb) and they recently installed it perfectly.",
    color: "#9334E8",
  },
  {
    name: "Ali Rizam",
    initial: "A",
    date: "8 months ago",
    text: "From the initial consultation to the final setup, every step was handled with professionalism, transparency, and technical expertise. The system is performing exceptionally well, and I'm already seeing the benefits in terms of energy efficiency and cost savings. Your commitment to quality and customer satisfaction truly sets you apart.",
    color: "#D93025",
  },
  {
    name: "Tanzeel Zulfiqar",
    initial: "T",
    date: "7 months ago",
    text: "Very happy with their work! They installed a hybrid solar setup at my home and the system is working perfectly. Good service, good team, and honest people to deal with.",
    color: "#1A73E8",
  },
];

export default function About() {
  return (
    <SiteLayout
      title="About Us — Founder Muhammad Awais Javed"
      description="Meet Muhammad Awais Javed, founder of Big Tech Solar. Lahore's most trusted solar company — honest consultations, premium hardware, 500+ installations."
    >
      <PageHero
        eyebrow="Our Story"
        title="Powered by Purpose, Built on Trust"
        subtitle="Big Tech Solar is Lahore's most client-first solar company — honest advice, premium hardware, and a team that treats every homeowner like a friend."
        image={IMG.heroTeam}
      />

      {/* Trust badges strip */}
      <section className="bg-solar-gray border-y border-border py-8">
        <div className="container-bts reveal">
          <TrustBadges variant="light" />
        </div>
      </section>

      {/* Founder section */}
      <section className="section-pad bg-background">
        <div className="container-bts grid lg:grid-cols-2 gap-12 items-center">
          <div className="reveal order-2 lg:order-1 relative">
            <div className="rounded-3xl overflow-hidden shadow-elegant aspect-[4/5] bg-solar-gray">
              <img
                src={founderPhoto}
                alt="Muhammad Awais Javed, Founder & CEO of Big Tech Solar"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="hidden md:flex absolute -bottom-6 -right-6 items-center gap-3 bg-white rounded-2xl shadow-card border border-border px-5 py-4">
              <Award className="h-8 w-8 text-solar-orange" />
              <div>
                <p className="label-caps text-solar-text-muted">Founder & CEO</p>
                <p className="font-display text-lg leading-tight">Muhammad Awais Javed</p>
              </div>
            </div>
          </div>

          <div className="reveal order-1 lg:order-2">
            <p className="label-caps text-solar-orange mb-3">Meet the Founder</p>
            <h2 className="font-display text-3xl md:text-5xl leading-tight text-balance">
              Muhammad Awais Javed
            </h2>
            <p className="mt-2 text-lg text-solar-text-muted">Founder & CEO, Big Tech Solar</p>

            <div className="mt-6 space-y-5 text-solar-text leading-relaxed">
              <p>
                Muhammad Awais Javed didn't stumble into solar — he studied his way in. As a young entrepreneur watching Lahore's families struggle with rising bills and unreliable grids, he spent months in technical training, panel-factory research, and on-roof apprenticeships before ever quoting a single client.
              </p>
              <p>
                His belief is simple: every customer — whether their roof fits 3 panels or 300 — deserves the <strong className="text-solar-orange">maximum value their investment can return</strong>. No upselling. No shortcuts. No client treated as "just a job."
              </p>
              <p>
                Today, Awais leads every consultation personally. He treats every client like a friend — and that's why Big Tech Solar gives <strong>free, honest consultations to everyone, whether you hire us or not</strong>. The proof is in our Google reviews.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild className="h-12 px-6 rounded-full bg-solar-orange hover:bg-solar-orange/90 text-white">
                <a href={whatsappLink("Hi Awais, I'd like a free solar consultation.")} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-4 w-4 mr-2" /> Talk to Awais
                </a>
              </Button>
              <Button asChild variant="outline" className="h-12 px-6 rounded-full border-2">
                <Link to="/contact">Visit Our Office</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-pad bg-solar-gray">
        <div className="container-bts">
          <div className="text-center max-w-2xl mx-auto reveal">
            <p className="label-caps text-solar-orange mb-3">What We Stand For</p>
            <h2 className="font-display text-3xl md:text-4xl text-balance">Three Promises We Keep With Every Client</h2>
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {VALUES.map((v) => (
              <div key={v.title} className="reveal rounded-2xl bg-white p-7 shadow-card border border-border">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-solar-orange/10 text-solar-orange">
                  <v.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-xl">{v.title}</h3>
                <p className="mt-2 text-solar-text-muted leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Find Us — Map */}
      <section className="section-pad bg-solar-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-40 pointer-events-none" />
        <div className="container-bts relative grid lg:grid-cols-2 gap-10 items-center">
          <div className="reveal">
            <p className="label-caps text-solar-orange mb-3">Find Us</p>
            <h2 className="font-display text-3xl md:text-4xl text-balance">Visit Our Lahore Office</h2>
            <p className="mt-4 text-white/80 leading-relaxed">
              Drop by for a coffee and a free, no-obligation walkthrough of what solar can do for your home or business.
            </p>
            <div className="mt-6 rounded-2xl bg-white/5 border border-white/10 p-6 backdrop-blur">
              <p className="font-semibold">{CONTACT.brand}</p>
              <p className="text-white/80 mt-1">{CONTACT.address}</p>
              <p className="text-white/60 text-sm mt-2">{CONTACT.hours}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button asChild className="h-11 rounded-full bg-solar-orange hover:bg-solar-orange/90 text-white">
                  <a href={CONTACT.googleBusinessUrl} target="_blank" rel="noreferrer">
                    <Star className="h-4 w-4 mr-2" fill="currentColor" /> Read Reviews on Google
                  </a>
                </Button>
                <Button asChild variant="outline" className="h-11 rounded-full border-2 border-white/60 text-white bg-transparent hover:bg-white hover:text-solar-navy">
                  <a href={CONTACT.mapsLink} target="_blank" rel="noreferrer">
                    <ExternalLink className="h-4 w-4 mr-2" /> Open in Maps
                  </a>
                </Button>
              </div>
            </div>
          </div>
          <div className="reveal rounded-2xl overflow-hidden border border-white/10 shadow-elegant aspect-[4/3]">
            <iframe
              title="Big Tech Solar — Lahore office"
              src={CONTACT.mapsEmbed}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* Google Reviews */}
      <section className="section-pad bg-background">
        <div className="container-bts">
          <div className="text-center max-w-2xl mx-auto reveal">
            <p className="label-caps text-solar-orange mb-3">Google Reviews</p>
            <h2 className="font-display text-3xl md:text-4xl text-balance">What Lahore Says About Us</h2>
            <div className="mt-5 inline-flex items-center gap-3 rounded-full bg-solar-gray border border-border px-5 py-2.5">
              <span className="text-solar-yellow flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4" fill="currentColor" strokeWidth={0} />
                ))}
              </span>
              <span className="font-bold text-solar-text">{CONTACT.googleRating}</span>
              <span className="text-solar-text-muted text-sm">· {CONTACT.googleReviewCount} reviews on Google</span>
            </div>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {REVIEWS.map((r) => (
              <div key={r.name} className="reveal h-full">
                <ReviewCard {...r} />
              </div>
            ))}
          </div>

          <div className="mt-10 text-center reveal">
            <Button asChild className="h-12 px-7 rounded-full bg-solar-navy hover:bg-solar-navy/90 text-white">
              <a href={CONTACT.googleBusinessUrl} target="_blank" rel="noreferrer">
                See All Reviews on Google <ExternalLink className="h-4 w-4 ml-2" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <CTASection
        title="Ready for an Honest Solar Consultation?"
        subtitle="No pressure. No upsell. Just real numbers for your roof — free, whether you hire us or not."
        variant="navy"
      />
    </SiteLayout>
  );
}