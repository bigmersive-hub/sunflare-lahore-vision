import { AreaPageTemplate } from "@/components/areas/AreaPageTemplate";
import { getAreaBySlug } from "@/data/areas";

const SolarDhaLahore = () => {
  const area = getAreaBySlug("solar-dha-lahore")!;
  return <AreaPageTemplate area={area} />;
};

export default SolarDhaLahore;
