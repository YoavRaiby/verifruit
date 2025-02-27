
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProduceGuideTemplate from "@/components/ui/ProduceGuideTemplate";
import { pineappleData } from "@/lib/produce-catalog";

const Pineapple = () => {
  return (
    <>
      <Navbar />
      
      <main className="pt-32 pb-20">
        <ProduceGuideTemplate produce={pineappleData} />
      </main>
      
      <Footer />
    </>
  );
};

export default Pineapple;
