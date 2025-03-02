
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Camera, Upload, RefreshCw, Check, X, Info, Thermometer, Clock, Archive } from "lucide-react";
import { allProduce } from "@/lib/produce-catalog";
import { useToast } from "@/hooks/use-toast";

const ScannerInterface = ({ selectedCategory }: { selectedCategory: string }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [results, setResults] = useState<any | null>(null);
  const [selectedProduce, setSelectedProduce] = useState<string | null>(null);
  const [scanProgress, setScanProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Reset state when category changes
    setImagePreview(null);
    setResults(null);
  }, [selectedCategory]);
  
  useEffect(() => {
    let interval: number | null = null;
    
    if (isScanning) {
      interval = window.setInterval(() => {
        setScanProgress(prev => {
          const newProgress = prev + 5;
          return newProgress >= 100 ? 100 : newProgress;
        });
      }, 50);
    } else {
      setScanProgress(0);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isScanning]);
  
  useEffect(() => {
    if (scanProgress === 100) {
      setTimeout(() => {
        completeScanning();
      }, 500);
    }
  }, [scanProgress]);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      const reader = new FileReader();
      
      reader.onload = (e) => {
        if (e.target && typeof e.target.result === 'string') {
          setImagePreview(e.target.result);
          startScanning();
          
          toast({
            title: "Image uploaded successfully",
            description: "Beginning analysis of your produce",
            duration: 3000,
          });
        }
      };
      
      reader.readAsDataURL(file);
    }
  };
  
  const startScanning = () => {
    setIsScanning(true);
    setScanProgress(0);
  };
  
  const completeScanning = () => {
    setIsScanning(false);
    
    // Use the selected produce if available, otherwise default to Avocado
    const produceType = selectedProduce || "avocado";
    const produceData = getProduceData(produceType);
    
    setResults({
      name: produceData.name || "Unknown",
      freshness: "95%",
      ripeness: produceData.ripeness || "Perfect for today",
      estimate: `Will stay fresh for ${produceData.shelfLife || "2-3"} more days`,
      tips: produceData.storageTip || "Store properly for maximum freshness",
      slug: produceType
    });
    
    toast({
      title: "Analysis Complete",
      description: `Your ${produceData.name} is ${produceData.ripeness}`,
      duration: 5000,
    });
  };
  
  const handleActivateCamera = () => {
    // In a real application, we would activate the camera here
    const produceType = selectedProduce || "avocado";
    const produceImage = getProduceImage(produceType);
    
    setImagePreview(produceImage);
    startScanning();
    
    toast({
      title: "Camera activated",
      description: "Taking photo of your produce",
      duration: 3000,
    });
  };
  
  const handleReset = () => {
    setImagePreview(null);
    setResults(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    
    toast({
      title: "Scanner reset",
      description: "Ready for a new scan",
      duration: 3000,
    });
  };
  
  const handleSelectProduce = (slug: string) => {
    setSelectedProduce(slug);
    console.log(`Selected produce: ${slug}`);
  };
  
  // Helper function to get produce data based on slug
  const getProduceData = (slug: string) => {
    const category = slug.includes("tomato") || slug.includes("carrot") || 
                     slug.includes("broccoli") || slug.includes("bell-pepper") 
                     ? "vegetables" : "fruits";
                     
    const produce = allProduce[category].find(p => p.id === slug);
    
    if (produce) {
      // Extract ripeness information for the scanner results
      const perfectRipeness = produce.data.ripeness.find(r => r.id === "perfect" || r.id === "ripe")?.name || "Perfectly ripe";
      
      return {
        name: produce.name,
        ripeness: perfectRipeness,
        shelfLife: category === "fruits" ? "3-5" : "4-7", // Simplified shelf life estimate
        storageTip: produce.data.storageTips?.[0] || "Store properly for maximum freshness"
      };
    }
    
    return { 
      name: "Unknown", 
      ripeness: "Perfect for today", 
      shelfLife: "2-3", 
      storageTip: "Store properly for maximum freshness" 
    };
  };
  
  // Helper function to get produce image based on slug
  const getProduceImage = (slug: string) => {
    // In a real app, we would get the actual image of the produce
    // For now, we'll use a placeholder
    const imageMap: Record<string, string> = {
      avocado: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=600&q=80",
      apple: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?auto=format&fit=crop&w=600&q=80",
      banana: "https://images.unsplash.com/photo-1587132137056-bfbf0166836e?auto=format&fit=crop&w=600&q=80",
      tomato: "https://images.unsplash.com/photo-1561136594-7f68413baa99?auto=format&fit=crop&w=600&q=80",
      carrot: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=600&q=80",
      default: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=600&q=80"
    };
    
    return imageMap[slug] || imageMap.default;
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-white to-secondary/30 p-1.5 shadow-lg">
        <div className="aspect-[4/3] relative rounded-xl overflow-hidden bg-black/5 flex items-center justify-center">
          {!imagePreview ? (
            <div className="text-center p-8 animate-fade-in">
              <div className="rounded-full bg-gradient-to-r from-primary/20 to-primary/10 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                <Camera className="size-12 text-primary animate-pulse-subtle" />
              </div>
              <h3 className="text-xl font-medium mb-3">Scan Your {selectedProduce ? getProduceData(selectedProduce).name : "Produce"}</h3>
              <p className="text-muted-foreground mb-4 max-w-xs mx-auto">Take a clear photo to analyze freshness and ripeness instantly</p>
            </div>
          ) : (
            <img 
              src={imagePreview} 
              alt="Produce preview" 
              className="w-full h-full object-cover animate-scale-in"
            />
          )}
          
          {isScanning && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center">
              <div className="w-32 h-32 relative">
                <div className="absolute inset-0 rounded-full border-4 border-primary/30 border-t-primary animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center text-white font-semibold text-xl">
                  {scanProgress}%
                </div>
              </div>
              <div className="w-64 h-2 bg-white/20 rounded-full mt-8 overflow-hidden">
                <div 
                  className="h-full bg-primary rounded-full transition-all duration-100 ease-out"
                  style={{ width: `${scanProgress}%` }}
                ></div>
              </div>
              <p className="text-white mt-4 font-medium">Analyzing image...</p>
            </div>
          )}
        </div>
        
        {results ? (
          <div className="p-6 animate-fade-in">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-semibold">{results.name}</h3>
              <span className="text-green-600 font-medium bg-green-50 px-3 py-1.5 rounded-full text-sm flex items-center">
                <Check className="mr-1 h-4 w-4" />
                {results.freshness} Fresh
              </span>
            </div>
            
            <div className="space-y-4 mb-6">
              <div className="glass rounded-xl p-4 hover:shadow-md transition-shadow flex items-start">
                <div className="bg-primary/10 p-2 rounded-full mr-3">
                  <Thermometer className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Ripeness</p>
                  <p className="text-foreground font-medium">{results.ripeness}</p>
                </div>
              </div>
              
              <div className="glass rounded-xl p-4 hover:shadow-md transition-shadow flex items-start">
                <div className="bg-primary/10 p-2 rounded-full mr-3">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Freshness Estimate</p>
                  <p className="text-foreground font-medium">{results.estimate}</p>
                </div>
              </div>
              
              <div className="glass rounded-xl p-4 hover:shadow-md transition-shadow flex items-start">
                <div className="bg-primary/10 p-2 rounded-full mr-3">
                  <Archive className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Storage Tip</p>
                  <p className="text-foreground font-medium">{results.tips}</p>
                </div>
              </div>
            </div>
            
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1 border-primary/20 hover:bg-primary/5"
                onClick={handleReset}
              >
                <RefreshCw className="mr-2 h-4 w-4" />
                Scan Again
              </Button>
              <Button 
                className="flex-1 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary shadow-md"
                asChild
              >
                <Link to={`/${selectedCategory === "fruits" ? "fruits" : "vegetables"}/${results.slug}`}>
                  View Detailed Guide
                </Link>
              </Button>
            </div>
          </div>
        ) : (
          <div className="p-6">
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1 relative overflow-hidden border-primary/20 hover:bg-primary/5 shadow-sm group"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <Upload className="mr-2 h-4 w-4 group-hover:translate-y-[-2px] transition-transform duration-300" />
                Upload Photo
              </Button>
              <Button 
                className="flex-1 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary shadow-md"
                onClick={handleActivateCamera}
              >
                <Camera className="mr-2 h-4 w-4" />
                Take Photo
              </Button>
            </div>
            
            <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-center">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Info className="h-4 w-4" />
                <span>Select a produce type first for best results</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ScannerInterface;
