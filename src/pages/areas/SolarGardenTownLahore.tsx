import { AreaPageTemplate } from "@/components/areas/AreaPageTemplate";
import { getAreaBySlug } from "@/data/areas";

const SolarGardenTownLahore = () => {
  const area = getAreaBySlug("solar-garden-town-lahore")!;
  return <AreaPageTemplate area={area} />;
};

export default SolarGardenTownLahore;
