import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { whatsappLink } from "@/lib/contact";
import { MessageCircle } from "lucide-react";
import { QuoteDialog } from "./QuoteDialog";
import { TrustBadges } from "./TrustBadges";

interface CTASectionProps {
  title: string;
  subtitle?: string;
  variant?: "navy" | "orange";
}

export function CTASection({ title, subtitle, variant = "navy" }: CTASectionProps) {
  const [open, setOpen] = useState(false);
  const isOrange = variant === "orange";
  return (
    <section
      className={cn(
        "relative overflow-hidden section-pad text-center",
        isOrange ? "bg-gradient-orange text-white" : "bg-solar-navy text-white"
      )}
    >
      {!isOrange && <div className="absolute inset-0 bg-mesh opacity-50 animate-mesh-drift" />}
      <div className="container-bts relative reveal">
        <h2 className="font-display text-3xl md:text-5xl text-balance">{title}</h2>
        {subtitle && <p className={cn("mt-4 max-w-2xl mx-auto text-lg", isOrange ? "text-white/90" : "text-white/80")}>{subtitle}</p>}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button
            onClick={() => setOpen(true)}
            className={cn(
              "h-12 px-7 rounded-full font-semibold",
              isOrange
                ? "bg-white text-solar-navy hover:bg-white/90"
                : "bg-solar-orange hover:bg-solar-orange/90 text-white shadow-glow animate-glow-pulse"
            )}
          >
            Get a Free Quote
          </Button>
          <Button
            asChild
            variant="outline"
            className={cn(
              "h-12 px-7 rounded-full font-semibold border-2",
              isOrange
                ? "border-white/80 text-white hover:bg-white hover:text-solar-orange bg-transparent"
                : "border-white/70 text-white hover:bg-white hover:text-solar-navy bg-transparent"
            )}
          >
            <a href={whatsappLink("Hi Big Tech Solar, I'd like to talk to an expert.")} target="_blank" rel="noreferrer">
              <MessageCircle className="h-4 w-4 mr-2" /> Talk to an Expert
            </a>
          </Button>
        </div>
        <div className="mt-8">
          <TrustBadges variant="compact" />
        </div>
      </div>
      <QuoteDialog open={open} onOpenChange={setOpen} />
    </section>
  );
}