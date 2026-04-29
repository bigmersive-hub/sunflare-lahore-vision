import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  onDark?: boolean;
  className?: string;
}

export function SectionHeader({ eyebrow, title, subtitle, align = "center", onDark = false, className }: SectionHeaderProps) {
  return (
    <div className={cn(align === "center" ? "text-center mx-auto max-w-3xl" : "text-left max-w-3xl", "reveal", className)}>
      {eyebrow && <p className="label-caps text-solar-orange mb-3">{eyebrow}</p>}
      <h2 className={cn("font-display text-3xl md:text-4xl lg:text-5xl leading-tight text-balance", onDark && "text-white")}>{title}</h2>
      {subtitle && (
        <p className={cn("mt-4 text-lg", onDark ? "text-white/80" : "text-solar-text-muted")}>{subtitle}</p>
      )}
    </div>
  );
}