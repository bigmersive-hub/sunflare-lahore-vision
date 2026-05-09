## Comprehensive Knowledge Base for the Big Tech Solar Chatbot

Build a single, structured knowledge base extracted from the existing website content, then wire it into the chat-assistant edge function so the AI answers from a rich, accurate source.

### What gets covered

**1. Company**
- Identity, mission ("Lahore's premier solar installation & battery storage company. Powering a brighter future, one rooftop at a time.")
- Founder (Awais), team approach, location in Lahore
- What sets Big Tech Solar apart (from Why Big Tech Solar page: six reasons, comparison vs other vendors, process)
- Stats / by the numbers (from WhyBigTechSolar)
- Google rating: 5.0 / 21+ reviews; sample testimonials

**2. Services & Products** (from each page)
- **Residential Solar** — system sizes, on-grid/hybrid/off-grid, who it's for, "Why Now" reasoning, FAQ
- **Commercial & Industrial Solar** — free energy audit, scope, FAQ
- **Solar Panels** — Tier-1 brands listed on the SolarPanels page (Jinko, Longi, JA, Canadian, etc.), why panel quality matters, panel-level details
- **Battery Storage** — chemistries, brands listed (Pylontech, Dyness, etc.), why a battery now, FAQ
- **Net metering** — process and support
- **Process** — survey → design → quote → install → net metering → handover (from Why Big Tech Solar / Installation Process)

**3. Solar industry in Pakistan**
- Why solar now: rising tariffs, load shedding, weak rupee
- Net metering policy (NEPRA framework, WAPDA/LESCO/IESCO/MEPCO/GEPCO etc.)
- Typical payback (3–5 years at current tariffs), 25-year panel warranties
- Environmental benefits (CO₂ offset)
- Common challenges: roof space, shading, inverter quality, fly-by-night vendors, after-sales gaps — and how Big Tech Solar addresses each
- Hybrid vs on-grid vs off-grid trade-offs
- Battery sizing fundamentals (LiFePO4 vs lead-acid)

**4. Contact & how to reach us**
- Address: 96-M LDA Avenue One, Raiwind Road, Lahore, Pakistan
- Phone / WhatsApp: +92 328 4415567
- Email: info@bigtechsolar.pk
- Hours: Mon–Sat 9am–7pm, Sun by appointment
- Google Business / Maps links
- WhatsApp deep links for quotes and "talk to a human"
- Note: the current site does not list Facebook / Instagram / LinkedIn URLs — see open question below

**5. Conversation guardrails**
- Stay on solar / Big Tech Solar topics; politely redirect off-topic questions
- Never invent specific PKR prices — give public ranges and direct to a free site survey
- For quotes, complaints, or site-specific specs, push to WhatsApp / Talk to Expert
- Reply in user's language (English or Urdu / Roman Urdu)
- Never claim to be human

### Implementation

**New file**: `src/lib/knowledge-base.ts`
- Exports `BIG_TECH_SOLAR_KNOWLEDGE` (a long, well-structured Markdown string organized into the sections above)
- Exports a typed `FAQ` array combining FAQs scraped from Residential, Commercial, Solar Panels, Battery Storage, and Talk to Expert pages
- Exports `CONTACT_INFO` re-exported from `src/lib/contact.ts` for convenience
- Single source of truth for both the chatbot and any future embed

**Edge function**: `supabase/functions/chat-assistant/index.ts`
- Replace the inline system prompt with: short instructions + the full `BIG_TECH_SOLAR_KNOWLEDGE` string + the FAQ section
- Keep streaming, error handling, and CORS unchanged
- Bump model context (Gemini 3 Flash easily handles ~10–20k tokens)

**Chat widget**: `src/components/site/ChatWidget.tsx`
- No structural change. Optionally refresh starter questions to reflect the richer KB (e.g. "Do you handle net metering paperwork?", "Which panel brands do you use?", "What's the payback period in Lahore?", "Do you serve commercial buildings?")

**Embed-friendly note**: Since the assistant logic lives entirely in an edge function, the same `chat-assistant` endpoint can later power an embeddable script tag for use on other sites — no additional work needed for the KB itself.

### Files added / changed
- `src/lib/knowledge-base.ts` (new)
- `supabase/functions/chat-assistant/index.ts` (use the KB)
- `src/components/site/ChatWidget.tsx` (refresh starter prompts — optional)

### One open question before I build

The site doesn't currently list social media URLs. I can either:
- (a) Omit social links from the KB (chatbot will say "we're best reached via WhatsApp / phone / email")
- (b) Use placeholders you fill in later
- (c) You give me the Facebook / Instagram / LinkedIn / TikTok URLs to bake in

I'll default to **(a)** unless you tell me otherwise — say the word and I'll start building.