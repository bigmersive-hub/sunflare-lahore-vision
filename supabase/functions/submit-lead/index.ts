import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

interface LeadPayload {
  name?: string;
  phone?: string;
  city?: string | null;
  property_type?: string | null;
  monthly_bill?: string | null;
  message?: string | null;
  source_page?: string | null;
}

function trimOrNull(v: unknown, max: number): string | null {
  if (typeof v !== "string") return null;
  const t = v.trim();
  if (!t) return null;
  return t.slice(0, max);
}

function validate(body: LeadPayload): { ok: true; data: Required<Pick<LeadPayload, "name" | "phone">> & LeadPayload } | { ok: false; error: string } {
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  if (name.length < 2 || name.length > 120) return { ok: false, error: "Invalid name" };
  if (phone.length < 5 || phone.length > 30) return { ok: false, error: "Invalid phone" };
  if (!/^[+()0-9 \-]+$/.test(phone)) return { ok: false, error: "Invalid phone format" };
  return {
    ok: true,
    data: {
      name: name.slice(0, 120),
      phone: phone.slice(0, 30),
      city: trimOrNull(body.city, 80),
      property_type: trimOrNull(body.property_type, 60),
      monthly_bill: trimOrNull(body.monthly_bill, 60),
      message: trimOrNull(body.message, 2000),
      source_page: trimOrNull(body.source_page, 80),
    },
  };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  let body: LeadPayload;
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON" }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  const v = validate(body);
  if (!v.ok) {
    return new Response(JSON.stringify({ error: v.error }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
  const lead = v.data;

  // 1) Backup save to Lovable Cloud `leads` table (best-effort, never fails the request)
  let cloudSaved = false;
  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (supabaseUrl && serviceKey) {
      const supabase = createClient(supabaseUrl, serviceKey);
      const { error } = await supabase.from("leads").insert({
        name: lead.name,
        phone: lead.phone,
        city: lead.city,
        property_type: lead.property_type,
        monthly_bill: lead.monthly_bill,
        message: lead.message,
        source_page: lead.source_page,
      });
      if (error) console.error("Cloud backup insert failed:", error.message);
      else cloudSaved = true;
    }
  } catch (e) {
    console.error("Cloud backup error:", e);
  }

  // 2) Forward to Privyr CRM webhook (primary delivery)
  let privyrSent = false;
  let privyrError: string | null = null;
  const privyrUrl =
    Deno.env.get("Privyr_Webhook_URL") ??
    Deno.env.get("PRIVYR_WEBHOOK_URL") ??
    Deno.env.get("PRIVYR_WEBHOOK_URL".toLowerCase());

  if (!privyrUrl) {
    privyrError = "PRIVYR_WEBHOOK_URL not configured";
    console.warn(privyrError);
  } else {
    try {
      const notesParts = [
        lead.city && `City: ${lead.city}`,
        lead.property_type && `Property: ${lead.property_type}`,
        lead.monthly_bill && `Monthly bill (PKR): ${lead.monthly_bill}`,
        lead.source_page && `Source page: ${lead.source_page}`,
        lead.message && `Message: ${lead.message}`,
      ].filter(Boolean);

      const privyrPayload = {
        name: lead.name,
        phone: lead.phone,
        email: "",
        source: `Big Tech Solar Website${lead.source_page ? ` — ${lead.source_page}` : ""}`,
        notes: notesParts.join("\n"),
      };

      const r = await fetch(privyrUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(privyrPayload),
      });

      if (r.ok) {
        privyrSent = true;
      } else {
        const txt = await r.text().catch(() => "");
        privyrError = `Privyr ${r.status}: ${txt.slice(0, 200)}`;
        console.error(privyrError);
      }
    } catch (e) {
      privyrError = e instanceof Error ? e.message : "Privyr request failed";
      console.error("Privyr error:", privyrError);
    }
  }

  // Success if EITHER channel captured the lead — we never want to lose one.
  const ok = cloudSaved || privyrSent;

  return new Response(
    JSON.stringify({ ok, cloudSaved, privyrSent, privyrError }),
    {
      status: ok ? 200 : 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    }
  );
});