
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { allProduce } from "@/lib/produce-catalog";

const ProduceGuides = () => {
  const [activeTab, setActiveTab] = useState<"fruits" | "vegetables">("fruits");
  
  return (
    <>
      <Navbar />
      
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
              Freshness Guides
            </span>
            
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Comprehensive Produce Guides
            </h1>
            
            <p className="text-muted-foreground text-lg">
              Detailed information on selecting, storing, and enjoying produce at its peak freshness.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-center gap-4 mb-12">
              <Button
                onClick={() => setActiveTab("fruits")}
                variant={activeTab === "fruits" ? "default" : "outline"}
                className={`px-8 ${activeTab === "fruits" ? "bg-primary text-white" : ""}`}
              >
                Fruits
              </Button>
              
              <Button
                onClick={() => setActiveTab("vegetables")}
                variant={activeTab === "vegetables" ? "default" : "outline"}
                className={`px-8 ${activeTab === "vegetables" ? "bg-primary text-white" : ""}`}
              >
                Vegetables
              </Button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-16">
              {allProduce[activeTab].map((item) => (
                <Link 
                  to={`/${activeTab}/${item.id}`} 
                  key={item.id}
                  className="bg-secondary rounded-xl overflow-hidden transition-all duration-300 hover:shadow-md group"
                >
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <img 
                      src={item.data.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                      <h3 className="text-white text-xl font-medium p-6">{item.name}</h3>
                    </div>
                  </div>
                  
                  <div className="p-5">
                    <p className="text-muted-foreground line-clamp-2">
                      {item.data.heroDescription.split('.')[0]}...
                    </p>
                    
                    <div className="mt-4 flex justify-between items-center">
                      <span className="text-sm text-primary font-medium">
                        {item.data.ripeness ? `${item.data.ripeness.length} ripeness stages` : 'Selection guide'}
                      </span>
                      
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="24" 
                        height="24" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                        className="size-5 text-primary/70"
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            
            <div className="text-center">
              <Button asChild size="lg" className="rounded-full px-8 bg-primary text-white">
                <Link to="/scan">
                  Scan Your Produce
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </>
  );
};

export default ProduceGuides;
