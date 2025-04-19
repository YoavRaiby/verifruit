
import ProducePageLayout from "@/components/layout/ProducePageLayout";
import ProduceGuideTemplate from "@/components/ui/ProduceGuideTemplate";
import { carrotData } from "@/lib/produce-catalog";

const Carrot = () => {
  return (
    <ProducePageLayout title="Carrot" category="vegetables">
      <ProduceGuideTemplate produce={carrotData} />
    </ProducePageLayout>
  );
};

export default Carrot;
