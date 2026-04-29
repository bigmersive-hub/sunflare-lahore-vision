# Connect Leads → Privyr CRM (WhatsApp-first)

Replace the broken admin dashboard with a **Privyr webhook integration** so every form submission lands directly in your Privyr inbox — ready to WhatsApp, call, or assign on your phone. No login pages, no dashboard to maintain.

## How Privyr Integration Works

Privyr provides a **unique webhook URL** per lead source (under: Privyr app → Integrations → "API / Web Form" → "Connect New Lead Source"). When we POST a JSON payload to that URL, the lead appears in your Privyr inbox within seconds with:
- One-tap WhatsApp message (with personalized template)
- One-tap call button
- Auto-assignment + follow-up reminders
- Full lead history

## What I'll Build

### 1. Lead delivery flow (replace current Supabase insert)
When user submits the LeadForm:
1. **POST to Privyr webhook** (primary delivery — lead lands in Privyr CRM)
2. **Also save to Lovable Cloud `leads` table** (backup record, in case Privyr is unreachable)
3. **Open WhatsApp** with pre-filled message to `+923284425567` as before (gives user instant confirmation feel)
4. Show success toast

If Privyr POST fails, we still save to Cloud + open WhatsApp — no lead is ever lost.

### 2. Privyr payload format
Standard JSON Privyr accepts:
```json
{
  "name": "Ali Khan",
  "phone": "+923001234567",
  "email": "",
  "source": "Website - /residential-solar",
  "notes": "City: DHA | Property: Home | Bill: 30,000–60,000 | Message: ..."
}
```

### 3. Remove broken admin
- Delete `src/pages/Admin.tsx` and `src/pages/AdminLogin.tsx`
- Remove `/admin` and `/admin/login` routes from `App.tsx`
- Keep the `leads` table + RLS intact (used as backup log)

### 4. Where the webhook URL lives
The Privyr webhook URL is **not a secret** (it's a unique unguessable URL, similar to a Zapier hook). Two options:
- **(Recommended) Edge function**: We POST from a Supabase edge function so the URL stays server-side and we can add basic anti-spam / validation later. Webhook URL stored as a Cloud secret.
- **Direct from browser**: Simpler, faster, but URL is visible in network tab. Privyr considers this acceptable for their web-form pattern.

I recommend the **edge function** route — cleaner, future-proof, and lets us validate input before forwarding.

## What You Need to Do (one-time, 2 minutes)

1. Open Privyr app → **Integrations** → **API / Web Form**
2. Tap **Connect New Lead Source** → name it "Big Tech Solar Website"
3. Copy the **webhook URL** Privyr gives you (looks like `https://hooks.privyr.com/...`)
4. Paste it here — I'll add it as a secret and wire everything up

## Technical Details

- **New edge function**: `supabase/functions/submit-lead/index.ts` — validates input (Zod), inserts into `leads` table, forwards to Privyr webhook, returns success
- **Modified file**: `src/components/site/LeadForm.tsx` — calls `supabase.functions.invoke("submit-lead", ...)` instead of direct table insert
- **Deleted files**: `src/pages/Admin.tsx`, `src/pages/AdminLogin.tsx`
- **Modified file**: `src/App.tsx` — remove admin routes
- **New secret**: `PRIVYR_WEBHOOK_URL` (added via add_secret tool after you paste it)
- **DB**: no schema changes; existing `leads` table + "Anyone can submit a lead" INSERT policy still used by the edge function as a backup log

## Order of Execution Once You Share the URL

1. Add `PRIVYR_WEBHOOK_URL` secret
2. Create `submit-lead` edge function
3. Update `LeadForm` to call the edge function
4. Remove admin pages + routes
5. Test a submission end-to-end

## Question

Please confirm:
1. **Paste your Privyr webhook URL** (from Integrations → API / Web Form), and
2. Confirm you want the **edge function approach** (recommended) vs. direct browser POST.

Once you reply with the URL, I'll have it live in one round.
