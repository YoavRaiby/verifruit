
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
      
      <main className="pt-16 sm:pt-20 md:pt-24 pb-10 sm:pb-16 min-h-screen">
        <div className="container mx-auto px-3 sm:px-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-4 sm:mb-6 md:mb-8">
            <Button
              variant="ghost" 
              onClick={() => navigate(-1)}
              className="group p-1 sm:p-2 self-start hover:bg-primary/10 touch-manipulation"
              aria-label="Go back"
            >
              <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5 text-primary transition-transform group-hover:-translate-x-1" />
            </Button>
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full">
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold">{title}</h1>
              
              <Link 
                to="/guides" 
                className="text-xs sm:text-sm text-primary hover:underline mt-1 sm:mt-0"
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
