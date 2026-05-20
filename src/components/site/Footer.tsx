import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import logo from "@/assets/logo.png";
import { CONTACT, mailLink, telLink, whatsappLink } from "@/lib/contact";
import { AREAS } from "@/data/areas";

const cols = [
  {
    title: "Residential Solar",
    links: [
      { label: "Residential Systems", to: "/residential-solar" },
      { label: "Commercial/Industrial Systems", to: "/commercial-industrial-solar" },
    ],
  },
  {
    title: "Energy Solutions",
    links: [
      { label: "Solar Panels", to: "/solar-panels" },
      { label: "Battery Storage", to: "/battery-storage" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "About Us", to: "/about" },
      { label: "Why Big Tech Solar", to: "/about/why-big-tech-solar" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact Us", to: "/contact" },
      { label: "Talk to an Expert", to: "/talk-to-expert" },
      { label: "Solar Calculators", to: "/calculators" },
      { label: "Our Projects", to: "/projects" },
    ],
  },
  {
    title: "Areas We Serve",
    links: [
      { label: "All Areas", to: "/areas" },
      ...AREAS.map((a) => ({ label: a.name, to: `/${a.slug}` })),
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-solar-navy text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-mesh opacity-40 pointer-events-none" />
      <div className="container-bts relative section-pad">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-white rounded-full p-2">
                <img src={logo} alt="Big Tech Solar" className="h-10 w-auto" />
              </span>
              <span className="font-display text-xl">Big Tech Solar</span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Lahore's premier solar installation & battery storage company. Powering a brighter future, one rooftop at a time.
            </p>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="label-caps text-solar-orange mb-4 text-white">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-white/80 hover:text-solar-orange transition-colors text-sm">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 grid gap-4 md:grid-cols-3 text-sm text-white/80">
          <a href={telLink} className="flex items-center gap-2 hover:text-solar-orange">
            <Phone className="h-4 w-4 text-solar-orange" /> {CONTACT.phoneDisplay}
          </a>
          <a href={mailLink} className="flex items-center gap-2 hover:text-solar-orange">
            <Mail className="h-4 w-4 text-solar-orange" /> {CONTACT.email}
          </a>
          <a href={CONTACT.mapsLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-solar-orange">
            <MapPin className="h-4 w-4 text-solar-orange" /> {CONTACT.address}
          </a>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>© {new Date().getFullYear()} Big Tech Solar, Lahore. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href={whatsappLink("Hi Big Tech Solar, I'd like to know more.")} target="_blank" rel="noreferrer" className="hover:text-solar-orange">
              WhatsApp
            </a>
            <Link to="/contact" className="hover:text-solar-orange">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}