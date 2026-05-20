import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface HeroSlide {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image: string;
}

interface HeroProps {
  slides?: HeroSlide[];
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  image?: string;
  primaryCta?: { label: string; onClick?: () => void; href?: string };
  secondaryCta?: { label: string; onClick?: () => void; href?: string };
  height?: "tall" | "default" | "short";
}

export function Hero({
  slides,
  eyebrow,
  title,
  subtitle,
  image,
  primaryCta,
  secondaryCta,
  height = "default",
}: HeroProps) {
  const data: HeroSlide[] = slides && slides.length > 0
    ? slides
    : [{ eyebrow, title: title ?? "", subtitle, image: image ?? "" }];

  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (data.length <= 1) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % data.length), 6500);
    return () => clearInterval(t);
  }, [data.length]);

  const heights = {
    short: "min-h-[60vh] md:min-h-[55vh]",
    default: "min-h-[80vh] md:min-h-[85vh]",
    tall: "min-h-[90vh] md:min-h-[95vh]",
  } as const;

  return (
    <section className={cn("relative w-full overflow-hidden bg-solar-navy", heights[height])}>
      {/* Slides */}
      {data.map((slide, i) => (
        <div
          key={i}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000",
            i === idx ? "opacity-100" : "opacity-0"
          )}
        >
          {slide.image && (
            <img
              src={slide.image}
              alt=""
              {...(i === 0
                ? { fetchPriority: "high" as const, loading: "eager" as const, decoding: "async" as const }
                : { loading: "lazy" as const, decoding: "async" as const })}
              className="absolute inset-0 h-full w-full object-cover scale-105 motion-safe:animate-[mesh-drift_22s_ease-in-out_infinite]"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-solar-navy via-solar-navy/70 to-solar-navy/30" />
          <div className="absolute inset-0 bg-mesh opacity-60 mix-blend-screen pointer-events-none animate-mesh-drift" />
        </div>
      ))}

      {/* Content */}
      <div className="relative container-bts h-full flex items-end pb-16 md:pb-24 pt-32 md:pt-40">
        <div className="max-w-3xl">
          {data[idx].eyebrow && (
            <p className="label-caps text-solar-orange mb-4 reveal in-view text-white">{data[idx].eyebrow}</p>
          )}
          <h1 className="font-display text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-balance">
            {data[idx].title}
          </h1>
          {data[idx].subtitle && (
            <p className="mt-5 text-white/85 text-lg md:text-xl max-w-2xl">{data[idx].subtitle}</p>
          )}
          {(primaryCta || secondaryCta) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {primaryCta && (
                <Button
                  asChild={!!primaryCta.href}
                  onClick={primaryCta.onClick}
                  className="bg-solar-orange hover:bg-solar-orange/90 text-white font-semibold rounded-full h-12 px-7 shadow-glow animate-glow-pulse"
                >
                  {primaryCta.href ? <a href={primaryCta.href}>{primaryCta.label}</a> : <span>{primaryCta.label} <ArrowRight className="h-4 w-4 ml-2 inline" /></span>}
                </Button>
              )}
              {secondaryCta && (
                <Button
                  asChild={!!secondaryCta.href}
                  onClick={secondaryCta.onClick}
                  variant="outline"
                  className="bg-transparent border-2 border-white/70 text-white hover:bg-white hover:text-solar-navy rounded-full h-12 px-7 font-semibold"
                >
                  {secondaryCta.href ? <a href={secondaryCta.href}>{secondaryCta.label}</a> : <span>{secondaryCta.label}</span>}
                </Button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Slide indicators */}
      {data.length > 1 && (
        <div className="absolute bottom-6 right-6 flex gap-2 z-10">
          {data.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              aria-label={`Slide ${i + 1}`}
              className={cn(
                "h-1.5 rounded-full transition-all",
                i === idx ? "w-10 bg-solar-orange" : "w-5 bg-white/40 hover:bg-white/70"
              )}
            />
          ))}
        </div>
      )}
    </section>
  );
}