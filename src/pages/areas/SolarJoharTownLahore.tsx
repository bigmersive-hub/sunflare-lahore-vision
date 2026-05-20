import { AreaPageTemplate } from "@/components/areas/AreaPageTemplate";
import { getAreaBySlug } from "@/data/areas";

const SolarJoharTownLahore = () => {
  const area = getAreaBySlug("solar-johar-town-lahore")!;
  return <AreaPageTemplate area={area} />;
};

export default SolarJoharTownLahore;
