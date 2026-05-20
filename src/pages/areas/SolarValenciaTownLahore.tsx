import { AreaPageTemplate } from "@/components/areas/AreaPageTemplate";
import { getAreaBySlug } from "@/data/areas";

const SolarValenciaTownLahore = () => {
  const area = getAreaBySlug("solar-valencia-town-lahore")!;
  return <AreaPageTemplate area={area} />;
};

export default SolarValenciaTownLahore;
