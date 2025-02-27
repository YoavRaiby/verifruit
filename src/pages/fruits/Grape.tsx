
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProduceGuideTemplate from "@/components/ui/ProduceGuideTemplate";
import { grapeData } from "@/lib/produce-catalog";

const Grape = () => {
  return (
    <>
      <Navbar />
      
      <main className="pt-32 pb-20">
        <ProduceGuideTemplate produce={grapeData} />
      </main>
      
      <Footer />
    </>
  );
};

export default Grape;
