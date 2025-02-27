
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProduceGuideTemplate from "@/components/ui/ProduceGuideTemplate";
import { carrotData } from "@/lib/produce-catalog";

const Carrot = () => {
  return (
    <>
      <Navbar />
      
      <main className="pt-32 pb-20">
        <ProduceGuideTemplate produce={carrotData} />
      </main>
      
      <Footer />
    </>
  );
};

export default Carrot;
