
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProduceGuideTemplate from "@/components/ui/ProduceGuideTemplate";
import { mangoData } from "@/lib/produce-catalog";

const Mango = () => {
  return (
    <>
      <Navbar />
      
      <main className="pt-32 pb-20">
        <ProduceGuideTemplate produce={mangoData} />
      </main>
      
      <Footer />
    </>
  );
};

export default Mango;
