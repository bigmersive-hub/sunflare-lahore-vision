import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

// Lahore monthly WAPDA revenue estimate: Rs. 28B / 30d / 24h / 60m / 60s ≈ Rs. 10,802/sec
const PKR_PER_TICK = 1080; // 100ms tick → ~Rs. 10,800/sec
const TICK_MS = 100;

function formatPakistani(n: number): string {
  const s = Math.floor(n).toString();
  if (s.length <= 3) return s;
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3);
  return rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + last3;
}

export function WapdaWasteCounter() {
  const [amount, setAmount] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setAmount((a) => a + PKR_PER_TICK);
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      className="relative w-full py-16 md:py-24 overflow-hidden"
      style={{ backgroundColor: "#0A1628" }}
      aria-label="Live WAPDA waste counter"
    >
      {/* Ambient amber glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full blur-3xl opacity-30"
        style={{ background: "radial-gradient(circle, #FF6B2C 0%, transparent 70%)" }}
      />

      <div className="container-bts relative text-center text-white">
        <p className="label-caps text-solar-orange mb-4">Live Counter</p>
        <h2 className="font-display text-2xl md:text-4xl leading-tight text-balance">
          Lahore is paying WAPDA right now...
        </h2>

        <div
          className="mt-8 font-display font-bold tabular-nums tracking-tight text-[36px] md:text-[64px] leading-none"
          style={{
            color: "#FF6B2C",
            textShadow:
              "0 0 24px rgba(255,107,44,0.45), 0 0 60px rgba(255,107,44,0.25)",
            animation: "wapda-glow 2.4s ease-in-out infinite",
          }}
          aria-live="polite"
        >
          Rs. {formatPakistani(amount)}
        </div>

        <p className="mt-6 text-white/80 text-base md:text-lg italic">
          ...while the sun shines for free
        </p>

        <p className="mt-10 max-w-2xl mx-auto text-white/85 text-base md:text-lg">
          Your solar system pays for itself in 3–4 years. After that, every rupee
          WAPDA charges you — you keep.
        </p>

        <Link
          to="/calculators"
          className="mt-8 inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-solar-orange hover:bg-solar-orange/90 text-white font-semibold px-7 py-3.5 shadow-glow hover:gap-3 transition-all"
        >
          Calculate My Savings <ArrowRight className="h-5 w-5" />
        </Link>
      </div>

      <style>{`
        @keyframes wapda-glow {
          0%, 100% { text-shadow: 0 0 18px rgba(255,107,44,0.35), 0 0 50px rgba(255,107,44,0.18); }
          50%      { text-shadow: 0 0 30px rgba(255,107,44,0.6), 0 0 80px rgba(255,107,44,0.35); }
        }
      `}</style>
    </section>
  );
}