import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

// Must mirror src/data/sunWheelPrizes.ts (keys + weights are authoritative here)
const PRIZES = [
  { key: "energy_audit",    label: "Free On-Site Energy Audit & Shading Analysis", weight: 25 },
  { key: "cleaning_year",   label: "Free First-Year Panel Cleaning (4 visits)",    weight: 15 },
  { key: "net_metering",    label: "Free Net-Metering Paperwork & NEPRA Filing",   weight: 15 },
  { key: "warranty_plus",   label: "+1 Year Extended Workmanship Warranty",        weight: 12 },
  { key: "monitoring",      label: "Free Smart Monitoring App + Setup",            weight: 12 },
  { key: "surge_protector", label: "Free Surge Protector (installed)",             weight: 10 },
  { key: "db_upgrade",      label: "Free DB Box Upgrade & Wiring Check",           weight: 8  },
  { key: "grand_bundle",    label: "GRAND: Free EV Charger Pre-Wiring + Audit + Cleaning Bundle", weight: 3 },
] as const;

function normalizePhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  // Accept: 03XXXXXXXXX (11), 3XXXXXXXXX (10), 923XXXXXXXXX (12)
  if (/^03\d{9}$/.test(digits)) return "92" + digits.slice(1);
  if (/^3\d{9}$/.test(digits)) return "92" + digits;
  if (/^923\d{9}$/.test(digits)) return digits;
  return null;
}

function pickWeighted(): { index: number; key: string; label: string } {
  const total = PRIZES.reduce((s, p) => s + p.weight, 0);
  let r = Math.random() * total;
  for (let i = 0; i < PRIZES.length; i++) {
    r -= PRIZES[i].weight;
    if (r <= 0) return { index: i, key: PRIZES[i].key, label: PRIZES[i].label };
  }
  const last = PRIZES.length - 1;
  return { index: last, key: PRIZES[last].key, label: PRIZES[last].label };
}

function makeCode(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "SUN-";
  for (let i = 0; i < 6; i++) out += alphabet[Math.floor(Math.random() * alphabet.length)];
  return out;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  let body: { phone?: string; name?: string } = {};
  try { body = await req.json(); } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON" }), {
      status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  const phone = normalizePhone(String(body.phone ?? ""));
  if (!phone) {
    return new Response(JSON.stringify({ error: "Please enter a valid Pakistani mobile (e.g. 0300 1234567)" }), {
      status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
  const name = typeof body.name === "string" ? body.name.trim().slice(0, 120) : "";

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !serviceKey) {
    return new Response(JSON.stringify({ error: "Server misconfigured" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
  const supabase = createClient(supabaseUrl, serviceKey);

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    || req.headers.get("cf-connecting-ip") || null;

  // 1) Already spun? Return their existing prize.
  const { data: existing } = await supabase
    .from("sun_wheel_spins")
    .select("prize_key, prize_label, code, status, created_at")
    .eq("phone", phone)
    .maybeSingle();

  if (existing) {
    const idx = PRIZES.findIndex(p => p.key === existing.prize_key);
    return new Response(JSON.stringify({
      alreadySpun: true,
      prize: { key: existing.prize_key, label: existing.prize_label, index: idx >= 0 ? idx : 0 },
      code: existing.code,
      status: existing.status,
    }), { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  }

  // 2) IP rate limit — max 5 attempts/hour
  if (ip) {
    const sinceIso = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { count } = await supabase
      .from("sun_wheel_spins")
      .select("id", { count: "exact", head: true })
      .eq("ip", ip)
      .gte("created_at", sinceIso);
    if ((count ?? 0) >= 5) {
      return new Response(JSON.stringify({ error: "Too many spins from this connection. Try again later." }), {
        status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
  }

  // 3) Pick prize server-side and insert with a unique code (retry on collision)
  const prize = pickWeighted();
  let code = "";
  let inserted = false;
  for (let attempt = 0; attempt < 5 && !inserted; attempt++) {
    code = makeCode();
    const { error } = await supabase.from("sun_wheel_spins").insert({
      phone, prize_key: prize.key, prize_label: prize.label, code, ip,
    });
    if (!error) { inserted = true; break; }
    // unique violation on phone → race; re-fetch and return existing
    if (error.code === "23505" && error.message.includes("phone")) {
      const { data: again } = await supabase
        .from("sun_wheel_spins")
        .select("prize_key, prize_label, code, status")
        .eq("phone", phone).maybeSingle();
      if (again) {
        const idx = PRIZES.findIndex(p => p.key === again.prize_key);
        return new Response(JSON.stringify({
          alreadySpun: true,
          prize: { key: again.prize_key, label: again.prize_label, index: idx >= 0 ? idx : 0 },
          code: again.code, status: again.status,
        }), { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      }
    }
    // else: code collision → loop and retry
  }

  if (!inserted) {
    return new Response(JSON.stringify({ error: "Could not record spin, please try again" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  // 4) Best-effort: also log to leads pipeline
  try {
    await supabase.from("leads").insert({
      name: name || "Sun Wheel Spin",
      phone: "+" + phone,
      source_page: "sun-wheel",
      message: `Won "${prize.label}" — code ${code}`,
    });
  } catch (e) {
    console.error("lead insert failed:", e);
  }

  return new Response(JSON.stringify({
    alreadySpun: false,
    prize: { key: prize.key, label: prize.label, index: prize.index },
    code,
    status: "pending",
  }), { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } });
});