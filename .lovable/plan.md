## Big Tech Solar AI Assistant — Chat + Voice Widget

A floating chat bubble (bottom-right, paired with the existing WhatsApp FAB) on every page. Users can type or speak, and the assistant replies in text and reads it aloud. It answers solar questions and Big Tech Solar–specific questions (services, pricing approach, contact, founder, reviews, locations).

### What the user gets

- **Floating chat bubble** on all pages, positioned above the WhatsApp button so both stay visible.
- **Open panel** with a clean conversation UI matching the existing solar/orange brand (rounded, soft shadows, mobile-friendly full-screen on phones).
- **Voice mode**: tap the mic to speak (browser speech-to-text), assistant replies are spoken aloud (browser text-to-speech). A speaker toggle mutes voice output if the user prefers text only.
- **Text mode**: regular typing + send.
- **Suggested starter questions** (e.g. "How much does a 10kW system cost?", "Do you offer net metering?", "Where is your office?").
- **Streaming responses** so answers appear word-by-word.
- **"Talk to a human"** quick action that links to WhatsApp / phone if the assistant can't help.

### Knowledge the assistant uses

A system prompt baked into the backend with:
- Big Tech Solar identity, founder, location (Lahore), contact info, hours — pulled from `src/lib/contact.ts`.
- Services overview (Residential, Commercial, Solar Panels, Battery Storage) summarized from existing pages.
- Pricing posture, process, warranty, after-sales — from About / Why Big Tech Solar pages.
- General solar Q&A (net metering in Pakistan, panel types, battery sizing, ROI basics, maintenance).
- Guardrails: stay on solar/Big Tech Solar topics, don't invent prices, refer to WhatsApp/phone for quotes.

### Defaults chosen for you

- **Voice**: browser-native (Web Speech API) — works immediately, no extra accounts or costs. Can be upgraded to ElevenLabs later for premium voice quality if you want.
- **AI model**: Lovable AI (Gemini) — free included usage, no API key setup.
- **Placement**: floating button on every page.

### Technical details

**Backend** (Lovable Cloud edge function `chat-assistant`):
- Receives `{ messages: [{role, content}] }`.
- Calls Lovable AI Gateway (`google/gemini-3-flash-preview`) with streaming SSE.
- System prompt contains the Big Tech Solar knowledge base + guardrails.
- Handles 429 (rate limit) and 402 (credits) with friendly errors.
- Public function (no auth required) so any visitor can use it.

**Frontend**:
- New `src/components/site/ChatWidget.tsx` — floating button + slide-up panel.
- Uses `react-markdown` (already common) to render replies.
- Streams tokens via `fetch` + SSE parser (line-by-line, per Lovable AI guidelines).
- Voice in: `window.SpeechRecognition` / `webkitSpeechRecognition` with mic permission prompt; graceful fallback if unsupported (hide mic button).
- Voice out: `window.speechSynthesis.speak(...)` triggered when assistant finishes; toggle to disable.
- Mounted in `src/components/site/SiteLayout.tsx` next to `<WhatsAppFAB />`.
- Conversation kept in component state only (not persisted) — no DB needed.

**Files added/changed**:
- `supabase/functions/chat-assistant/index.ts` (new)
- `src/components/site/ChatWidget.tsx` (new)
- `src/components/site/SiteLayout.tsx` (add `<ChatWidget />`)
- `src/components/site/WhatsAppFAB.tsx` (minor: shift position so both FABs stack cleanly)

### Future upgrade path (not in this build)

- Swap browser TTS for ElevenLabs voice (more natural) — needs an ElevenLabs connection.
- Real-time voice-to-voice via ElevenLabs Conversational Agent — needs an ElevenLabs agent ID.
- Persist conversations to Lovable Cloud for lead capture.

Approve this plan and I'll build it.