
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ScannerInterface from "@/components/ui/ScannerInterface";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { allProduce } from "@/lib/produce-catalog";

const Scan = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("fruits");
  
  return (
    <>
      <Navbar />
      
      <main className="pt-32 pb-20 min-h-screen">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
              AI Scanner
            </span>
            
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Scan Your Produce
            </h1>
            
            <p className="text-muted-foreground text-lg">
              Take a clear photo of your fruit or vegetable to get an instant freshness analysis
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="md:col-span-1">
              <div className="bg-secondary rounded-xl p-6 sticky top-24">
                <h2 className="text-xl font-semibold mb-4">Choose Type</h2>
                
                <div className="flex gap-2 mb-6">
                  <Button
                    variant={selectedCategory === "fruits" ? "default" : "outline"}
                    onClick={() => setSelectedCategory("fruits")}
                    className={`flex-1 ${
                      selectedCategory === "fruits" ? "bg-primary text-white" : ""
                    }`}
                  >
                    Fruits
                  </Button>
                  
                  <Button
                    variant={selectedCategory === "vegetables" ? "default" : "outline"}
                    onClick={() => setSelectedCategory("vegetables")}
                    className={`flex-1 ${
                      selectedCategory === "vegetables" ? "bg-primary text-white" : ""
                    }`}
                  >
                    Vegetables
                  </Button>
                </div>
                
                <div className="space-y-2">
                  {allProduce[selectedCategory === "fruits" ? "fruits" : "vegetables"].map((item) => (
                    <div
                      key={item.id}
                      className="block w-full text-left p-3 rounded-lg hover:bg-primary/5 transition-colors text-muted-foreground hover:text-foreground cursor-pointer"
                      onClick={() => console.log(`Selected ${item.name}`)}
                    >
                      {item.name}
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 pt-6 border-t border-border/40">
                  <h3 className="font-medium mb-2">Scanning Tips</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex gap-2 items-start">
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
                        className="size-4 text-primary mt-1 shrink-0"
                      >
                        <path d="m8 12 2 2 5-5" />
                        <circle cx="12" cy="12" r="10" />
                      </svg>
                      Use good lighting
                    </li>
                    <li className="flex gap-2 items-start">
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
                        className="size-4 text-primary mt-1 shrink-0"
                      >
                        <path d="m8 12 2 2 5-5" />
                        <circle cx="12" cy="12" r="10" />
                      </svg>
                      Capture the entire produce
                    </li>
                    <li className="flex gap-2 items-start">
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
                        className="size-4 text-primary mt-1 shrink-0"
                      >
                        <path d="m8 12 2 2 5-5" />
                        <circle cx="12" cy="12" r="10" />
                      </svg>
                      Hold camera steady
                    </li>
                    <li className="flex gap-2 items-start">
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
                        className="size-4 text-primary mt-1 shrink-0"
                      >
                        <path d="m8 12 2 2 5-5" />
                        <circle cx="12" cy="12" r="10" />
                      </svg>
                      Avoid shadows
                    </li>
                  </ul>
                </div>
                
                <div className="mt-6">
                  <Button asChild variant="outline" className="w-full">
                    <Link to="/guides">
                      View All Produce Guides
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
            
            <div className="md:col-span-2">
              <ScannerInterface />
              
              <div className="mt-8 bg-secondary rounded-xl p-6">
                <h2 className="text-xl font-semibold mb-4">Recently Scanned</h2>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="aspect-square rounded-lg bg-background overflow-hidden relative group">
                      <div className="w-full h-full bg-muted animate-pulse"></div>
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Button size="sm" variant="secondary" className="text-xs">View</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </>
  );
};

export default Scan;
