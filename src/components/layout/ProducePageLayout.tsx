
import * as React from "react";
import { ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";

interface ProducePageLayoutProps {
  children: React.ReactNode;
  title: string;
  category: "fruits" | "vegetables";
}

const ProducePageLayout = ({ children, title, category }: ProducePageLayoutProps) => {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  
  return (
    <>
      <Navbar />
      
      <main className="pt-20 sm:pt-24 pb-12 sm:pb-20 min-h-screen">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-6 sm:mb-8">
            <Button
              variant="ghost" 
              onClick={() => navigate(-1 as any)}
              className="group p-2 self-start hover:bg-primary/10 mobile-tap-target"
              aria-label="Go back"
            >
              <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5 text-primary transition-transform group-hover:-translate-x-1" />
            </Button>
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">{title}</h1>
              
              <Link 
                to="/guides" 
                className="text-xs sm:text-sm text-primary hover:underline mt-2 sm:mt-0"
              >
                Back to all {category}
              </Link>
            </div>
          </div>
          
          {children}
        </div>
      </main>
      
      <Footer />
    </>
  );
};

export default ProducePageLayout;
