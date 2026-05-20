import { AreaPageTemplate } from "@/components/areas/AreaPageTemplate";
import { getAreaBySlug } from "@/data/areas";

const SolarWapdaTownLahore = () => {
  const area = getAreaBySlug("solar-wapda-town-lahore")!;
  return <AreaPageTemplate area={area} />;
};

export default SolarWapdaTownLahore;
