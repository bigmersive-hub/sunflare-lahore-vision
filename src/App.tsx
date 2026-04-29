import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import Contact from "./pages/Contact.tsx";
import ComingSoon from "./pages/ComingSoon.tsx";
import Admin from "./pages/Admin.tsx";
import AdminLogin from "./pages/AdminLogin.tsx";
import { IMG } from "@/lib/images";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/residential-solar" element={<ComingSoon title="Residential Solar" eyebrow="For Lahore Homes" subtitle="Get a free solar savings estimate for your home." image={IMG.heroFamily} />} />
          <Route path="/how-solar-works" element={<ComingSoon title="How Solar Works" eyebrow="The Science, Simplified" subtitle="From sunlight to your AC, in 5 simple steps." image={IMG.heroSun} />} />
          <Route path="/installation-process" element={<ComingSoon title="Installation Process" eyebrow="What to Expect" subtitle="From first call to system go-live, in 7 clear steps." image={IMG.heroInstall} />} />
          <Route path="/solar-panels" element={<ComingSoon title="Better Solar Panels" eyebrow="Premium Hardware" subtitle="Tier-1 Mono PERC panels engineered for Lahore's climate." image={IMG.heroPanelsClose} />} />
          <Route path="/battery-storage" element={<ComingSoon title="Solar Battery Storage" eyebrow="Beat Load Shedding" subtitle="LiFePO4 lithium batteries — silent, safe, 10-year warranty." image={IMG.heroBatteryRoom} />} />
          <Route path="/about" element={<ComingSoon title="About Big Tech Solar" eyebrow="Our Story" subtitle="Lahore's most trusted solar company, committed to reliable and sustainable energy." image={IMG.heroTeam} />} />
          <Route path="/about/history" element={<ComingSoon title="Our Journey" eyebrow="History" subtitle="From a single installation to Lahore's premier solar brand." image={IMG.heroJourney} />} />
          <Route path="/about/why-big-tech-solar" element={<ComingSoon title="Why Big Tech Solar" eyebrow="What Sets Us Apart" subtitle="Premium products, certified installs, lifetime support." image={IMG.heroPremium} />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/talk-to-expert" element={<ComingSoon title="Talk to a Solar Expert" eyebrow="Free Consultation" subtitle="Personalized advice from Lahore-based solar specialists — no obligation." image={IMG.heroConsultant} />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<Admin />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
