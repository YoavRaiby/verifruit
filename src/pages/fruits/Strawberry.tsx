
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProduceGuideTemplate from "@/components/ui/ProduceGuideTemplate";
import { strawberryData } from "@/lib/produce-catalog";

const Strawberry = () => {
  return (
    <>
      <Navbar />
      
      <main className="pt-32 pb-20">
        <ProduceGuideTemplate produce={strawberryData} />
      </main>
      
      <Footer />
    </>
  );
};

export default Strawberry;
