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
import Areas from "./pages/Areas.tsx";
import SolarDhaLahore from "./pages/areas/SolarDhaLahore.tsx";
import SolarGulbergLahore from "./pages/areas/SolarGulbergLahore.tsx";
import SolarJoharTownLahore from "./pages/areas/SolarJoharTownLahore.tsx";
import SolarBahriaTownLahore from "./pages/areas/SolarBahriaTownLahore.tsx";
import SolarModelTownLahore from "./pages/areas/SolarModelTownLahore.tsx";
import SolarAskariLahore from "./pages/areas/SolarAskariLahore.tsx";
import SolarWapdaTownLahore from "./pages/areas/SolarWapdaTownLahore.tsx";
import SolarGardenTownLahore from "./pages/areas/SolarGardenTownLahore.tsx";
import SolarValenciaTownLahore from "./pages/areas/SolarValenciaTownLahore.tsx";
import SolarLakeCityLahore from "./pages/areas/SolarLakeCityLahore.tsx";
import Projects from "./pages/Projects.tsx";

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
          <Route path="/areas" element={<Areas />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/solar-dha-lahore" element={<SolarDhaLahore />} />
          <Route path="/solar-gulberg-lahore" element={<SolarGulbergLahore />} />
          <Route path="/solar-johar-town-lahore" element={<SolarJoharTownLahore />} />
          <Route path="/solar-bahria-town-lahore" element={<SolarBahriaTownLahore />} />
          <Route path="/solar-model-town-lahore" element={<SolarModelTownLahore />} />
          <Route path="/solar-askari-lahore" element={<SolarAskariLahore />} />
          <Route path="/solar-wapda-town-lahore" element={<SolarWapdaTownLahore />} />
          <Route path="/solar-garden-town-lahore" element={<SolarGardenTownLahore />} />
          <Route path="/solar-valencia-town-lahore" element={<SolarValenciaTownLahore />} />
          <Route path="/solar-lake-city-lahore" element={<SolarLakeCityLahore />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
