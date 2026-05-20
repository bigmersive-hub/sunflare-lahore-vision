import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import { AREAS } from "@/data/areas";
import lahoreMap from "@/assets/areas/lahore-map.jpg";

// Approximate positions on the stylized Lahore map (percent of width/height).
// Tweak these to align with the actual artwork.
const POS: Record<string, { x: number; y: number }> = {
  "solar-dha-lahore": { x: 72, y: 70 },
  "solar-gulberg-lahore": { x: 52, y: 50 },
  "solar-johar-town-lahore": { x: 32, y: 58 },
  "solar-bahria-town-lahore": { x: 18, y: 86 },
  "solar-model-town-lahore": { x: 46, y: 66 },
  "solar-askari-lahore": { x: 66, y: 56 },
  "solar-wapda-town-lahore": { x: 30, y: 74 },
  "solar-garden-town-lahore": { x: 44, y: 50 },
  "solar-valencia-town-lahore": { x: 22, y: 78 },
  "solar-lake-city-lahore": { x: 84, y: 80 },
};

export function InteractiveLahoreMap({ className = "" }: { className?: string }) {
  const [active, setActive] = useState<string | null>(null);
  const activeArea = AREAS.find((a) => a.slug === active) ?? null;

  return (
    <div className={`relative rounded-2xl overflow-hidden shadow-card border border-border bg-white ${className}`}>
      <img
        src={lahoreMap}
        alt="Interactive map of Lahore showing Big Tech Solar service areas"
        className="w-full h-auto block select-none"
        loading="lazy"
        draggable={false}
      />

      {AREAS.map((a) => {
        const p = POS[a.slug];
        if (!p) return null;
        const isActive = active === a.slug;
        return (
          <button
            key={a.slug}
            type="button"
            onMouseEnter={() => setActive(a.slug)}
            onFocus={() => setActive(a.slug)}
            onClick={() => setActive(a.slug)}
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-full focus:outline-none focus-visible:ring-2 focus-visible:ring-solar-orange rounded-full"
            aria-label={`Show details for ${a.name}`}
          >
            <span
              className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold shadow-md transition-all ${
                isActive
                  ? "bg-solar-orange text-white scale-110"
                  : "bg-white text-foreground hover:bg-solar-orange hover:text-white"
              }`}
            >
              <MapPin className="h-3 w-3" /> {a.shortName}
            </span>
            <span
              className={`block mx-auto h-2 w-2 rounded-full mt-0.5 ${
                isActive ? "bg-solar-orange" : "bg-solar-orange/70"
              }`}
            />
          </button>
        );
      })}

      {activeArea && (
        <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-white/95 backdrop-blur border border-border p-4 shadow-elegant">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h4 className="font-display text-lg leading-tight truncate">{activeArea.name}</h4>
              <p className="text-xs text-solar-text-muted mt-0.5">
                {activeArea.installations}+ installs · ~{activeArea.loadSheddingHours}hrs load shedding · Save ~Rs.{" "}
                {activeArea.avgSavingPkr.toLocaleString("en-PK")}/mo
              </p>
            </div>
            <Link
              to={`/${activeArea.slug}`}
              className="inline-flex items-center gap-1.5 text-solar-orange font-semibold text-sm whitespace-nowrap hover:gap-2 transition-all"
            >
              View <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}