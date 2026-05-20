import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ProjectCard } from "./ProjectCard";
import { PROJECTS } from "@/data/projects";

export function ProjectsHomeSection() {
  const featured = PROJECTS.slice(0, 6);
  return (
    <section className="section-pad bg-solar-navy text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-mesh opacity-40 animate-mesh-drift" aria-hidden />
      <div className="container-bts relative">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="reveal max-w-2xl">
            <p className="label-caps text-solar-orange mb-3">Our Installations</p>
            <h2 className="font-display text-3xl md:text-5xl leading-tight text-balance">
              Real Systems. Real Savings. Real Lahore.
            </h2>
            <p className="mt-4 text-white/80 text-lg">
              Every project below is a real Big Tech Solar installation — with real numbers.
            </p>
          </div>
          <Link
            to="/projects"
            className="reveal inline-flex items-center gap-2 text-solar-orange font-semibold hover:gap-3 transition-all whitespace-nowrap"
          >
            View All Projects <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <div key={p.id} className="reveal">
              <ProjectCard p={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}