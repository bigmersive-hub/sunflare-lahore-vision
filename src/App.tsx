import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import Contact from "./pages/Contact.tsx";
import ComingSoon from "./pages/ComingSoon.tsx";
import ResidentialSolar from "./pages/ResidentialSolar.tsx";
import CommercialSolar from "./pages/CommercialSolar.tsx";
import SolarPanels from "./pages/SolarPanels.tsx";
import BatteryStorage from "./pages/BatteryStorage.tsx";
import About from "./pages/About.tsx";
import WhyBigTechSolar from "./pages/WhyBigTechSolar.tsx";
import TalkToExpert from "./pages/TalkToExpert.tsx";
import Calculators from "./pages/Calculators.tsx";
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
          <Route path="/residential-solar" element={<ResidentialSolar />} />
          <Route path="/commercial-industrial-solar" element={<CommercialSolar />} />
          <Route path="/how-solar-works" element={<ComingSoon title="How Solar Works" eyebrow="The Science, Simplified" subtitle="From sunlight to your AC, in 5 simple steps." image={IMG.heroSun} />} />
          <Route path="/installation-process" element={<ComingSoon title="Installation Process" eyebrow="What to Expect" subtitle="From first call to system go-live, in 7 clear steps." image={IMG.heroInstall} />} />
          <Route path="/solar-panels" element={<SolarPanels />} />
          <Route path="/battery-storage" element={<BatteryStorage />} />
          <Route path="/about" element={<About />} />
          <Route path="/about/why-big-tech-solar" element={<WhyBigTechSolar />} />
          <Route path="/why-big-tech-solar" element={<WhyBigTechSolar />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/talk-to-expert" element={<TalkToExpert />} />
          <Route path="/calculators" element={<Calculators />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
