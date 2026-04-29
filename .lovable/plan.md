# Wire up Privyr webhook & verify lead flow

## The issue
Your secret is saved as `Privyr_Webhook_URL`, but the edge function reads `PRIVYR_WEBHOOK_URL`. Environment variable names are case-sensitive, so the function currently can't find it and falls back to "not configured."

## What I'll do

### 1. Update the edge function to match the saved secret name
In `supabase/functions/submit-lead/index.ts`, change:
```ts
const privyrUrl = Deno.env.get("PRIVYR_WEBHOOK_URL");
```
to read both casings (preferring the existing saved one), so it works no matter how the secret is named:
```ts
const privyrUrl =
  Deno.env.get("Privyr_Webhook_URL") ??
  Deno.env.get("PRIVYR_WEBHOOK_URL");
```
This is robust — no need to delete/recreate the secret.

### 2. Redeploy the `submit-lead` edge function
So the change goes live immediately.

### 3. Test end-to-end
- Send a test lead through the function (with a fake name + phone) and confirm:
  - `cloudSaved: true` — backup row lands in the `leads` table
  - `privyrSent: true` — Privyr accepted the webhook
- Check the edge function logs to confirm no errors.
- Verify the lead appears in your Privyr app.

### 4. Confirm the homepage form works
Once verified, you can submit through the actual lead form on the site and it should appear in Privyr within seconds.

## After this works
Then we move on to building out the next page. My recommendation for first deep-dive page: **Residential Solar** — it's the highest-intent landing page and feeds directly into the lead form.

But you pick — options are:
- Residential Solar
- How Solar Works
- Installation Process
- Battery Storage
- Solar Panels
- About cluster

Approve and I'll fix the secret wiring, verify the full flow, then ask which page you want next.
