import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { MessageCircle, X, Send, Mic, MicOff, Volume2, VolumeX, Loader2, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT, whatsappLink } from "@/lib/contact";
import { cn } from "@/lib/utils";

type Msg = { role: "user" | "assistant"; content: string };

const STARTERS = [
  "How much does a 10kW system cost?",
  "How does net metering work in Pakistan?",
  "Hybrid vs on-grid — which is better for me?",
  "Where is your office?",
];

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/chat-assistant`;
const PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string;

// Web Speech API typings (loose)
type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((e: any) => void) | null;
  onend: (() => void) | null;
  onerror: ((e: any) => void) | null;
  start: () => void;
  stop: () => void;
};

function getRecognitionCtor(): (new () => SpeechRecognitionLike) | null {
  if (typeof window === "undefined") return null;
  const w = window as any;
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [voiceOut, setVoiceOut] = useState(false);
  const [listening, setListening] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const speechSupported = typeof window !== "undefined" && !!getRecognitionCtor();
  const ttsSupported = typeof window !== "undefined" && "speechSynthesis" in window;

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    return () => {
      if (ttsSupported) window.speechSynthesis.cancel();
      recognitionRef.current?.stop();
    };
  }, [ttsSupported]);

  const speak = (text: string) => {
    if (!ttsSupported || !voiceOut) return;
    window.speechSynthesis.cancel();
    const clean = text.replace(/[*_`#>\[\]()]/g, "").replace(/\n+/g, ". ");
    const utter = new SpeechSynthesisUtterance(clean);
    utter.rate = 1;
    utter.pitch = 1;
    window.speechSynthesis.speak(utter);
  };

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    setError(null);
    setInput("");
    const userMsg: Msg = { role: "user", content: trimmed };
    const next = [...messages, userMsg];
    setMessages(next);
    setLoading(true);

    try {
      const resp = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ messages: next }),
      });

      if (!resp.ok || !resp.body) {
        let msg = "Something went wrong. Please try again.";
        try {
          const j = await resp.json();
          if (j?.error) msg = j.error;
        } catch {}
        if (resp.status === 429) msg = "Too many requests. Please wait a moment.";
        if (resp.status === 402) msg = "AI is temporarily unavailable. Please WhatsApp us instead.";
        setError(msg);
        setLoading(false);
        return;
      }

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let assistantText = "";
      let started = false;
      let done = false;

      while (!done) {
        const { done: d, value } = await reader.read();
        if (d) break;
        buffer += decoder.decode(value, { stream: true });
        let nl: number;
        while ((nl = buffer.indexOf("\n")) !== -1) {
          let line = buffer.slice(0, nl);
          buffer = buffer.slice(nl + 1);
          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (!line || line.startsWith(":")) continue;
          if (!line.startsWith("data: ")) continue;
          const json = line.slice(6).trim();
          if (json === "[DONE]") {
            done = true;
            break;
          }
          try {
            const parsed = JSON.parse(json);
            const delta = parsed.choices?.[0]?.delta?.content as string | undefined;
            if (delta) {
              assistantText += delta;
              if (!started) {
                started = true;
                setMessages((prev) => [...prev, { role: "assistant", content: assistantText }]);
              } else {
                setMessages((prev) =>
                  prev.map((m, i) =>
                    i === prev.length - 1 ? { ...m, content: assistantText } : m,
                  ),
                );
              }
            }
          } catch {
            buffer = line + "\n" + buffer;
            break;
          }
        }
      }

      if (assistantText) speak(assistantText);
    } catch (e) {
      console.error(e);
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const toggleListen = () => {
    if (!speechSupported) {
      setError("Voice input isn't supported in this browser. Try Chrome on Android or Safari on iOS.");
      return;
    }
    if (listening) {
      recognitionRef.current?.stop();
      return;
    }
    const Ctor = getRecognitionCtor()!;
    const rec = new Ctor();
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.continuous = false;
    rec.onresult = (e: any) => {
      const transcript = Array.from(e.results)
        .map((r: any) => r[0]?.transcript)
        .join(" ")
        .trim();
      if (transcript) {
        setInput("");
        send(transcript);
      }
    };
    rec.onend = () => setListening(false);
    rec.onerror = (e: any) => {
      setListening(false);
      const err = e?.error;
      if (err === "not-allowed" || err === "service-not-allowed") {
        setError("Microphone permission was denied. Please allow mic access in your browser settings.");
      } else if (err === "no-speech") {
        setError("I didn't catch that. Please try again.");
      } else if (err && err !== "aborted") {
        setError(`Voice input error: ${err}`);
      }
    };
    recognitionRef.current = rec;
    setError(null);
    setListening(true);
    try {
      rec.start();
    } catch (err) {
      setListening(false);
      setError("Couldn't start voice input. Please try again.");
    }
  };

  return (
    <>
      {/* Floating button */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat assistant" : "Open chat assistant"}
        className="fixed bottom-24 right-5 z-40 group"
      >
        {!open && (
          <span className="absolute inset-0 rounded-full bg-solar-orange animate-ping opacity-30" />
        )}
        <span className="relative flex items-center justify-center h-14 w-14 rounded-full bg-solar-orange text-white shadow-elegant hover:scale-110 transition-transform">
          {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-7 w-7" />}
        </span>
      </button>

      {/* Panel */}
      <div
        className={cn(
          "fixed z-40 transition-all duration-300 origin-bottom-right",
          open
            ? "opacity-100 scale-100 pointer-events-auto"
            : "opacity-0 scale-95 pointer-events-none",
          "bottom-44 right-5 w-[calc(100vw-2.5rem)] max-w-sm sm:max-w-md",
          "max-sm:bottom-24 max-sm:right-3 max-sm:left-3 max-sm:w-auto max-sm:max-w-none",
        )}
      >
        <div className="rounded-2xl bg-background border border-border shadow-elegant overflow-hidden flex flex-col h-[70vh] max-h-[600px]">
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 bg-solar-navy text-white">
            <div className="h-9 w-9 rounded-full bg-solar-orange flex items-center justify-center font-bold">
              B
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm leading-tight">Big Tech Solar Assistant</p>
              <p className="text-xs text-white/70 leading-tight">
                Ask anything about solar
              </p>
            </div>
            {ttsSupported && (
              <button
                onClick={() => {
                  setVoiceOut((v) => {
                    const next = !v;
                    if (!next) {
                      window.speechSynthesis.cancel();
                    } else {
                      // Prime TTS on user gesture (required by iOS Safari)
                      try {
                        window.speechSynthesis.cancel();
                        const u = new SpeechSynthesisUtterance(" ");
                        u.volume = 0;
                        window.speechSynthesis.speak(u);
                      } catch {}
                    }
                    return next;
                  });
                }}
                aria-label={voiceOut ? "Mute voice" : "Enable voice"}
                className="h-8 w-8 rounded-full hover:bg-white/10 flex items-center justify-center"
              >
                {voiceOut ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </button>
            )}
            <button
              onClick={() => {
                if (ttsSupported) window.speechSynthesis.cancel();
                recognitionRef.current?.stop();
                setOpen(false);
              }}
              aria-label="Close chat"
              className="h-8 w-8 rounded-full hover:bg-white/10 flex items-center justify-center"
            >
              <X className="text-slate-50 h-[20px] w-[20px]" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-solar-gray/40">
            {messages.length === 0 && (
              <div className="space-y-3">
                <div className="rounded-2xl bg-background border border-border px-3 py-2 text-sm text-solar-text">
                  Hi! I'm the Big Tech Solar assistant. Ask me about solar systems, net metering, pricing, or our services.
                </div>
                <div className="flex flex-wrap gap-2">
                  {STARTERS.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="text-xs px-3 py-1.5 rounded-full bg-background border border-border hover:border-solar-orange hover:text-solar-orange transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((m, i) => (
              <div
                key={i}
                className={cn(
                  "flex",
                  m.role === "user" ? "justify-end" : "justify-start",
                )}
              >
                <div
                  className={cn(
                    "max-w-[85%] rounded-2xl px-3 py-2 text-sm",
                    m.role === "user"
                      ? "bg-solar-orange text-white"
                      : "bg-background border border-border text-solar-text",
                  )}
                >
                  {m.role === "assistant" ? (
                    <div className="prose prose-sm max-w-none prose-p:my-1 prose-ul:my-1 prose-ol:my-1 prose-headings:my-1">
                      <ReactMarkdown>{m.content || "…"}</ReactMarkdown>
                    </div>
                  ) : (
                    <p className="whitespace-pre-wrap">{m.content}</p>
                  )}
                </div>
              </div>
            ))}

            {loading && messages[messages.length - 1]?.role === "user" && (
              <div className="flex justify-start">
                <div className="rounded-2xl bg-background border border-border px-3 py-2 text-sm text-solar-text-muted flex items-center gap-2">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" /> Thinking…
                </div>
              </div>
            )}

            {error && (
              <div className="rounded-xl bg-destructive/10 border border-destructive/30 text-destructive text-xs px-3 py-2">
                {error}
              </div>
            )}
          </div>

          {/* Footer / input */}
          <div className="border-t border-border bg-background px-3 py-2 space-y-2">
            <div className="flex items-end gap-2">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send(input);
                  }
                }}
                rows={1}
                placeholder={listening ? "Listening…" : "Type your question…"}
                className="flex-1 resize-none rounded-xl border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-solar-orange/40 max-h-32"
              />
              {speechSupported && (
                <button
                  type="button"
                  onClick={toggleListen}
                  aria-label={listening ? "Stop listening" : "Start voice input"}
                  className={cn(
                    "h-10 w-10 rounded-xl flex items-center justify-center border transition-colors",
                    listening
                      ? "bg-solar-orange text-white border-solar-orange animate-pulse"
                      : "bg-background border-border hover:border-solar-orange hover:text-solar-orange",
                  )}
                >
                  {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                </button>
              )}
              <Button
                type="button"
                onClick={() => send(input)}
                disabled={!input.trim() || loading}
                className="h-10 w-10 p-0 rounded-xl bg-solar-orange hover:bg-solar-orange/90 text-white"
                aria-label="Send message"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex items-center justify-between text-[11px] text-solar-text-muted px-1">
              <span>AI answers — not a substitute for a site survey.</span>
              <a
                href={whatsappLink("Hi Big Tech Solar, I'd like to talk to a human.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-solar-orange"
              >
                <Phone className="h-3 w-3" /> Talk to a human
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}