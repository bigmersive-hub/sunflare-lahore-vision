import { useMemo, useState } from "react";
import { MessageCircle } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { ProjectCard } from "@/components/site/ProjectCard";
import { PROJECTS, PROJECT_FILTERS, type ProjectCategory } from "@/data/projects";
import { IMG } from "@/lib/images";
import { CONTACT } from "@/lib/contact";

type Filter = "All" | ProjectCategory;

const STATS = [
  { value: "500+", label: "Homes & Businesses Powered" },
  { value: "Rs. 12 Cr+", label: "Saved Per Month Combined" },
  { value: "8 MW+", label: "Total Capacity Installed" },
];

const Projects = () => {
  const [filter, setFilter] = useState<Filter>("All");

  const filtered = useMemo(
    () => (filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(filter))),
    [filter]
  );

  const waUrl = `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    "Hi Big Tech Solar — I'd like to share my installation!"
  )}`;

  return (
    <SiteLayout
      title="Our Solar Installations in Lahore | Big Tech Solar"
      description="Browse 500+ real Big Tech Solar installations across Lahore — DHA, Gulberg, Johar Town and more. Real systems, real savings, real numbers."
    >
      <PageHero
        eyebrow="Our Work"
        title="500+ Installations Across Lahore"
        subtitle="Real systems we've installed, with real before-and-after savings."
        image={IMG.heroCity}
      />

      {/* Stat badges */}
      <section className="bg-background border-b border-border">
        <div className="container-bts py-10 grid sm:grid-cols-3 gap-6">
          {STATS.map((s) => (
            <div key={s.label} className="reveal rounded-xl border border-border bg-white shadow-card p-5 text-center">
              <p className="font-display text-2xl md:text-3xl text-solar-orange">{s.value}</p>
              <p className="mt-1 text-sm text-solar-text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Filter bar */}
      <section className="bg-background sticky top-16 z-30 border-b border-border">
        <div className="container-bts py-4">
          <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-1 px-1">
            {PROJECT_FILTERS.map((f) => {
              const active = f === filter;
              return (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold border transition-all ${
                    active
                      ? "bg-solar-orange border-solar-orange text-white shadow-glow"
                      : "bg-white border-border text-foreground hover:border-solar-orange hover:text-solar-orange"
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="section-pad bg-background">
        <div className="container-bts">
          <div key={filter} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 animate-fade-in">
            {filtered.map((p) => (
              <ProjectCard key={p.id} p={p} />
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-solar-text-muted py-12">No projects in this category yet.</p>
          )}

          <div className="mt-14 text-center">
            <p className="text-solar-text-muted">
              Have a project you'd like to share?{" "}
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-solar-orange font-semibold hover:gap-2 transition-all"
              >
                <MessageCircle className="h-4 w-4" /> Tag us on WhatsApp →
              </a>
            </p>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default Projects;