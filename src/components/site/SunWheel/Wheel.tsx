import { useEffect, useRef, useState } from "react";
import { SUN_WHEEL_PRIZES } from "@/data/sunWheelPrizes";

type Props = {
  /** Index of winning segment. When this changes from null → number, wheel animates. */
  targetIndex: number | null;
  onSpinEnd?: () => void;
  size?: number;
};

const COLORS = ["#FF6B2C", "#0A1628"]; // alternating navy + orange

function polar(cx: number, cy: number, r: number, deg: number) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}
function arcPath(cx: number, cy: number, r: number, startDeg: number, endDeg: number) {
  const start = polar(cx, cy, r, endDeg);
  const end = polar(cx, cy, r, startDeg);
  const large = endDeg - startDeg <= 180 ? 0 : 1;
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${large} 0 ${end.x} ${end.y} Z`;
}

export function Wheel({ targetIndex, onSpinEnd, size = 320 }: Props) {
  const [rotation, setRotation] = useState(0);
  const lastTarget = useRef<number | null>(null);

  useEffect(() => {
    if (targetIndex === null || targetIndex === lastTarget.current) return;
    lastTarget.current = targetIndex;

    const n = SUN_WHEEL_PRIZES.length;
    const seg = 360 / n;
    // Pointer is at top (0deg). Segment i is centered at i*seg + seg/2 (clockwise from top).
    // We want segment center under pointer ⇒ rotate by -(center) + multiples of 360 for animation.
    const segCenter = targetIndex * seg + seg / 2;
    const fullSpins = 6;
    const finalDeg = fullSpins * 360 + (360 - segCenter);
    setRotation(finalDeg);

    const t = window.setTimeout(() => onSpinEnd?.(), 4200);
    return () => window.clearTimeout(t);
  }, [targetIndex, onSpinEnd]);

  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 4;
  const n = SUN_WHEEL_PRIZES.length;
  const seg = 360 / n;

  return (
    <div className="relative inline-block" style={{ width: size, height: size }}>
      {/* Glow */}
      <div
        aria-hidden
        className="absolute inset-0 rounded-full blur-2xl opacity-40"
        style={{ background: "radial-gradient(circle, #FF6B2C 0%, transparent 70%)" }}
      />
      {/* Pointer */}
      <div
        aria-hidden
        className="absolute left-1/2 -top-1 z-10 -translate-x-1/2"
        style={{
          width: 0, height: 0,
          borderLeft: "14px solid transparent",
          borderRight: "14px solid transparent",
          borderTop: "22px solid #FFD166",
          filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.5))",
        }}
      />
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="relative drop-shadow-[0_8px_30px_rgba(0,0,0,0.4)]"
        style={{
          transform: `rotate(${rotation}deg)`,
          transition: targetIndex !== null ? "transform 4s cubic-bezier(0.17, 0.67, 0.21, 0.99)" : "none",
        }}
      >
        <circle cx={cx} cy={cy} r={r + 3} fill="#FFD166" />
        {SUN_WHEEL_PRIZES.map((p, i) => {
          const start = i * seg;
          const end = start + seg;
          const mid = start + seg / 2;
          const labelPt = polar(cx, cy, r * 0.62, mid);
          return (
            <g key={p.key}>
              <path d={arcPath(cx, cy, r, start, end)} fill={COLORS[i % 2]} stroke="#FFD166" strokeWidth={2} />
              <g transform={`translate(${labelPt.x}, ${labelPt.y}) rotate(${mid})`}>
                <text
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="#fff"
                  fontSize={size < 280 ? 9 : 11}
                  fontWeight={700}
                  style={{ fontFamily: "system-ui, sans-serif" }}
                >
                  <tspan x={0} dy={-6}>{p.emoji}</tspan>
                  <tspan x={0} dy={14}>{p.short.length > 16 ? p.short.slice(0, 16) + "…" : p.short}</tspan>
                </text>
              </g>
            </g>
          );
        })}
        {/* Hub */}
        <circle cx={cx} cy={cy} r={size * 0.08} fill="#FFD166" stroke="#FF6B2C" strokeWidth={3} />
        <circle cx={cx} cy={cy} r={size * 0.04} fill="#FF6B2C" />
      </svg>
    </div>
  );
}