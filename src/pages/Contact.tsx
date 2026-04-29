import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { LeadForm } from "@/components/site/LeadForm";
import { CTASection } from "@/components/site/CTASection";
import { CONTACT, mailLink, telLink, whatsappLink } from "@/lib/contact";
import { IMG } from "@/lib/images";
import { Button } from "@/components/ui/button";

export default function Contact() {
  return (
    <SiteLayout
      title="Contact Us"
      description="Talk to Big Tech Solar — Lahore's premier solar company. Call, WhatsApp, email, or visit our office at 96-M LDA Avenue One, Raiwind Road."
    >
      <PageHero
        eyebrow="We're Here to Help"
        title="Let's Power Your Future"
        subtitle="Big Tech Solar is committed to supporting every customer. Reach out and a member of our team will respond within 2 hours."
        image={IMG.heroOffice}
      />

      <section className="section-pad bg-background">
        <div className="container-bts grid lg:grid-cols-2 gap-10">
          <div className="reveal">
            <p className="label-caps text-solar-orange mb-3">Get a Quote</p>
            <h2 className="font-display text-3xl md:text-4xl mb-6">Find Your Custom Solar Solution</h2>
            <LeadForm variant="full" ctaLabel="Start Your Quote" />
          </div>

          <div className="reveal space-y-6">
            <div className="rounded-2xl bg-solar-gray p-6 md:p-8 border border-border">
              <h3 className="font-display text-2xl mb-5">Reach Us Directly</h3>
              <ul className="space-y-4 text-solar-text">
                <li className="flex items-start gap-3">
                  <span className="h-10 w-10 rounded-lg bg-solar-orange/15 text-solar-orange flex items-center justify-center shrink-0"><Phone className="h-5 w-5" /></span>
                  <div><p className="text-xs label-caps text-solar-text-muted">Phone</p><a href={telLink} className="font-semibold hover:text-solar-orange">{CONTACT.phoneDisplay}</a></div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="h-10 w-10 rounded-lg bg-[#25D366]/15 text-[#25D366] flex items-center justify-center shrink-0"><MessageCircle className="h-5 w-5" /></span>
                  <div><p className="text-xs label-caps text-solar-text-muted">WhatsApp</p><a href={whatsappLink("Hi Big Tech Solar!")} target="_blank" rel="noreferrer" className="font-semibold hover:text-solar-orange">{CONTACT.phoneDisplay}</a></div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="h-10 w-10 rounded-lg bg-solar-orange/15 text-solar-orange flex items-center justify-center shrink-0"><Mail className="h-5 w-5" /></span>
                  <div><p className="text-xs label-caps text-solar-text-muted">Email</p><a href={mailLink} className="font-semibold hover:text-solar-orange">{CONTACT.email}</a></div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="h-10 w-10 rounded-lg bg-solar-orange/15 text-solar-orange flex items-center justify-center shrink-0"><MapPin className="h-5 w-5" /></span>
                  <div><p className="text-xs label-caps text-solar-text-muted">Office</p><p className="font-semibold">{CONTACT.address}</p><p className="text-sm text-solar-text-muted mt-1">{CONTACT.hours}</p></div>
                </li>
              </ul>
              <Button asChild className="mt-6 w-full bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full h-12">
                <a href={whatsappLink("Hi Big Tech Solar, I'd like a free solar quote.")} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-4 w-4 mr-2" /> Chat on WhatsApp
                </a>
              </Button>
            </div>
            <div className="rounded-2xl overflow-hidden border border-border shadow-card aspect-[16/10]">
              <iframe title="Big Tech Solar office location" src={CONTACT.mapsEmbed} className="w-full h-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
        </div>
      </section>

      <CTASection title="Ready to Go Solar?" subtitle="Get a free, no-obligation quote tailored to your home or business." variant="navy" />
    </SiteLayout>
  );
}