import { Battery, Sun, Wallet } from "lucide-react";
import { useCountUp } from "@/hooks/useCountUp";
import type { Project } from "@/data/projects";

function fmt(n: number) {
  return n.toLocaleString("en-PK");
}

export function ProjectCard({ p }: { p: Project }) {
  const before = useCountUp(p.beforePkr, 1400);
  const after = useCountUp(p.afterPkr, 1400);

  return (
    <article className="group rounded-2xl overflow-hidden bg-white border border-border shadow-card hover:-translate-y-1 hover:shadow-elegant transition-all duration-300 flex flex-col">
      <div className="relative aspect-[4/3] bg-solar-gray overflow-hidden">
        <img
          src={p.image}
          alt={`Big Tech Solar installation in ${p.area}, Lahore`}
          loading="lazy"
          width={1280}
          height={960}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 inline-flex items-center rounded-md bg-solar-orange text-white text-[11px] font-bold tracking-wider px-2.5 py-1 shadow-md">
          {p.badge}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-display text-xl leading-tight">{p.area}</h3>
        <p className="text-sm text-solar-text-muted mt-0.5">{p.systemLabel}</p>

        <div className="my-4 border-t border-border" />

        <ul className="space-y-2.5 text-sm">
          <li className="flex items-start gap-2.5">
            <Battery className="h-4 w-4 mt-0.5 text-solar-orange flex-shrink-0" />
            <span className="text-solar-text-muted">Battery Backup:</span>
            <span className="ml-auto font-semibold">
              {p.backupHours > 0 ? `${p.backupHours} hours` : "Grid-tied"}
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <Sun className="h-4 w-4 mt-0.5 text-solar-orange flex-shrink-0" />
            <span className="text-solar-text-muted">Panels:</span>
            <span className="ml-auto font-semibold text-right">{p.panels}</span>
          </li>
          <li className="flex items-start gap-2.5">
            <Wallet className="h-4 w-4 mt-0.5 text-solar-orange flex-shrink-0" />
            <span className="text-solar-text-muted">Monthly Saving:</span>
            <span className="ml-auto font-semibold text-green-700">
              Rs. {fmt(p.beforePkr - p.afterPkr)}
            </span>
          </li>
        </ul>

        <div className="mt-4 rounded-lg bg-solar-gray/60 p-3 space-y-1">
          <p className="text-xs">
            <span className="text-solar-text-muted">Was paying: </span>
            <span ref={before.ref} className="line-through text-red-600 font-semibold tabular-nums">
              Rs. {fmt(before.value)}/month
            </span>
          </p>
          <p className="text-sm">
            <span className="text-solar-text-muted">Now paying: </span>
            <span ref={after.ref} className="text-green-700 font-bold tabular-nums">
              Rs. {fmt(after.value)}/month
            </span>
          </p>
        </div>

        <p className="mt-3 text-xs text-solar-text-muted">Installed: {p.installed}</p>
      </div>
    </article>
  );
}