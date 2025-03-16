
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ScannerInterface from "@/components/ui/ScannerInterface";
import RecentScans from "@/components/ui/RecentScans";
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
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    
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
      
      <main className="pt-16 sm:pt-20 md:pt-24 pb-16 sm:pb-20 min-h-screen relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-indigo-50">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-indigo-600/5 blur-3xl"></div>
        <div className="absolute bottom-40 -left-20 w-80 h-80 rounded-full bg-purple-500/10 blur-3xl"></div>
        <div className="absolute top-1/2 left-1/3 w-64 h-64 rounded-full bg-amber-50 blur-3xl opacity-30"></div>
        
        <div 
          ref={spotlightRef}
          className="container mx-auto px-3 sm:px-4 relative z-10 spotlight-container"
        >
          <div className="spotlight"></div>
          
          {isLoading ? (
            <div className="flex items-center justify-center h-[50vh] sm:h-[60vh]">
              <div className="flex flex-col items-center gap-4">
                <div className="relative w-16 h-16 sm:w-20 sm:h-20">
                  <div className="absolute inset-0 rounded-full border-4 border-indigo-600 border-l-transparent animate-spin"></div>
                  <Leaf className="absolute inset-0 m-auto text-indigo-600 animate-pulse-subtle" />
                </div>
                <p className="text-muted-foreground text-sm sm:text-base">Loading scanner...</p>
              </div>
            </div>
          ) : (
            <>
              <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-12 animate-fade-in">
                <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-indigo-600/10 text-indigo-600 font-medium text-xs sm:text-sm mb-4 sm:mb-6">
                  <Camera className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <span>AI Scanner</span>
                </div>
                
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Scan Your Produce
                </h1>
                
                <p className="text-muted-foreground text-base sm:text-lg md:text-xl px-3 sm:px-0">
                  Take a clear photo of your fruit or vegetable to get an instant freshness analysis
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 max-w-6xl mx-auto">
                <div className="md:col-span-1 animate-fade-in animation-delay-200 order-2 md:order-1">
                  <div className="frosted-glass rounded-xl p-4 sm:p-6 md:sticky md:top-24">
                    <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 flex items-center">
                      <span className="bg-indigo-600/10 text-indigo-600 p-1.5 sm:p-2 rounded-full mr-2">
                        <Leaf className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      </span>
                      Choose Type
                    </h2>
                    
                    <div className="flex gap-2 mb-4 sm:mb-6">
                      <Button
                        variant={selectedCategory === "fruits" ? "default" : "outline"}
                        onClick={() => handleCategoryChange("fruits")}
                        className={`flex-1 transition-all duration-300 text-xs sm:text-sm h-9 sm:h-10 ${
                          selectedCategory === "fruits" 
                            ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md" 
                            : "border-indigo-600/20 hover:bg-indigo-600/5"
                        }`}
                      >
                        Fruits
                      </Button>
                      
                      <Button
                        variant={selectedCategory === "vegetables" ? "default" : "outline"}
                        onClick={() => handleCategoryChange("vegetables")}
                        className={`flex-1 transition-all duration-300 text-xs sm:text-sm h-9 sm:h-10 ${
                          selectedCategory === "vegetables" 
                            ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md" 
                            : "border-indigo-600/20 hover:bg-indigo-600/5"
                        }`}
                      >
                        Vegetables
                      </Button>
                    </div>
                    
                    <div className="space-y-0.5 sm:space-y-1 max-h-[180px] sm:max-h-[260px] md:max-h-[320px] overflow-y-auto custom-scrollbar pr-2">
                      {allProduce[selectedCategory === "fruits" ? "fruits" : "vegetables"].map((item) => (
                        <div
                          key={item.id}
                          className={`flex items-center w-full text-left px-2.5 py-2 sm:px-3 sm:py-2.5 rounded-lg transition-all duration-200 cursor-pointer hover:shadow-sm text-sm sm:text-base ${
                            selectedProduce === item.id 
                              ? "bg-indigo-600/10 text-indigo-600 font-medium" 
                              : "text-muted-foreground hover:bg-indigo-600/5 hover:text-foreground"
                          }`}
                          onClick={() => setSelectedProduce(item.id)}
                        >
                          {selectedProduce === item.id ? (
                            <Check className="mr-1.5 sm:mr-2 h-3.5 w-3.5 sm:h-4 sm:w-4 flex-shrink-0" />
                          ) : (
                            <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2 rounded-full border-2 border-current opacity-40"></div>
                          )}
                          <span>{item.name}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-4 pt-4 sm:mt-6 sm:pt-6 border-t border-border/40">
                      <div className="flex items-center gap-1.5 sm:gap-2 mb-2">
                        <Lightbulb className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-amber-500" />
                        <h3 className="font-medium text-sm sm:text-base">Scanning Tips</h3>
                      </div>
                      <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-muted-foreground">
                        <li className="flex gap-1.5 sm:gap-2 items-start glass-dark p-1.5 sm:p-2 rounded-lg">
                          <Check className="size-3.5 sm:size-4 text-amber-500 mt-0.5 shrink-0" />
                          <span>Use good lighting for accurate results</span>
                        </li>
                        <li className="flex gap-1.5 sm:gap-2 items-start glass-dark p-1.5 sm:p-2 rounded-lg">
                          <Check className="size-3.5 sm:size-4 text-amber-500 mt-0.5 shrink-0" />
                          <span>Capture the entire produce in frame</span>
                        </li>
                        <li className="flex gap-1.5 sm:gap-2 items-start glass-dark p-1.5 sm:p-2 rounded-lg">
                          <Check className="size-3.5 sm:size-4 text-amber-500 mt-0.5 shrink-0" />
                          <span>Hold camera steady for clear image</span>
                        </li>
                        <li className="flex gap-1.5 sm:gap-2 items-start glass-dark p-1.5 sm:p-2 rounded-lg">
                          <Check className="size-3.5 sm:size-4 text-amber-500 mt-0.5 shrink-0" />
                          <span>Avoid shadows on the produce surface</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div className="mt-4 sm:mt-6">
                      <Button asChild variant="outline" className="w-full text-xs sm:text-sm h-9 sm:h-10 border-indigo-600/20 hover:bg-indigo-600/5 btn-3d">
                        <Link to="/guides" className="flex items-center justify-center">
                          <LayoutGrid className="mr-1.5 sm:mr-2 h-3.5 w-3.5 sm:h-4 sm:w-4" />
                          View All Produce Guides
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
                
                <div className="md:col-span-2 space-y-4 sm:space-y-6 md:space-y-8 order-1 md:order-2">
                  <div className="depth-effect animate-fade-in animation-delay-300">
                    <ScannerInterface selectedCategory={selectedCategory} selectedProduce={selectedProduce} />
                  </div>
                  
                  <div className="frosted-glass rounded-xl p-4 sm:p-6 animate-fade-in animation-delay-400">
                    <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 flex items-center">
                      <span className="bg-indigo-600/10 text-indigo-600 p-1.5 sm:p-2 rounded-full mr-2">
                        <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      </span>
                      Recently Scanned
                    </h2>
                    
                    <RecentScans />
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
