import { useState } from "react";
import { z } from "zod";
import { useLocation } from "react-router-dom";
import { Loader2, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { whatsappLink } from "@/lib/contact";
import { cn } from "@/lib/utils";

const leadSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(120),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(30)
    .regex(/^[+()0-9 \-]+$/, "Only numbers, +, spaces and dashes are allowed"),
  city: z.string().trim().max(80).optional().or(z.literal("")),
  property_type: z.string().max(60).optional().or(z.literal("")),
  monthly_bill: z.string().max(60).optional().or(z.literal("")),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
});

export type LeadFormVariant = "full" | "compact" | "calculator";

interface LeadFormProps {
  variant?: LeadFormVariant;
  defaultBill?: string;
  className?: string;
  onDark?: boolean;
  title?: string;
  description?: string;
  ctaLabel?: string;
}

const PROPERTY_TYPES = ["Home", "Factory", "Office", "Commercial Plaza", "Other"];
const BILL_RANGES = [
  "Under 5,000",
  "5,000–15,000",
  "15,000–30,000",
  "30,000–60,000",
  "60,000+",
];

export function LeadForm({
  variant = "full",
  defaultBill,
  className,
  onDark = false,
  title,
  description,
  ctaLabel = "Start Your Quote",
}: LeadFormProps) {
  const { toast } = useToast();
  const loc = useLocation();
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    property_type: "Home",
    monthly_bill: defaultBill ?? "",
    message: "",
  });

  const update = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = leadSchema.safeParse(form);
    if (!parsed.success) {
      toast({
        title: "Please check the form",
        description: parsed.error.issues[0]?.message ?? "Some fields are invalid.",
        variant: "destructive",
      });
      return;
    }

    setSubmitting(true);
    const { data, error } = await supabase.functions.invoke("submit-lead", {
      body: {
        name: form.name.trim(),
        phone: form.phone.trim(),
        city: form.city.trim() || null,
        property_type: form.property_type || null,
        monthly_bill: form.monthly_bill || null,
        message: form.message.trim() || null,
        source_page: loc.pathname,
      },
    });
    setSubmitting(false);

    const ok = !error && data && (data as { ok?: boolean }).ok !== false;
    if (!ok) {
      toast({
        title: "Couldn't submit just now",
        description: "Please try again or message us on WhatsApp.",
        variant: "destructive",
      });
      return;
    }
    setDone(true);
    toast({
      title: "Thank you!",
      description: "Our team will contact you within 2 hours.",
    });
  };

  const sendWhatsApp = () => {
    const lines = [
      `Hi Big Tech Solar,`,
      ``,
      `Name: ${form.name || "—"}`,
      `Phone: ${form.phone || "—"}`,
      form.city && `City/Area: ${form.city}`,
      form.property_type && `Property: ${form.property_type}`,
      form.monthly_bill && `Monthly bill (PKR): ${form.monthly_bill}`,
      form.message && `Message: ${form.message}`,
    ].filter(Boolean);
    window.open(whatsappLink(lines.join("\n")), "_blank");
  };

  if (done) {
    return (
      <div
        className={cn(
          "rounded-2xl p-8 text-center",
          onDark ? "glass-orange text-white" : "bg-white shadow-card border border-border",
          className
        )}
      >
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-solar-orange/15 text-solar-orange mb-4">
          <Send className="h-6 w-6" />
        </div>
        <h3 className="font-display text-2xl mb-2">You're all set</h3>
        <p className={cn("mb-6", onDark ? "text-white/80" : "text-solar-text-muted")}>
          A solar specialist will reach out within 2 hours. Want to chat now?
        </p>
        <Button
          onClick={sendWhatsApp}
          className="bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full"
        >
          <MessageCircle className="h-4 w-4 mr-2" /> Continue on WhatsApp
        </Button>
      </div>
    );
  }

  const labelCls = onDark ? "text-white/90" : "text-solar-text";
  const inputCls = onDark
    ? "bg-white/10 border-white/20 text-white placeholder:text-white/50 focus-visible:ring-solar-orange"
    : "";

  if (variant === "calculator") {
    return (
      <form onSubmit={handleSubmit} className={cn("space-y-3", className)}>
        <div className="flex flex-col lg:flex-row gap-2">
          <Input
            value={form.monthly_bill}
            onChange={(e) => update("monthly_bill")(e.target.value)}
            placeholder="Your monthly WAPDA bill (PKR)"
            className={cn("h-12 lg:flex-1", inputCls)}
            inputMode="numeric"
          />
          <Input
            value={form.phone}
            onChange={(e) => update("phone")(e.target.value)}
            placeholder="WhatsApp / Phone"
            className={cn("h-12 lg:flex-1", inputCls)}
            inputMode="tel"
          />
          <Button
            type="submit"
            disabled={submitting}
            className="h-12 w-full lg:w-auto px-6 bg-solar-orange hover:bg-solar-orange/90 text-white font-semibold rounded-md shadow-glow whitespace-nowrap"
          >
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Calculate My Savings"}
          </Button>
        </div>
        <Input
          value={form.name}
          onChange={(e) => update("name")(e.target.value)}
          placeholder="Your name"
          className={cn("h-11", inputCls)}
        />
        <p className={cn("text-xs", onDark ? "text-white/70" : "text-solar-text-muted")}>
          Our experts will calculate your exact savings and ROI in PKR.
        </p>
      </form>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "rounded-2xl p-6 md:p-8 space-y-4",
        onDark ? "glass-orange" : "bg-white shadow-card border border-border",
        className
      )}
    >
      {(title || description) && (
        <div className="mb-2">
          {title && (
            <h3 className={cn("font-display text-2xl md:text-3xl mb-1", onDark && "text-white")}>{title}</h3>
          )}
          {description && (
            <p className={cn(onDark ? "text-white/80" : "text-solar-text-muted")}>{description}</p>
          )}
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-3">
        <Field label="Full Name" labelCls={labelCls}>
          <Input value={form.name} onChange={(e) => update("name")(e.target.value)} placeholder="Ali Khan" className={inputCls} required />
        </Field>
        <Field label="Phone Number" labelCls={labelCls}>
          <Input value={form.phone} onChange={(e) => update("phone")(e.target.value)} placeholder="+92 3XX XXXXXXX" className={inputCls} inputMode="tel" required />
        </Field>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <Field label="City / Area in Lahore" labelCls={labelCls}>
          <Input value={form.city} onChange={(e) => update("city")(e.target.value)} placeholder="DHA, Gulberg, Johar Town…" className={inputCls} />
        </Field>
        <Field label="Property Type" labelCls={labelCls}>
          <Select value={form.property_type} onValueChange={update("property_type")}>
            <SelectTrigger className={inputCls}><SelectValue /></SelectTrigger>
            <SelectContent>
              {PROPERTY_TYPES.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
            </SelectContent>
          </Select>
        </Field>
      </div>

      <Field label="Monthly WAPDA Bill (PKR)" labelCls={labelCls}>
        <Select value={form.monthly_bill} onValueChange={update("monthly_bill")}>
          <SelectTrigger className={inputCls}><SelectValue placeholder="Select range" /></SelectTrigger>
          <SelectContent>
            {BILL_RANGES.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
          </SelectContent>
        </Select>
      </Field>

      <Field label="Message (optional)" labelCls={labelCls}>
        <Textarea
          value={form.message}
          onChange={(e) => update("message")(e.target.value)}
          placeholder="Tell us about your goals, roof, timing…"
          rows={3}
          className={inputCls}
        />
      </Field>

      <div className="flex flex-col sm:flex-row gap-2 pt-1">
        <Button
          type="submit"
          disabled={submitting}
          className="flex-1 h-12 bg-solar-orange hover:bg-solar-orange/90 text-white font-semibold rounded-full shadow-glow"
        >
          {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : ctaLabel}
        </Button>
        <Button
          type="button"
          onClick={sendWhatsApp}
          variant="outline"
          className={cn(
            "h-12 rounded-full border-2",
            onDark
              ? "border-white/40 text-white hover:bg-white/10 hover:text-white"
              : "border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white"
          )}
        >
          <MessageCircle className="h-4 w-4 mr-2" /> Send via WhatsApp
        </Button>
      </div>

      <p className={cn("text-xs", onDark ? "text-white/60" : "text-solar-text-muted")}>
        By submitting, you agree to be contacted by Big Tech Solar. We never share your information.
      </p>
    </form>
  );
}

function Field({ label, labelCls, children }: { label: string; labelCls?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className={cn("text-sm font-semibold", labelCls)}>{label}</Label>
      {children}
    </div>
  );
}