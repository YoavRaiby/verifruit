
import ProducePageLayout from "@/components/layout/ProducePageLayout";
import ProduceGuideTemplate from "@/components/ui/ProduceGuideTemplate";
import { tomatoData } from "@/lib/produce-catalog";

const Tomato = () => {
  return (
    <ProducePageLayout title="Tomato" category="vegetables">
      <ProduceGuideTemplate produce={tomatoData} />
    </ProducePageLayout>
  );
};

export default Tomato;
