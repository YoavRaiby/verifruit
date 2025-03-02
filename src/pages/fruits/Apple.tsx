
import ProducePageLayout from "@/components/layout/ProducePageLayout";
import ProduceGuideTemplate from "@/components/ui/ProduceGuideTemplate";
import { appleData } from "@/lib/produce-catalog";

const Apple = () => {
  return (
    <ProducePageLayout title="Apple" category="fruits">
      <ProduceGuideTemplate produce={appleData} />
    </ProducePageLayout>
  );
};

export default Apple;
