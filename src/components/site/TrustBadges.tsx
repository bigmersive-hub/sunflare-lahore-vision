import { Star, Home, ShieldCheck, Handshake } from "lucide-react";
import { cn } from "@/lib/utils";

const BADGES = [
  { icon: Star, label: "Highly Rated on Google" },
  { icon: Home, label: "500+ Lahore Installations" },
  { icon: ShieldCheck, label: "Trusted & Certified" },
  { icon: Handshake, label: "Friend-First Consultation" },
];

interface Props {
  variant?: "light" | "dark" | "compact";
  className?: string;
}

export function TrustBadges({ variant = "light", className }: Props) {
  const isDark = variant === "dark" || variant === "compact";
  const compact = variant === "compact";
  return (
    <ul
      className={cn(
        "flex flex-wrap items-center gap-2 md:gap-3 justify-center",
        className
      )}
    >
      {BADGES.map(({ icon: Icon, label }) => (
        <li
          key={label}
          className={cn(
            "inline-flex items-center gap-2 rounded-full border font-semibold",
            compact ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm",
            isDark
              ? "bg-white/5 border-white/15 text-white/90 backdrop-blur"
              : "bg-white border-border text-solar-text shadow-card"
          )}
        >
          <Icon
            className={cn(
              compact ? "h-3.5 w-3.5" : "h-4 w-4",
              "text-solar-orange"
            )}
            fill={Icon === Star ? "currentColor" : "none"}
          />
          <span>{label}</span>
        </li>
      ))}
    </ul>
  );
}