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
}

export function SiteLayout({ children, title, description }: SiteLayoutProps) {
  const ref = useReveal();
  const loc = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [loc.pathname]);

  useEffect(() => {
    if (title) document.title = `${title} | Big Tech Solar`;
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", "description");
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", description);
    }
  }, [title, description]);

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