import { useState } from "react";
import { ArrowRight, Gift, Loader2, X } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { whatsappLink } from "@/lib/contact";
import { Wheel } from "./Wheel";
import { SUN_WHEEL_PRIZES } from "@/data/sunWheelPrizes";

type SpinResult = {
  alreadySpun: boolean;
  prize: { key: string; label: string; index: number };
  code: string;
  status: string;
};

type Step = "form" | "spinning" | "result";

export function SpinModal({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const [step, setStep] = useState<Step>("form");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SpinResult | null>(null);
  const [targetIndex, setTargetIndex] = useState<number | null>(null);

  function reset() {
    setStep("form"); setPhone(""); setName(""); setErr(null);
    setLoading(false); setResult(null); setTargetIndex(null);
  }

  async function handleSpin(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    const digits = phone.replace(/\D/g, "");
    if (!(digits.length >= 10 && digits.length <= 12)) {
      setErr("Please enter a valid Pakistani mobile (e.g. 0300 1234567)");
      return;
    }
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("sun-wheel-spin", {
        body: { phone, name },
      });
      if (error) throw new Error(error.message);
      const r = data as SpinResult & { error?: string };
      if ((r as any).error) throw new Error((r as any).error);
      setResult(r);
      setTargetIndex(r.prize.index);
      setStep("spinning");
    } catch (e: any) {
      setErr(e?.message || "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  const prize = result ? SUN_WHEEL_PRIZES[result.prize.index] : null;
  const waMessage = result
    ? `Hi Big Tech Solar! I won "${result.prize.label}" on the Sun Wheel 🎉\nMy code: ${result.code}\nMy WhatsApp: ${phone}\nPlease book my free solar consultation.`
    : "";

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) reset(); onOpenChange(v); }}>
      <DialogContent className="max-w-md p-0 overflow-hidden border-0 bg-[#0A1628] text-white">
        <button
          onClick={() => onOpenChange(false)}
          className="absolute right-3 top-3 z-20 h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative px-6 pt-8 pb-6 text-center">
          {/* Ambient glow */}
          <div aria-hidden className="absolute inset-0 opacity-30 pointer-events-none"
               style={{ background: "radial-gradient(circle at 50% 30%, #FF6B2C 0%, transparent 60%)" }} />

          {step === "form" && (
            <div className="relative">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-solar-orange/20 text-solar-orange mb-3">
                <Gift className="h-6 w-6" />
              </div>
              <h3 className="font-display text-2xl md:text-3xl">Spin the Sun Wheel</h3>
              <p className="mt-2 text-sm text-white/75">
                Win a free service worth up to <span className="text-solar-orange font-semibold">Rs. 8,000</span> on your solar install.
                One spin per WhatsApp number.
              </p>

              <form onSubmit={handleSpin} className="mt-6 space-y-3 text-left">
                <div>
                  <label className="text-xs label-caps text-white/60 mb-1 block">Name (optional)</label>
                  <Input
                    value={name} onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
                  />
                </div>
                <div>
                  <label className="text-xs label-caps text-white/60 mb-1 block">WhatsApp number *</label>
                  <Input
                    value={phone} onChange={(e) => setPhone(e.target.value)}
                    placeholder="0300 1234567"
                    inputMode="tel"
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
                    required
                  />
                </div>
                {err && <p className="text-sm text-red-300">{err}</p>}
                <Button type="submit" disabled={loading}
                  className="w-full bg-solar-orange hover:bg-solar-orange/90 text-white font-semibold py-6 text-base shadow-glow">
                  {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <>SPIN NOW <ArrowRight className="ml-1 h-5 w-5" /></>}
                </Button>
                <p className="text-[11px] text-white/50 text-center pt-1">
                  By spinning you agree to be contacted on WhatsApp about your prize.
                </p>
              </form>
            </div>
          )}

          {(step === "spinning" || step === "result") && (
            <div className="relative">
              <h3 className="font-display text-xl md:text-2xl">
                {step === "spinning" ? "Spinning…" : (result?.alreadySpun ? "You've Already Spun!" : "🎉 You Won!")}
              </h3>
              <div className="mt-4 flex justify-center">
                <Wheel targetIndex={targetIndex} onSpinEnd={() => setStep("result")} size={300} />
              </div>

              {step === "result" && prize && result && (
                <div className="mt-6 space-y-3 animate-fade-in">
                  <div className="rounded-xl bg-white/10 border border-solar-orange/40 p-4">
                    <p className="text-xs label-caps text-solar-orange">Your Prize</p>
                    <p className="mt-1 font-display text-lg leading-tight">{prize.emoji} {prize.label}</p>
                    <p className="mt-3 text-xs label-caps text-white/60">Redemption Code</p>
                    <p className="font-mono font-bold text-solar-orange text-lg tracking-wider">{result.code}</p>
                  </div>
                  <a
                    href={whatsappLink(waMessage)}
                    target="_blank" rel="noreferrer"
                    className="block w-full rounded-xl bg-[#25D366] hover:bg-[#1ebe57] text-white font-semibold py-3.5 text-base shadow-glow transition-all"
                  >
                    Claim on WhatsApp →
                  </a>
                  <p className="text-[11px] text-white/50">
                    Valid 60 days on a new solar installation booking. One spin per phone number.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}