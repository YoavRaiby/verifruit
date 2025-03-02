
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Camera, Upload, RefreshCw } from "lucide-react";
import { allProduce } from "@/lib/produce-catalog";

const ScannerInterface = ({ selectedCategory }: { selectedCategory: string }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [results, setResults] = useState<any | null>(null);
  const [selectedProduce, setSelectedProduce] = useState<string | null>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      const reader = new FileReader();
      
      reader.onload = (e) => {
        if (e.target && typeof e.target.result === 'string') {
          setImagePreview(e.target.result);
          setIsScanning(true);
          
          // Simulate AI processing time
          setTimeout(() => {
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
          }, 2000);
        }
      };
      
      reader.readAsDataURL(file);
    }
  };
  
  const handleActivateCamera = () => {
    // In a real application, we would activate the camera here
    const produceType = selectedProduce || "avocado";
    const produceImage = getProduceImage(produceType);
    
    setImagePreview(produceImage);
    setIsScanning(true);
    
    // Simulate AI processing time
    setTimeout(() => {
      setIsScanning(false);
      
      const produceData = getProduceData(produceType);
      
      setResults({
        name: produceData.name || "Unknown",
        freshness: "95%",
        ripeness: produceData.ripeness || "Perfect for today",
        estimate: `Will stay fresh for ${produceData.shelfLife || "2-3"} more days`,
        tips: produceData.storageTip || "Store properly for maximum freshness",
        slug: produceType
      });
    }, 2000);
  };
  
  const handleReset = () => {
    setImagePreview(null);
    setResults(null);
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
      <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-white to-secondary p-1.5 shadow-lg">
        <div className="aspect-[4/3] relative rounded-xl overflow-hidden bg-black/5 flex items-center justify-center">
          {!imagePreview ? (
            <div className="text-center p-8">
              <div className="rounded-full bg-gradient-to-r from-primary/20 to-primary/10 w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <Camera className="size-10 text-primary" />
              </div>
              <h3 className="text-xl font-medium mb-2">Scan Your {selectedProduce ? getProduceData(selectedProduce).name : "Produce"}</h3>
              <p className="text-muted-foreground mb-4">Take a clear photo to analyze freshness</p>
            </div>
          ) : (
            <img 
              src={imagePreview} 
              alt="Produce preview" 
              className="w-full h-full object-cover"
            />
          )}
          
          {isScanning && (
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
                <p className="text-white mt-4 font-medium">Analyzing image...</p>
              </div>
            </div>
          )}
        </div>
        
        {results ? (
          <div className="p-6 animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-semibold">{results.name}</h3>
              <span className="text-green-600 font-medium bg-green-100 px-2 py-1 rounded-full text-sm">
                {results.freshness} Fresh
              </span>
            </div>
            
            <div className="space-y-3 mb-6">
              <div className="bg-white/80 p-3 rounded-lg shadow-sm">
                <p className="text-sm font-medium text-gray-500">Ripeness</p>
                <p className="text-foreground font-medium">{results.ripeness}</p>
              </div>
              
              <div className="bg-white/80 p-3 rounded-lg shadow-sm">
                <p className="text-sm font-medium text-gray-500">Freshness Estimate</p>
                <p className="text-foreground font-medium">{results.estimate}</p>
              </div>
              
              <div className="bg-white/80 p-3 rounded-lg shadow-sm">
                <p className="text-sm font-medium text-gray-500">Storage Tip</p>
                <p className="text-foreground font-medium">{results.tips}</p>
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
                className="flex-1 relative overflow-hidden border-primary/20 hover:bg-primary/5"
              >
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <Upload className="mr-2 h-4 w-4" />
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
          </div>
        )}
      </div>
    </div>
  );
};

export default ScannerInterface;
