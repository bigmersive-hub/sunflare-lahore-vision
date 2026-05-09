import { Star } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const items = [
  {
    quote:
      "Big Tech Solar designed a 10kW system for our DHA home and handled LESCO net metering end-to-end. Our WAPDA bill dropped from Rs. 38,000 to under Rs. 4,000. Truly professional team.",
    name: "Asad Mahmood",
    area: "DHA Phase 6, Lahore",
  },
  {
    quote:
      "Load shedding used to ruin our evenings. With the LiFePO4 battery they installed, the lights never even flicker. No noise, no fuel — just power.",
    name: "Sana Iqbal",
    area: "Gulberg, Lahore",
  },
  {
    quote:
      "Quoted, installed and commissioned in three weeks. Workmanship was clean and the monitoring app shows me exactly how much we're saving every day.",
    name: "Bilal Rauf",
    area: "Johar Town, Lahore",
  },
];

export function Testimonials() {
  return (
    <section className="section-pad bg-background">
      <div className="container-bts">
        <SectionHeader eyebrow="Customer Stories" title="What Lahore Says About Us" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((t, i) => (
            <figure
              key={i}
              className="reveal rounded-2xl bg-white border border-border p-6 md:p-7 shadow-card hover:-translate-y-1 hover:shadow-elegant transition-all"
            >
              <div className="flex gap-0.5 text-solar-orange mb-3">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="text-solar-text leading-relaxed">"{t.quote}"</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <div
                  aria-hidden
                  className="h-11 w-11 rounded-full bg-gradient-to-br from-solar-orange to-primary text-white flex items-center justify-center font-semibold"
                >
                  {t.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                </div>
                <div>
                  <p className="font-semibold text-solar-text">{t.name}</p>
                  <p className="text-xs text-solar-text-muted">{t.area}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}