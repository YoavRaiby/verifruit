
import ProducePageLayout from "@/components/layout/ProducePageLayout";
import ProduceGuideTemplate from "@/components/ui/ProduceGuideTemplate";
import { broccoliData } from "@/lib/produce-catalog";

const Broccoli = () => {
  return (
    <ProducePageLayout title="Broccoli" category="vegetables">
      <ProduceGuideTemplate produce={broccoliData} />
    </ProducePageLayout>
  );
};

export default Broccoli;
