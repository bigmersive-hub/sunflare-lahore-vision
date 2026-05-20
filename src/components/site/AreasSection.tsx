import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { AREAS } from "@/data/areas";
import lahoreMap from "@/assets/areas/lahore-map.jpg";

export function AreasSection() {
  return (
    <section className="section-pad bg-background">
      <div className="container-bts">
        <SectionHeader
          eyebrow="Areas We Serve"
          title="Solar Installation Across Lahore"
          subtitle="From DHA to Lake City — pick your neighbourhood for local pricing, load shedding info and project galleries."
        />
        <div className="mt-12 grid lg:grid-cols-5 gap-8 items-center">
          <div className="reveal lg:col-span-2 rounded-2xl overflow-hidden shadow-card border border-border">
            <img src={lahoreMap} alt="Stylized illustrated map of Lahore showing Big Tech Solar service areas" loading="lazy" className="w-full h-auto" />
          </div>
          <div className="lg:col-span-3">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 reveal">
              {AREAS.map((a) => (
                <Link
                  key={a.slug}
                  to={`/${a.slug}`}
                  className="group rounded-xl bg-white border border-border hover:border-solar-orange hover:shadow-card p-4 transition-all text-center"
                >
                  <p className="font-display text-base group-hover:text-solar-orange transition-colors">{a.name}</p>
                  <p className="text-xs text-solar-text-muted mt-1">{a.installations}+ installs</p>
                </Link>
              ))}
            </div>
            <Link to="/areas" className="mt-6 inline-flex items-center gap-2 text-solar-orange font-semibold hover:gap-3 transition-all">
              View all areas we serve <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}