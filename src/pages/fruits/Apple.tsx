
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProduceGuideTemplate from "@/components/ui/ProduceGuideTemplate";
import { appleData } from "@/lib/produce-catalog";

const Apple = () => {
  return (
    <>
      <Navbar />
      
      <main className="pt-32 pb-20">
        <ProduceGuideTemplate produce={appleData} />
      </main>
      
      <Footer />
    </>
  );
};

export default Apple;
