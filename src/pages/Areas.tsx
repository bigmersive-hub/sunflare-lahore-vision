import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { CTASection } from "@/components/site/CTASection";
import { AREAS } from "@/data/areas";
import { IMG } from "@/lib/images";
import lahoreMap from "@/assets/areas/lahore-map.jpg";

const Areas = () => {
  return (
    <SiteLayout
      title="Areas We Serve in Lahore | Big Tech Solar"
      description="Big Tech Solar installs premium solar systems across Lahore — DHA, Gulberg, Johar Town, Bahria Town, Model Town, Askari, Wapda Town, Garden Town, Valencia and Lake City."
    >
      <PageHero
        eyebrow="Areas We Serve"
        title="Solar Installation Across Lahore"
        subtitle="From DHA to Lake City — 600+ installations and counting in Pakistan's solar capital."
        image={IMG.heroCity}
      />

      <section className="section-pad bg-background">
        <div className="container-bts">
          <div className="reveal max-w-3xl mx-auto text-center mb-12">
            <div className="rounded-2xl overflow-hidden shadow-card border border-border mb-8">
              <img src={lahoreMap} alt="Stylized map of Lahore showing neighbourhoods served by Big Tech Solar" loading="lazy" className="w-full h-auto" />
            </div>
            <p className="text-solar-text-muted text-lg">
              Pick your neighbourhood for area-specific pricing, load shedding data and recent installations.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {AREAS.map((a) => (
              <Link
                key={a.slug}
                to={`/${a.slug}`}
                className="reveal group rounded-2xl bg-white p-6 shadow-card border border-border hover:-translate-y-1 hover:shadow-elegant transition-all"
              >
                <div className="flex items-start gap-3">
                  <span className="h-10 w-10 rounded-lg bg-solar-orange/10 text-solar-orange flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div className="flex-1">
                    <h3 className="font-display text-xl">{a.name}</h3>
                    <p className="text-sm text-solar-text-muted mt-0.5">{a.installations}+ installations · ~{a.loadSheddingHours}hrs load shedding</p>
                  </div>
                </div>
                <div className="mt-5 pt-4 border-t border-border grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-solar-text-muted">Avg Saving</p>
                    <p className="font-semibold">Rs. {a.avgSavingPkr.toLocaleString("en-PK")}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-solar-text-muted">Capacity</p>
                    <p className="font-semibold">{a.totalCapacity}</p>
                  </div>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-solar-orange font-semibold group-hover:gap-2.5 transition-all">
                  View Solar Options <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Don't see your area?"
        subtitle="We serve all of Lahore. Tell us where you are and we'll send a team out for a free site survey."
      />
    </SiteLayout>
  );
};

export default Areas;