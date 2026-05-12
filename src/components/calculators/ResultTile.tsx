import { cn } from "@/lib/utils";

interface Props {
  label: string;
  value: string;
  caption?: string;
  highlight?: boolean;
}
export function ResultTile({ label, value, caption, highlight }: Props) {
  return (
    <div
      className={cn(
        "rounded-2xl p-5 border",
        highlight
          ? "bg-gradient-to-br from-solar-orange to-solar-orange/80 text-white border-transparent shadow-glow"
          : "bg-white border-border shadow-card"
      )}
    >
      <p className={cn("label-caps mb-2", highlight ? "text-white/90" : "text-solar-orange")}>{label}</p>
      <p className={cn("font-display text-2xl md:text-3xl leading-tight", highlight ? "text-white" : "text-solar-navy")}>
        {value}
      </p>
      {caption && (
        <p className={cn("text-xs mt-2", highlight ? "text-white/85" : "text-solar-text-muted")}>{caption}</p>
      )}
    </div>
  );
}