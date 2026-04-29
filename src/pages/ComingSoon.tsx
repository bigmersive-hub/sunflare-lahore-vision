import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { CTASection } from "@/components/site/CTASection";
import { IMG } from "@/lib/images";

interface Props { title: string; eyebrow?: string; subtitle?: string; image?: string; }

export default function ComingSoon({ title, eyebrow, subtitle, image }: Props) {
  return (
    <SiteLayout title={title} description={subtitle}>
      <PageHero
        eyebrow={eyebrow ?? "Big Tech Solar"}
        title={title}
        subtitle={subtitle ?? "This page is being prepared. Meanwhile, get a free quote or chat with our Lahore team on WhatsApp."}
        image={image ?? IMG.heroRooftop}
      />
      <section className="section-pad bg-background">
        <div className="container-bts max-w-3xl text-center reveal">
          <p className="label-caps text-solar-orange mb-3">Coming Soon</p>
          <h2 className="font-display text-3xl md:text-4xl">Detailed content for this page is on the way.</h2>
          <p className="mt-4 text-solar-text-muted text-lg">
            Our team is putting the finishing touches on this section. In the meantime, request a free quote and we'll respond within 2 hours.
          </p>
        </div>
      </section>
      <CTASection title="Ready to Go Solar in Lahore?" subtitle="500+ installations · AEDB-certified · LESCO net metering handled." />
    </SiteLayout>
  );
}