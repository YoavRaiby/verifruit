
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProduceGuideTemplate from "@/components/ui/ProduceGuideTemplate";
import { kiwiData } from "@/lib/produce-catalog";

const Kiwi = () => {
  return (
    <>
      <Navbar />
      
      <main className="pt-32 pb-20">
        <ProduceGuideTemplate produce={kiwiData} />
      </main>
      
      <Footer />
    </>
  );
};

export default Kiwi;
