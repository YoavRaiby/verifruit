
import ProducePageLayout from "@/components/layout/ProducePageLayout";
import ProduceGuideTemplate from "@/components/ui/ProduceGuideTemplate";
import { bellPepperData } from "@/lib/produce-catalog";

const BellPepper = () => {
  return (
    <ProducePageLayout title="Bell Pepper" category="vegetables">
      <ProduceGuideTemplate produce={bellPepperData} />
    </ProducePageLayout>
  );
};

export default BellPepper;
