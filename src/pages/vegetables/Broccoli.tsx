
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProduceGuideTemplate from "@/components/ui/ProduceGuideTemplate";
import { broccoliData } from "@/lib/produce-catalog";

const Broccoli = () => {
  return (
    <>
      <Navbar />
      
      <main className="pt-32 pb-20">
        <ProduceGuideTemplate produce={broccoliData} />
      </main>
      
      <Footer />
    </>
  );
};

export default Broccoli;
