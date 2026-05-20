import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WhatsAppFAB } from "./WhatsAppFAB";
import { ChatWidget } from "./ChatWidget";
import { useReveal } from "@/hooks/useReveal";

interface SiteLayoutProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
  jsonLd?: object | object[];
}

const SITE_URL = "https://bigtechsolar.pk";
const BRAND = "Big Tech Solar";

function upsertMeta(selector: string, create: () => HTMLElement, set: (el: HTMLElement) => void) {
  let el = document.head.querySelector(selector) as HTMLElement | null;
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  set(el);
}

export function SiteLayout({ children, title, description, jsonLd }: SiteLayoutProps) {
  const ref = useReveal();
  const loc = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [loc.pathname]);

  useEffect(() => {
    const fullTitle = title
      ? title.toLowerCase().includes(BRAND.toLowerCase())
        ? title
        : `${title} | ${BRAND}`
      : `${BRAND} | Lahore's Premier Solar Installation Company`;
    document.title = fullTitle;

    const url = `${SITE_URL}${loc.pathname}`;

    if (description) {
      upsertMeta(
        'meta[name="description"]',
        () => Object.assign(document.createElement("meta"), { name: "description" }),
        (el) => el.setAttribute("content", description),
      );
    }

    // Per-route Open Graph
    upsertMeta(
      'meta[property="og:title"]',
      () => { const m = document.createElement("meta"); m.setAttribute("property", "og:title"); return m; },
      (el) => el.setAttribute("content", fullTitle),
    );
    if (description) {
      upsertMeta(
        'meta[property="og:description"]',
        () => { const m = document.createElement("meta"); m.setAttribute("property", "og:description"); return m; },
        (el) => el.setAttribute("content", description),
      );
    }
    upsertMeta(
      'meta[property="og:url"]',
      () => { const m = document.createElement("meta"); m.setAttribute("property", "og:url"); return m; },
      (el) => el.setAttribute("content", url),
    );
    upsertMeta(
      'meta[name="twitter:title"]',
      () => { const m = document.createElement("meta"); m.setAttribute("name", "twitter:title"); return m; },
      (el) => el.setAttribute("content", fullTitle),
    );
    if (description) {
      upsertMeta(
        'meta[name="twitter:description"]',
        () => { const m = document.createElement("meta"); m.setAttribute("name", "twitter:description"); return m; },
        (el) => el.setAttribute("content", description),
      );
    }

    // Self-referencing canonical
    let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", url);

    // Per-route JSON-LD (e.g. LocalBusiness for area pages)
    const existing = document.head.querySelectorAll('script[data-route-jsonld="true"]');
    existing.forEach((n) => n.remove());
    if (jsonLd) {
      const blocks = Array.isArray(jsonLd) ? jsonLd : [jsonLd];
      blocks.forEach((b) => {
        const s = document.createElement("script");
        s.setAttribute("type", "application/ld+json");
        s.setAttribute("data-route-jsonld", "true");
        s.text = JSON.stringify(b);
        document.head.appendChild(s);
      });
    }
  }, [title, description, jsonLd, loc.pathname]);

  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppFAB />
      <ChatWidget />
    </div>
  );
}