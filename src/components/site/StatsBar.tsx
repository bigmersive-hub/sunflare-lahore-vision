import { useCountUp } from "@/hooks/useCountUp";

export interface Stat {
  value: number;
  suffix?: string;
  label: string;
}

export function StatsBar({ stats }: { stats: Stat[] }) {
  return (
    <section className="bg-gradient-orange py-12 md:py-16">
      <div className="container-bts">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-white text-center">
          {stats.map((s, i) => (
            <StatItem key={i} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatItem({ value, suffix, label }: Stat) {
  const { value: animated, ref } = useCountUp(value);
  return (
    <div className="reveal">
      <p className="font-display text-4xl md:text-5xl font-bold leading-none">
        <span ref={ref}>{animated.toLocaleString()}</span>
        {suffix && <span>{suffix}</span>}
      </p>
      <p className="mt-2 text-sm md:text-base font-semibold tracking-wide opacity-95">{label}</p>
    </div>
  );
}