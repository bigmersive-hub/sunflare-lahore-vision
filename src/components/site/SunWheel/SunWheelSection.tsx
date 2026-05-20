import { useState } from "react";
import { Gift, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SpinModal } from "./SpinModal";
import { SUN_WHEEL_PRIZES } from "@/data/sunWheelPrizes";

export function SunWheelSection() {
  const [open, setOpen] = useState(false);

  return (
    <section
      className="relative w-full py-16 md:py-20 overflow-hidden"
      style={{ backgroundColor: "#0A1628" }}
      aria-label="Sun Wheel — Spin to win"
    >
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[460px] w-[460px] rounded-full blur-3xl opacity-25"
           style={{ background: "radial-gradient(circle, #FF6B2C 0%, transparent 70%)" }} />

      <div className="container-bts relative text-center text-white">
        <div className="inline-flex items-center gap-2 rounded-full bg-solar-orange/15 text-solar-orange px-3 py-1 text-xs label-caps">
          <Sparkles className="h-3.5 w-3.5" /> Free for Lahore homeowners
        </div>
        <h2 className="mt-4 font-display text-2xl sm:text-3xl md:text-5xl leading-tight text-balance">
          Spin the <span className="text-solar-orange">Sun Wheel</span>. Win a Free Upgrade.
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-white/80 text-sm sm:text-base md:text-lg">
          Every spin wins. Free audits, cleaning, warranties — even a free EV charger setup when you book your solar install.
        </p>

        {/* Prize preview chips — fewer on mobile to reduce clutter */}
        <ul className="mt-6 sm:mt-7 flex flex-wrap gap-1.5 sm:gap-2 justify-center max-w-3xl mx-auto">
          {SUN_WHEEL_PRIZES.map((p, i) => (
            <li
              key={p.key}
              className={`${i >= 4 ? "hidden sm:inline-flex" : "inline-flex"} items-center text-[11px] sm:text-sm bg-white/10 border border-white/10 rounded-full px-2.5 py-1 sm:px-3 sm:py-1.5 text-white/85`}
            >
              <span className="mr-1">{p.emoji}</span>{p.short}
            </li>
          ))}
          <li className="inline-flex sm:hidden items-center text-[11px] bg-solar-orange/15 border border-solar-orange/30 rounded-full px-2.5 py-1 text-solar-orange font-semibold">
            +4 more
          </li>
        </ul>

        <Button
          onClick={() => setOpen(true)}
          className="mt-7 sm:mt-9 w-full sm:w-auto bg-solar-orange hover:bg-solar-orange/90 text-white font-semibold px-8 py-6 text-base shadow-glow"
        >
          <Gift className="mr-2 h-5 w-5" /> Spin the Wheel
        </Button>
        <p className="mt-3 text-xs text-white/55">One spin per WhatsApp number · Prizes valid 60 days</p>
      </div>

      <SpinModal open={open} onOpenChange={setOpen} />
    </section>
  );
}