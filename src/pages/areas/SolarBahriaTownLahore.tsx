import { AreaPageTemplate } from "@/components/areas/AreaPageTemplate";
import { getAreaBySlug } from "@/data/areas";

const SolarBahriaTownLahore = () => {
  const area = getAreaBySlug("solar-bahria-town-lahore")!;
  return <AreaPageTemplate area={area} />;
};

export default SolarBahriaTownLahore;
