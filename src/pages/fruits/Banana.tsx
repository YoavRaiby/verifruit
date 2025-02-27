
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProduceGuideTemplate from "@/components/ui/ProduceGuideTemplate";
import { bananaData } from "@/lib/produce-catalog";

const Banana = () => {
  return (
    <>
      <Navbar />
      
      <main className="pt-32 pb-20">
        <ProduceGuideTemplate produce={bananaData} />
      </main>
      
      <Footer />
    </>
  );
};

export default Banana;
