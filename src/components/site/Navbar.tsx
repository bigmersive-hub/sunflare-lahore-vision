import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo-new.png";
import { QuoteDialog } from "./QuoteDialog";
import { AREAS } from "@/data/areas";

type NavGroup = {
  label: string;
  to?: string;
  items?: { label: string; to: string }[];
};

const NAV: NavGroup[] = [
  {
    label: "Residential Solar",
    items: [
      { label: "Residential Overview", to: "/residential-solar" },
      { label: "All Areas We Serve", to: "/areas" },
      ...AREAS.map((a) => ({ label: a.name, to: `/${a.slug}` })),
    ],
  },
  {
    label: "Commercial / Industrial",
    to: "/commercial-industrial-solar",
  },
  {
    label: "Calculators",
    to: "/calculators",
  },
  {
    label: "Projects",
    to: "/projects",
  },
  {
    label: "Energy Solutions",
    items: [
      { label: "Better Solar Panels", to: "/solar-panels" },
      { label: "Solar Battery Storage", to: "/battery-storage" },
    ],
  },
  {
    label: "About",
    items: [
      { label: "About Us", to: "/about" },
      { label: "Why Big Tech Solar", to: "/about/why-big-tech-solar" },
    ],
  },
  {
    label: "Support",
    items: [
      { label: "Contact Us", to: "/contact" },
      { label: "Talk to an Expert", to: "/talk-to-expert" },
    ],
  },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const loc = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [loc.pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-solar-navy/95 backdrop-blur-md shadow-elegant"
            : "bg-gradient-to-b from-solar-navy/70 to-transparent"
        )}
      >
        <div className="container-bts flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-3 group" aria-label="Big Tech Solar — Home">
            <span className="bg-slate-50 rounded-2xl p-1.5 md:p-2 shadow-md transition-transform group-hover:scale-105">
              <img src={logo} alt="Big Tech Solar" className="h-10 md:h-12 w-auto" />
            </span>
            <span className="hidden lg:block font-display text-white text-lg leading-tight">
              Big Tech <span className="text-solar-orange">Solar</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV.map((group) => (
              group.items ? (
                <DesktopDropdown key={group.label} group={group} />
              ) : (
                <NavLink
                  key={group.label}
                  to={group.to!}
                  className={({ isActive }) =>
                    cn(
                      "px-3 py-2 text-sm font-semibold transition-colors",
                      isActive ? "text-white" : "text-white/90 hover:text-white"
                    )
                  }
                >
                  {group.label}
                </NavLink>
              )
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              onClick={() => setQuoteOpen(true)}
              className="hidden sm:inline-flex bg-solar-orange hover:bg-solar-orange/90 text-white font-semibold rounded-full px-5 shadow-glow"
            >
              Get Started
            </Button>
            <button
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden text-white p-2 -mr-2"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-solar-navy/98 backdrop-blur-md transition-opacity lg:hidden",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        <div className="container-bts pt-24 pb-10 h-full overflow-y-auto">
          <div className="space-y-2">
            {NAV.map((group) => (
              group.items ? (
              <details key={group.label} className="group border-b border-white/10 py-3">
                <summary className="flex items-center justify-between cursor-pointer text-white font-semibold text-lg list-none">
                  {group.label}
                  <ChevronDown className="h-5 w-5 text-solar-orange transition-transform group-open:rotate-180" />
                </summary>
                <div className="mt-3 pl-2 space-y-2">
                  {group.items.map((it) => (
                    <NavLink
                      key={it.to}
                      to={it.to}
                      className="block text-white/80 hover:text-solar-orange py-1.5"
                    >
                      {it.label}
                    </NavLink>
                  ))}
                </div>
              </details>
              ) : (
                <NavLink
                  key={group.label}
                  to={group.to!}
                  className="block border-b border-white/10 py-4 text-white font-semibold text-lg"
                >
                  {group.label}
                </NavLink>
              )
            ))}
          </div>
          <Button
            onClick={() => {
              setOpen(false);
              setQuoteOpen(true);
            }}
            className="mt-8 w-full bg-solar-orange hover:bg-solar-orange/90 text-white font-semibold rounded-full h-12 shadow-glow"
          >
            Get Started
          </Button>
        </div>
      </div>

      <QuoteDialog open={quoteOpen} onOpenChange={setQuoteOpen} />
    </>
  );
}

function DesktopDropdown({ group }: { group: NavGroup }) {
  return (
    <div className="relative group">
      <button className="flex items-center gap-1 px-3 py-2 text-white/90 hover:text-white text-sm font-semibold transition-colors">
        {group.label}
        <ChevronDown className="h-4 w-4 opacity-70 group-hover:translate-y-0.5 transition-transform" />
      </button>
      <div className="absolute left-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all min-w-[240px]">
        <div className="bg-white rounded-xl shadow-elegant p-2 border border-border max-h-[75vh] overflow-y-auto">
          {group.items.map((it) => (
            <NavLink
              key={it.to}
              to={it.to}
              className={({ isActive }) =>
                cn(
                  "block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  isActive
                    ? "bg-solar-orange/10 text-solar-orange"
                    : "text-solar-text hover:bg-solar-gray hover:text-solar-orange"
                )
              }
            >
              {it.label}
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  );
}