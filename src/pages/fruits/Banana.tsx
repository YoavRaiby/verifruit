
import ProducePageLayout from "@/components/layout/ProducePageLayout";
import ProduceGuideTemplate from "@/components/ui/ProduceGuideTemplate";
import { bananaData } from "@/lib/produce-catalog";

const Banana = () => {
  return (
    <ProducePageLayout title="Banana" category="fruits">
      <ProduceGuideTemplate produce={bananaData} />
    </ProducePageLayout>
  );
};

export default Banana;
