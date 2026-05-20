import { AreaPageTemplate } from "@/components/areas/AreaPageTemplate";
import { getAreaBySlug } from "@/data/areas";

const SolarLakeCityLahore = () => {
  const area = getAreaBySlug("solar-lake-city-lahore")!;
  return <AreaPageTemplate area={area} />;
};

export default SolarLakeCityLahore;
