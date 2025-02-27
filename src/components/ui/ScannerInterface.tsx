
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const ScannerInterface = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [results, setResults] = useState<any | null>(null);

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
            setResults({
              name: "Avocado",
              freshness: "95%",
              ripeness: "Perfect for today",
              estimate: "Will stay fresh for 2-3 more days",
              tips: "Store at room temperature until ripe, then refrigerate"
            });
          }, 2000);
        }
      };
      
      reader.readAsDataURL(file);
    }
  };
  
  const handleActivateCamera = () => {
    // In a real application, we would activate the camera here
    setImagePreview("https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=600&q=80");
    setIsScanning(true);
    
    // Simulate AI processing time
    setTimeout(() => {
      setIsScanning(false);
      setResults({
        name: "Avocado",
        freshness: "95%",
        ripeness: "Perfect for today",
        estimate: "Will stay fresh for 2-3 more days",
        tips: "Store at room temperature until ripe, then refrigerate"
      });
    }, 2000);
  };
  
  const handleReset = () => {
    setImagePreview(null);
    setResults(null);
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="rounded-2xl overflow-hidden bg-secondary p-1">
        <div className="aspect-[4/3] relative rounded-xl overflow-hidden bg-black/5 flex items-center justify-center">
          {!imagePreview ? (
            <div className="text-center p-8">
              <div className="rounded-full bg-primary/10 w-20 h-20 mx-auto mb-4 flex items-center justify-center">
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
                  className="size-10 text-primary"
                >
                  <path d="M15 8h.01" />
                  <rect width="16" height="13" x="4" y="4" rx="2" />
                  <path d="m4 17 4-4a1 1 0 0 1 1.414 0l3.586 3.586a1 1 0 0 0 1.414 0l2.586-2.586 4 4" />
                  <path d="m4 17 4-4a1 1 0 0 1 1.414 0l.586.586" />
                </svg>
              </div>
              <h3 className="text-xl font-medium mb-2">Scan Your Fruit</h3>
              <p className="text-muted-foreground mb-4">Take a clear photo to analyze freshness</p>
            </div>
          ) : (
            <img 
              src={imagePreview} 
              alt="Fruit preview" 
              className="w-full h-full object-cover"
            />
          )}
          
          {isScanning && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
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
              <span className="text-green-600 font-medium">{results.freshness} Fresh</span>
            </div>
            
            <div className="space-y-3 mb-6">
              <div className="bg-white/60 p-3 rounded-lg">
                <p className="text-sm font-medium">Ripeness</p>
                <p className="text-foreground">{results.ripeness}</p>
              </div>
              
              <div className="bg-white/60 p-3 rounded-lg">
                <p className="text-sm font-medium">Freshness Estimate</p>
                <p className="text-foreground">{results.estimate}</p>
              </div>
              
              <div className="bg-white/60 p-3 rounded-lg">
                <p className="text-sm font-medium">Storage Tip</p>
                <p className="text-foreground">{results.tips}</p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={handleReset}
              >
                Scan Again
              </Button>
              <Button 
                className="flex-1 bg-primary hover:bg-primary/90"
                asChild
              >
                <Link to="/fruits/avocado">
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
                className="flex-1 relative overflow-hidden"
              >
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                Upload Photo
              </Button>
              <Button 
                className="flex-1 bg-primary hover:bg-primary/90"
                onClick={handleActivateCamera}
              >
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
                  className="mr-2 size-4"
                >
                  <path d="M15 8h.01" />
                  <rect width="16" height="13" x="4" y="4" rx="2" />
                  <path d="m4 17 4-4a1 1 0 0 1 1.414 0l3.586 3.586a1 1 0 0 0 1.414 0l2.586-2.586 4 4" />
                  <path d="m4 17 4-4a1 1 0 0 1 1.414 0l.586.586" />
                </svg>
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
