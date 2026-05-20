import { AreaPageTemplate } from "@/components/areas/AreaPageTemplate";
import { getAreaBySlug } from "@/data/areas";

const SolarGulbergLahore = () => {
  const area = getAreaBySlug("solar-gulberg-lahore")!;
  return <AreaPageTemplate area={area} />;
};

export default SolarGulbergLahore;
