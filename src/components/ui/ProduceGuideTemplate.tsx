
import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import RipenessGuide from "@/components/ui/RipenessGuide";
import { Camera, BookOpen, Refrigerator, ShoppingBag, BarChart3 } from "lucide-react";
import type { QualityCheckResult } from "@/services/ProduceQualityService";

export type ProduceInfo = {
  name: string;
  category: "fruit" | "vegetable";
  image: string;
  heroDescription: string;
  nutritionFacts: Array<{
    name: string;
    value: string;
    description: string;
  }>;
  selectionTips: string[];
  storageTips: string[];
  ripeness?: Array<{
    id: string;
    name: string;
    color: string;
    description: string;
    usageIdeas: string[];
    storageTime: string;
    bgcolor: string;
  }>;
};

interface ProduceGuideTemplateProps {
  produce: ProduceInfo;
  showRipenessGuide?: boolean;
}

const ProduceGuideTemplate = ({ produce, showRipenessGuide = true }: ProduceGuideTemplateProps) => {
  const { 
    name, 
    image, 
    heroDescription, 
    nutritionFacts, 
    selectionTips, 
    storageTips, 
    ripeness 
  } = produce;
  
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(false);
  const [qualityDetails, setQualityDetails] = useState<QualityCheckResult | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    setIsVisible(true);
    
    // Check if we have quality scan results in location state
    if (location.state && location.state.scanResults) {
      setQualityDetails(location.state.scanResults);
    }
    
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
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, [location]);

  return (
    <div className="container mx-auto px-4" ref={spotlightRef}>
      <div className="spotlight"></div>
      
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className={`mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 transition-opacity duration-500 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}>
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-2">
              <BookOpen className="h-4 w-4" />
              {produce.category === "fruit" ? "Fruit Guide" : "Vegetable Guide"}
            </span>
            <h1 className="text-3xl md:text-4xl font-bold gradient-text">
              {name}
            </h1>
          </div>
          
          <Button asChild variant="outline" className="border-primary/20 hover:bg-primary/5 shadow-sm">
            <Link to="/scan" className="group">
              <Camera className="mr-2 size-4 group-hover:scale-110 transition-transform duration-300" />
              Scan {name}
            </Link>
          </Button>
        </div>
        
        {/* Hero Section */}
        <div 
          ref={heroRef}
          className={`relative rounded-2xl overflow-hidden h-96 mb-16 shadow-xl transform transition-all duration-700 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <img 
            src={image} 
            alt={name} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex items-center">
            <div className="p-8 md:p-12 max-w-lg">
              <h2 className="text-white text-2xl md:text-3xl font-bold mb-4">
                The Perfect {name}
              </h2>
              <p className="text-white/90 mb-6">
                {heroDescription}
              </p>
              <Link to="/scan">
                <Button className="bg-white hover:bg-white/90 text-primary shadow-lg hover:shadow-xl transition-all duration-300 group">
                  <Camera className="mr-2 size-4 group-hover:scale-110 transition-transform duration-300" />
                  Scan to Check
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scan Results Banner (if arriving from scan) */}
      {qualityDetails && (
        <div className={`max-w-4xl mx-auto mb-12 transition-all duration-700 delay-200 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl overflow-hidden shadow-xl">
            <div className="px-6 py-5 bg-white/10 backdrop-blur-sm text-white">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-4 justify-between">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-white text-xs font-medium mb-2">
                    Scan Results
                  </span>
                  <h3 className="text-xl font-semibold">
                    Your {name} is {qualityDetails.ripeness}
                  </h3>
                </div>
                <div className="flex gap-2">
                  <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
                    Freshness: {qualityDetails.freshness}
                  </span>
                  <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
                    {qualityDetails.estimate}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Ripeness Guide (optional) */}
      {showRipenessGuide && ripeness && (
        <section className={`mb-16 transition-all duration-700 delay-300 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
              {name} Ripeness
            </span>
            
            <h2 className="text-3xl font-bold mb-4 gradient-text">
              Ripeness Color Guide
            </h2>
            
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Learn to identify the perfect {name.toLowerCase()} by color and feel.
              Each stage has ideal uses and storage recommendations.
            </p>
          </div>
          
          {/* Use the improved RipenessGuide component */}
          {ripeness && (
            <RipenessGuide 
              stages={ripeness} 
              produceName={name} 
              defaultStage={ripeness.find(r => r.name.includes("Perfect") || r.name.includes("Ripe"))?.id} 
              produceType={produce.category}
              qualityDetails={qualityDetails?.details}
            />
          )}
        </section>
      )}
      
      {/* Tips Section */}
      <section className={`max-w-4xl mx-auto mb-16 transition-all duration-700 delay-500 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass rounded-xl p-8 hover:shadow-lg transition-all duration-300 depth-card">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
              <Refrigerator className="size-6" />
            </div>
            
            <h3 className="text-xl font-semibold mb-4">Storage Tips</h3>
            
            <ul className="space-y-3">
              {storageTips.map((tip, index) => (
                <li key={index} className="flex gap-3 bg-white/50 p-3 rounded-lg shadow-sm hover:shadow-md transition-all duration-300">
                  <span className="inline-flex items-center justify-center size-6 rounded-full bg-primary/10 text-primary shrink-0 mt-0.5">
                    {index + 1}
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="glass rounded-xl p-8 hover:shadow-lg transition-all duration-300 depth-card">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
              <ShoppingBag className="size-6" />
            </div>
            
            <h3 className="text-xl font-semibold mb-4">Selection Method</h3>
            
            <ul className="space-y-3">
              {selectionTips.map((tip, index) => (
                <li key={index} className="flex gap-3 bg-white/50 p-3 rounded-lg shadow-sm hover:shadow-md transition-all duration-300">
                  <span className="inline-flex items-center justify-center size-6 rounded-full bg-primary/10 text-primary shrink-0 mt-0.5">
                    {index + 1}
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      
      {/* Nutritional Info */}
      <section className={`max-w-4xl mx-auto mb-16 transition-all duration-700 delay-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}>
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
            <BarChart3 className="h-4 w-4" />
            Nutrition
          </span>
          
          <h2 className="text-3xl font-bold mb-4 gradient-text">
            Nutritional Benefits
          </h2>
          
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {name}s are packed with nutrients that support overall health
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {nutritionFacts.map((fact, index) => (
            <div 
              key={index} 
              className="glass rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 depth-card"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <h3 className="text-lg font-medium mb-2">{fact.name}</h3>
              <p className="text-3xl font-bold text-primary mb-1">{fact.value}</p>
              <p className="text-sm text-muted-foreground">{fact.description}</p>
            </div>
          ))}
        </div>
      </section>
      
      {/* CTA */}
      <section className={`max-w-4xl mx-auto transition-all duration-700 delay-900 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}>
        <div className="bg-gradient-to-r from-primary to-primary/90 rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden shadow-xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent)]"></div>
          
          <div className="relative z-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Scan Your {name} Now
            </h2>
            
            <p className="text-primary-foreground/90 text-lg mb-8 max-w-2xl mx-auto">
              Get a precise assessment of your {name.toLowerCase()}'s ripeness and freshness in seconds.
            </p>
            
            <Button 
              asChild
              size="lg" 
              className="rounded-full bg-white text-primary hover:bg-white/90 px-8 shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              <Link to="/scan">
                <Camera className="mr-2 size-5 group-hover:scale-110 transition-transform duration-300" />
                Scan Now
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProduceGuideTemplate;
