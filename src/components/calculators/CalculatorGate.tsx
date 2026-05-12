import { useState } from "react";
import { z } from "zod";
import { Loader2, MessageCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { whatsappLink } from "@/lib/contact";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(120),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(30)
    .regex(/^[+()0-9 \-]+$/, "Only numbers, +, spaces and dashes are allowed"),
});

interface Props {
  calculatorLabel: string;
  inputsSummary: string;
  onUnlock: (lead: { name: string; phone: string }) => void;
  ctaLabel?: string;
}

export function CalculatorGate({ calculatorLabel, inputsSummary, onUnlock, ctaLabel = "Show My Results" }: Props) {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse({ name, phone });
    if (!parsed.success) {
      toast({
        title: "Please check your details",
        description: parsed.error.issues[0]?.message ?? "Invalid input",
        variant: "destructive",
      });
      return;
    }
    setSubmitting(true);
    const { data, error } = await supabase.functions.invoke("submit-lead", {
      body: {
        name: name.trim(),
        phone: phone.trim(),
        message: `[${calculatorLabel}] ${inputsSummary}`,
        source_page: "/calculators",
      },
    });
    setSubmitting(false);
    const ok = !error && data && (data as { ok?: boolean }).ok !== false;
    if (!ok) {
      toast({
        title: "Couldn't save just now",
        description: "Showing results anyway — message us on WhatsApp to confirm.",
      });
    } else {
      toast({ title: "Thank you!", description: "Our team will reach out shortly." });
    }
    onUnlock({ name: name.trim(), phone: phone.trim() });
  };

  return (
    <form onSubmit={submit} className="rounded-2xl border border-border bg-white p-5 md:p-6 shadow-card space-y-4">
      <div className="flex items-center gap-2 text-solar-orange">
        <Sparkles className="h-4 w-4" />
        <p className="label-caps">One quick step</p>
      </div>
      <p className="text-sm text-solar-text-muted">
        Enter your name and WhatsApp number to unlock instant results. We'll also send a personalised quote within 2 hours.
      </p>
      <div className="grid sm:grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label className="text-sm font-semibold">Full Name</Label>
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ali Khan" required />
        </div>
        <div className="space-y-1.5">
          <Label className="text-sm font-semibold">WhatsApp / Phone</Label>
          <Input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+92 3XX XXXXXXX"
            inputMode="tel"
            required
          />
        </div>
      </div>
      <div className="flex flex-col sm:flex-row gap-2">
        <Button
          type="submit"
          disabled={submitting}
          className="flex-1 h-12 bg-solar-orange hover:bg-solar-orange/90 text-white font-semibold rounded-full shadow-glow"
        >
          {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : ctaLabel}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() =>
            window.open(
              whatsappLink(`Hi Big Tech Solar, I want help with the ${calculatorLabel}.`),
              "_blank"
            )
          }
          className="h-12 rounded-full border-2 border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white"
        >
          <MessageCircle className="h-4 w-4 mr-2" /> WhatsApp
        </Button>
      </div>
    </form>
  );
}