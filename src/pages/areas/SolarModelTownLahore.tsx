import { AreaPageTemplate } from "@/components/areas/AreaPageTemplate";
import { getAreaBySlug } from "@/data/areas";

const SolarModelTownLahore = () => {
  const area = getAreaBySlug("solar-model-town-lahore")!;
  return <AreaPageTemplate area={area} />;
};

export default SolarModelTownLahore;
