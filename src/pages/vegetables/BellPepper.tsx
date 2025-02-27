
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProduceGuideTemplate from "@/components/ui/ProduceGuideTemplate";
import { bellPepperData } from "@/lib/produce-catalog";

const BellPepper = () => {
  return (
    <>
      <Navbar />
      
      <main className="pt-32 pb-20">
        <ProduceGuideTemplate produce={bellPepperData} />
      </main>
      
      <Footer />
    </>
  );
};

export default BellPepper;
