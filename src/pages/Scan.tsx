
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ScannerInterface from "@/components/ui/ScannerInterface";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { allProduce } from "@/lib/produce-catalog";
import { Camera, Check, Lightbulb, LayoutGrid, Clock, Leaf } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Scan = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("fruits");
  const [selectedProduce, setSelectedProduce] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  
  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    
    // Spotlight effect
    const handleMouseMove = (e: MouseEvent) => {
      if (spotlightRef.current) {
        const rect = spotlightRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        
        spotlightRef.current.style.setProperty('--x', `${x}%`);
        spotlightRef.current.style.setProperty('--y', `${y}%`);
      }
    };
    
    document.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      clearTimeout(timer);
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);
  
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setSelectedProduce(null);
    
    toast({
      title: `${category.charAt(0).toUpperCase() + category.slice(1)} selected`,
      description: `Browse our ${category} catalog or scan to identify freshness`,
      duration: 3000,
    });
  };
  
  return (
    <>
      <Navbar />
      
      <main className="pt-24 pb-20 min-h-screen relative overflow-hidden bg-gradient-to-b from-white via-white to-secondary/10">
        {/* Decorative elements */}
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary/5 blur-3xl"></div>
        <div className="absolute bottom-40 -left-20 w-80 h-80 rounded-full bg-accent/20 blur-3xl"></div>
        <div className="absolute top-1/2 left-1/3 w-64 h-64 rounded-full bg-blue-50 blur-3xl opacity-30"></div>
        
        <div 
          ref={spotlightRef}
          className="container mx-auto px-4 relative z-10 spotlight-container"
        >
          <div className="spotlight"></div>
          
          {isLoading ? (
            <div className="flex items-center justify-center h-[60vh]">
              <div className="flex flex-col items-center gap-4">
                <div className="relative w-20 h-20">
                  <div className="absolute inset-0 rounded-full border-4 border-primary border-l-transparent animate-spin"></div>
                  <Leaf className="absolute inset-0 m-auto text-primary animate-pulse-subtle" />
                </div>
                <p className="text-muted-foreground">Loading scanner...</p>
              </div>
            </div>
          ) : (
            <>
              <div className="max-w-3xl mx-auto text-center mb-12 animate-fade-in">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
                  <Camera className="h-4 w-4" />
                  <span>AI Scanner</span>
                </div>
                
                <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
                  Scan Your Produce
                </h1>
                
                <p className="text-muted-foreground text-lg md:text-xl">
                  Take a clear photo of your fruit or vegetable to get an instant freshness analysis
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                <div className="md:col-span-1 animate-fade-in animation-delay-200">
                  <div className="frosted-glass rounded-xl p-6 sticky top-24">
                    <h2 className="text-xl font-semibold mb-4 flex items-center">
                      <span className="bg-primary/10 text-primary p-2 rounded-full mr-2">
                        <Leaf className="h-4 w-4" />
                      </span>
                      Choose Type
                    </h2>
                    
                    <div className="flex gap-2 mb-6">
                      <Button
                        variant={selectedCategory === "fruits" ? "default" : "outline"}
                        onClick={() => handleCategoryChange("fruits")}
                        className={`flex-1 transition-all duration-300 ${
                          selectedCategory === "fruits" 
                            ? "bg-gradient-to-r from-primary to-primary/90 text-white shadow-md" 
                            : "border-primary/20 hover:bg-primary/5"
                        }`}
                      >
                        Fruits
                      </Button>
                      
                      <Button
                        variant={selectedCategory === "vegetables" ? "default" : "outline"}
                        onClick={() => handleCategoryChange("vegetables")}
                        className={`flex-1 transition-all duration-300 ${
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
                          className={`flex items-center w-full text-left px-3 py-2.5 rounded-lg transition-all duration-200 cursor-pointer hover:shadow-sm ${
                            selectedProduce === item.id 
                              ? "bg-primary/10 text-primary font-medium" 
                              : "text-muted-foreground hover:bg-primary/5 hover:text-foreground"
                          }`}
                          onClick={() => setSelectedProduce(item.id)}
                        >
                          {selectedProduce === item.id ? (
                            <Check className="mr-2 h-4 w-4 flex-shrink-0" />
                          ) : (
                            <div className="w-4 h-4 mr-2 rounded-full border-2 border-current opacity-40"></div>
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
                      <ul className="space-y-3 text-sm text-muted-foreground">
                        <li className="flex gap-2 items-start glass-dark p-2 rounded-lg">
                          <Check className="size-4 text-primary mt-1 shrink-0" />
                          <span>Use good lighting for accurate results</span>
                        </li>
                        <li className="flex gap-2 items-start glass-dark p-2 rounded-lg">
                          <Check className="size-4 text-primary mt-1 shrink-0" />
                          <span>Capture the entire produce in frame</span>
                        </li>
                        <li className="flex gap-2 items-start glass-dark p-2 rounded-lg">
                          <Check className="size-4 text-primary mt-1 shrink-0" />
                          <span>Hold camera steady for clear image</span>
                        </li>
                        <li className="flex gap-2 items-start glass-dark p-2 rounded-lg">
                          <Check className="size-4 text-primary mt-1 shrink-0" />
                          <span>Avoid shadows on the produce surface</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div className="mt-6">
                      <Button asChild variant="outline" className="w-full border-primary/20 hover:bg-primary/5 btn-3d">
                        <Link to="/guides" className="flex items-center justify-center">
                          <LayoutGrid className="mr-2 h-4 w-4" />
                          View All Produce Guides
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
                
                <div className="md:col-span-2 space-y-8">
                  <div className="depth-effect animate-fade-in animation-delay-300">
                    <ScannerInterface selectedCategory={selectedCategory} />
                  </div>
                  
                  <div className="frosted-glass rounded-xl p-6 animate-fade-in animation-delay-400">
                    <h2 className="text-xl font-semibold mb-4 flex items-center">
                      <span className="bg-primary/10 text-primary p-2 rounded-full mr-2">
                        <Clock className="h-4 w-4" />
                      </span>
                      Recently Scanned
                    </h2>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {Array.from({ length: 3 }).map((_, i) => (
                        <div 
                          key={i} 
                          className="aspect-square rounded-lg overflow-hidden relative group shadow-md depth-card"
                        >
                          <div className="w-full h-full bg-gradient-to-br from-slate-100 to-slate-200 animate-pulse-subtle"></div>
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                            <Button size="sm" variant="secondary" className="text-xs shadow-md">View Details</Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </main>
      
      <Footer />
    </>
  );
};

export default Scan;
