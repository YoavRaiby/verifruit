
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ScannerInterface from "@/components/ui/ScannerInterface";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { allProduce } from "@/lib/produce-catalog";
import { Check, Lightbulb, LayoutGrid } from "lucide-react";

const Scan = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("fruits");
  const [selectedProduce, setSelectedProduce] = useState<string | null>(null);
  
  return (
    <>
      <Navbar />
      
      <main className="pt-24 pb-20 min-h-screen relative overflow-hidden bg-gradient-to-b from-white to-secondary/20">
        {/* Decorative elements */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 -left-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-gradient-to-r from-primary/20 to-primary/10 text-primary font-medium text-sm mb-6">
              AI Scanner
            </span>
            
            <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-br from-primary to-primary-foreground bg-clip-text text-transparent">
              Scan Your Produce
            </h1>
            
            <p className="text-muted-foreground text-lg">
              Take a clear photo of your fruit or vegetable to get an instant freshness analysis
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="md:col-span-1">
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 sticky top-24 shadow-lg border border-gray-100">
                <h2 className="text-xl font-semibold mb-4">Choose Type</h2>
                
                <div className="flex gap-2 mb-6">
                  <Button
                    variant={selectedCategory === "fruits" ? "default" : "outline"}
                    onClick={() => {
                      setSelectedCategory("fruits");
                      setSelectedProduce(null);
                    }}
                    className={`flex-1 ${
                      selectedCategory === "fruits" 
                        ? "bg-gradient-to-r from-primary to-primary/90 text-white shadow-md" 
                        : "border-primary/20 hover:bg-primary/5"
                    }`}
                  >
                    Fruits
                  </Button>
                  
                  <Button
                    variant={selectedCategory === "vegetables" ? "default" : "outline"}
                    onClick={() => {
                      setSelectedCategory("vegetables");
                      setSelectedProduce(null);
                    }}
                    className={`flex-1 ${
                      selectedCategory === "vegetables" 
                        ? "bg-gradient-to-r from-primary to-primary/90 text-white shadow-md" 
                        : "border-primary/20 hover:bg-primary/5"
                    }`}
                  >
                    Vegetables
                  </Button>
                </div>
                
                <div className="space-y-1 max-h-[320px] overflow-y-auto custom-scrollbar pr-2">
                  {allProduce[selectedCategory === "fruits" ? "fruits" : "vegetables"].map((item) => (
                    <div
                      key={item.id}
                      className={`flex items-center w-full text-left px-3 py-2.5 rounded-lg transition-colors cursor-pointer ${
                        selectedProduce === item.id 
                          ? "bg-primary/10 text-primary font-medium" 
                          : "text-muted-foreground hover:bg-primary/5 hover:text-foreground"
                      }`}
                      onClick={() => setSelectedProduce(item.id)}
                    >
                      {selectedProduce === item.id && (
                        <Check className="mr-2 h-4 w-4 flex-shrink-0" />
                      )}
                      <span>{item.name}</span>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 pt-6 border-t border-border/40">
                  <div className="flex items-center gap-2 mb-2">
                    <Lightbulb className="h-4 w-4 text-primary" />
                    <h3 className="font-medium">Scanning Tips</h3>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex gap-2 items-start">
                      <Check className="size-4 text-primary mt-1 shrink-0" />
                      Use good lighting
                    </li>
                    <li className="flex gap-2 items-start">
                      <Check className="size-4 text-primary mt-1 shrink-0" />
                      Capture the entire produce
                    </li>
                    <li className="flex gap-2 items-start">
                      <Check className="size-4 text-primary mt-1 shrink-0" />
                      Hold camera steady
                    </li>
                    <li className="flex gap-2 items-start">
                      <Check className="size-4 text-primary mt-1 shrink-0" />
                      Avoid shadows
                    </li>
                  </ul>
                </div>
                
                <div className="mt-6">
                  <Button asChild variant="outline" className="w-full border-primary/20 hover:bg-primary/5">
                    <Link to="/guides" className="flex items-center justify-center">
                      <LayoutGrid className="mr-2 h-4 w-4" />
                      View All Produce Guides
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
            
            <div className="md:col-span-2 space-y-8">
              <ScannerInterface selectedCategory={selectedCategory} />
              
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-gray-100">
                <h2 className="text-xl font-semibold mb-4">Recently Scanned</h2>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <div 
                      key={i} 
                      className="aspect-square rounded-lg overflow-hidden relative group shadow-md"
                    >
                      <div className="w-full h-full bg-gradient-to-br from-slate-200 to-slate-100 animate-pulse"></div>
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Button size="sm" variant="secondary" className="text-xs shadow-md">View</Button>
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
