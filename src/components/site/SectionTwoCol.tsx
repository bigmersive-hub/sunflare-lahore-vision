import { cn } from "@/lib/utils";

interface SectionTwoColProps {
  eyebrow?: string;
  title: string;
  body?: React.ReactNode;
  bullets?: string[];
  image: string;
  imageAlt?: string;
  reverse?: boolean;
  bg?: "white" | "gray" | "navy";
  cta?: React.ReactNode;
  specs?: { label: string; value: string }[];
}

export function SectionTwoCol({
  eyebrow,
  title,
  body,
  bullets,
  image,
  imageAlt = "",
  reverse = false,
  bg = "white",
  cta,
  specs,
}: SectionTwoColProps) {
  const bgCls = {
    white: "bg-background text-solar-text",
    gray: "bg-solar-gray text-solar-text",
    navy: "bg-solar-navy text-white",
  }[bg];

  const subTextCls = bg === "navy" ? "text-white/80" : "text-solar-text-muted";
  const eyebrowCls = "label-caps text-solar-orange";

  return (
    <section className={cn("section-pad", bgCls)}>
      <div className="container-bts">
        <div className={cn("grid gap-10 md:gap-16 md:grid-cols-2 items-center")}>
          <div className={cn("reveal", reverse && "md:order-2")}>
            <div className="relative rounded-2xl overflow-hidden shadow-card aspect-[4/3]">
              <img src={image} alt={imageAlt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
          </div>
          <div className={cn("reveal", reverse && "md:order-1")}>
            {eyebrow && <p className={cn(eyebrowCls, "mb-3")}>{eyebrow}</p>}
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl leading-tight text-balance">{title}</h2>
            {body && (
              <div className={cn("mt-5 text-base md:text-lg leading-relaxed", subTextCls)}>{body}</div>
            )}
            {bullets && bullets.length > 0 && (
              <ul className="mt-6 space-y-3">
                {bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-solar-orange shadow-glow" />
                    <span className={subTextCls}>{b}</span>
                  </li>
                ))}
              </ul>
            )}
            {specs && specs.length > 0 && (
              <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3">
                {specs.map((s) => (
                  <div key={s.label} className={cn("border-l-2 border-solar-orange pl-3")}>
                    <p className={cn("text-xs uppercase tracking-wider", subTextCls)}>{s.label}</p>
                    <p className="font-semibold">{s.value}</p>
                  </div>
                ))}
              </div>
            )}
            {cta && <div className="mt-7">{cta}</div>}
          </div>
        </div>
      </div>
    </section>
  );
}