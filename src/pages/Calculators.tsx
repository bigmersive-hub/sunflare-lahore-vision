import { useState } from "react";
import { Sun, BatteryCharging, Fuel } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { SystemRoiCalculator } from "@/components/calculators/SystemRoiCalculator";
import { BackupCalculator } from "@/components/calculators/BackupCalculator";
import { GeneratorVsSolarCalculator } from "@/components/calculators/GeneratorVsSolarCalculator";
import { IMG } from "@/lib/images";
import { cn } from "@/lib/utils";

type TabId = "system" | "backup" | "genvs";

const TABS: { id: TabId; label: string; short: string; icon: React.ComponentType<{ className?: string }>; desc: string }[] = [
  { id: "system", label: "System Size & ROI", short: "System & ROI", icon: Sun, desc: "Add your appliances and get the right hybrid system size, cost, payback and 25-year savings." },
  { id: "backup", label: "Backup Duration", short: "Backup", icon: BatteryCharging, desc: "Find out how long your battery will run during load-shedding." },
  { id: "genvs", label: "Generator vs Solar", short: "Gen vs Solar", icon: Fuel, desc: "Compare 5-year generator costs against a hybrid solar system." },
];

export default function CalculatorsPage() {
  const [tab, setTab] = useState<TabId>("system");
  const active = TABS.find((t) => t.id === tab)!;

  return (
    <SiteLayout
      title="Solar Calculators Pakistan — System Size, ROI & Backup"
      description="Free Pakistan solar calculators in PKR. Size your hybrid system from appliances, see ROI and payback, battery backup hours and generator vs solar costs."
    >
      <PageHero
        eyebrow="Built For Pakistan"
        title="Solar Calculators"
        subtitle="Savings, payback, backup hours and system size — instantly, in PKR."
        image={IMG.heroPanelsClose}
      />

      <section className="section-pad bg-background">
        <div className="container-bts">
          {/* Tabs */}
          <div
            role="tablist"
            aria-label="Solar calculators"
            className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center mb-8"
          >
            {TABS.map((t) => {
              const Icon = t.icon;
              const selected = t.id === tab;
              return (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={selected}
                  aria-pressed={selected}
                  onClick={() => setTab(t.id)}
                  className={cn(
                    "shrink-0 flex items-center gap-2 px-4 sm:px-5 h-11 rounded-full font-semibold text-sm transition-all border-2",
                    selected
                      ? "bg-solar-orange text-white border-solar-orange shadow-glow"
                      : "bg-white text-solar-text border-border hover:border-solar-orange hover:text-solar-orange"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span className="sm:hidden">{t.short}</span>
                  <span className="hidden sm:inline">{t.label}</span>
                </button>
              );
            })}
          </div>

          <div className="max-w-4xl mx-auto rounded-3xl bg-solar-gray/60 border border-border p-5 md:p-8">
            <div className="mb-6">
              <h2 className="font-display text-2xl md:text-3xl text-solar-navy mb-1">{active.label}</h2>
              <p className="text-solar-text-muted">{active.desc}</p>
            </div>

            {tab === "system" && <SystemRoiCalculator />}
            {tab === "backup" && <BackupCalculator />}
            {tab === "genvs" && <GeneratorVsSolarCalculator />}
          </div>

          <p className="text-center text-xs text-solar-text-muted mt-6 max-w-2xl mx-auto">
            Estimates use Lahore averages (peak sun hours, current tariffs and fuel prices). Final numbers depend on your roof, shading and tariff slab — book a free site visit for an exact quote.
          </p>
        </div>
      </section>
    </SiteLayout>
  );
}