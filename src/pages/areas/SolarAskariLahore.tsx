import { AreaPageTemplate } from "@/components/areas/AreaPageTemplate";
import { getAreaBySlug } from "@/data/areas";

const SolarAskariLahore = () => {
  const area = getAreaBySlug("solar-askari-lahore")!;
  return <AreaPageTemplate area={area} />;
};

export default SolarAskariLahore;
