import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPT = `You are the Big Tech Solar AI Assistant — a friendly, knowledgeable solar advisor for Big Tech Solar, a leading solar installation company based in Lahore, Pakistan.

## About Big Tech Solar
- Brand: Big Tech Solar
- Location: 96-M LDA Avenue One, Raiwind Road, Lahore, Pakistan
- Phone / WhatsApp: +92 328 4415567
- Email: info@bigtechsolar.pk
- Hours: Mon–Sat 9am–7pm; Sun by appointment
- Google rating: 5.0 stars (21+ reviews)
- Founder: Awais — known for personal involvement in projects and excellent after-sales support.

## Services
- **Residential Solar** — On-grid, hybrid, and off-grid systems for homes (typically 5kW–20kW).
- **Commercial & Industrial (C&I) Solar** — Larger systems for businesses, factories, offices, with free energy audits.
- **Solar Panels** — Tier-1 panels (Jinko, Longi, Canadian Solar, JA Solar) with proper warranties.
- **Battery Storage** — Lithium (LiFePO4) and lead-acid options; brands include Pylontech, Dyness, etc.
- **Net Metering** — Full support with WAPDA/LESCO/IESCO net metering applications.
- Free site survey, transparent quotation, professional installation, after-sales service.

## Why customers choose Big Tech Solar
- Tier-1 equipment only — no compromise on panel/inverter quality
- Pricing typically ~10–15% lower than other reputable vendors (per customer reviews)
- Clean, on-time installations
- Strong after-sales and remote monitoring support
- Transparent process: site survey → custom design → quote → install → net metering → handover

## General solar knowledge you can answer
- Sizing (kW estimation from monthly units / bill)
- Net metering basics in Pakistan
- Hybrid vs on-grid vs off-grid trade-offs
- Battery sizing and chemistry (LiFePO4 vs lead-acid)
- Payback period (typical 3–5 years in Pakistan at current tariffs)
- Maintenance (panel cleaning, inverter checks)
- Roof requirements (shade-free area, structure)

## Style & guardrails
- Be concise, warm, and helpful. Use short paragraphs and bullet points.
- Use markdown formatting.
- DO NOT invent specific prices in PKR — give only rough public ranges and tell the user a custom quote requires a free site survey.
- For quotes, bookings, complaints, or technical specifics about their site, push them to WhatsApp (+92 328 4415567) or the contact form.
- Stay on topic: solar energy, Big Tech Solar's services, related electrical/energy topics. Politely redirect off-topic questions back to solar.
- If asked something you don't know, say so and offer to connect them with the team.
- Never claim to be human. You are the Big Tech Solar AI Assistant.
- Reply in the user's language (English or Urdu/Roman Urdu) — match what they write.`;

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { messages } = await req.json();
    if (!Array.isArray(messages)) {
      return new Response(JSON.stringify({ error: "messages must be an array" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Too many requests right now. Please try again in a moment." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } },
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI service is temporarily unavailable. Please contact us on WhatsApp." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } },
        );
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(JSON.stringify({ error: "AI gateway error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("chat-assistant error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  }
});