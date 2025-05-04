
import { ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Button } from "@/components/ui/button";

interface ProducePageLayoutProps {
  children: React.ReactNode;
  title: string;
  category: "fruits" | "vegetables";
}

const ProducePageLayout = ({ children, title, category }: ProducePageLayoutProps) => {
  const navigate = useNavigate();
  
  return (
    <>
      <Navbar />
      
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-8">
            <Button
              variant="ghost" 
              onClick={() => navigate(-1 as any)}
              className="group p-2 hover:bg-primary/10"
              aria-label="Go back"
            >
              <ArrowLeft className="h-5 w-5 text-primary transition-transform group-hover:-translate-x-1" />
            </Button>
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full">
              <h1 className="text-3xl md:text-4xl font-bold">{title}</h1>
              
              <Link 
                to="/guides" 
                className="text-sm text-primary hover:underline mt-2 sm:mt-0"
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
