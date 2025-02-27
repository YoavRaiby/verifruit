
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProduceGuideTemplate from "@/components/ui/ProduceGuideTemplate";
import { tomatoData } from "@/lib/produce-catalog";

const Tomato = () => {
  return (
    <>
      <Navbar />
      
      <main className="pt-32 pb-20">
        <ProduceGuideTemplate produce={tomatoData} />
      </main>
      
      <Footer />
    </>
  );
};

export default Tomato;
