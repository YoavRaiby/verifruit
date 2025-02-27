
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProduceGuideTemplate from "@/components/ui/ProduceGuideTemplate";
import { bananaData } from "@/lib/produce-catalog";
import { useState } from "react";

const Banana = () => {
  const [selectedStage, setSelectedStage] = useState<string>("yellow");
  const currentStage = bananaData.ripeness?.find(stage => stage.id === selectedStage) || bananaData.ripeness?.[1];

  return (
    <>
      <Navbar />
      
      <main className="pt-32 pb-20">
        <ProduceGuideTemplate produce={bananaData} showRipenessGuide={true} />
        
        {/* Custom ripeness guide for bananas */}
        {bananaData.ripeness && (
          <div className="w-full max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="rounded-2xl overflow-hidden">
                  <div className="grid grid-cols-4 h-16">
                    {bananaData.ripeness.map((stage) => (
                      <button
                        key={stage.id}
                        className={`h-full transition-all duration-300 ${
                          selectedStage === stage.id 
                            ? "ring-2 ring-primary ring-offset-2 ring-offset-background z-10 shadow-lg scale-105" 
                            : "hover:scale-105"
                        }`}
                        style={{ backgroundColor: stage.color }}
                        onClick={() => setSelectedStage(stage.id)}
                        aria-label={stage.name}
                      >
                        <span className="sr-only">{stage.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="mt-8 space-y-6">
                  {bananaData.ripeness.map((stage) => (
                    <button
                      key={stage.id}
                      className={`w-full text-left p-5 rounded-xl transition-all duration-300 ${
                        selectedStage === stage.id 
                          ? `${stage.bgcolor} shadow-sm border border-primary/10` 
                          : "hover:bg-secondary"
                      }`}
                      onClick={() => setSelectedStage(stage.id)}
                    >
                      <div className="flex items-center gap-4">
                        <div 
                          className="w-6 h-6 rounded-full shadow-inner"
                          style={{ backgroundColor: stage.color }}
                        ></div>
                        <h3 className="font-medium">{stage.name}</h3>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
              
              <div className={`ripeness-card ${currentStage?.bgcolor}`}>
                <div className="mb-6">
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-2">
                    {currentStage?.name}
                  </span>
                  <h3 className="text-2xl font-semibold">Banana Ripeness Stage</h3>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-1">Appearance & Texture</h4>
                    <p>{currentStage?.description}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-1">Best Used For</h4>
                    <ul className="list-disc ml-4 space-y-1">
                      {currentStage?.usageIdeas.map((idea, index) => (
                        <li key={index}>{idea}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-1">Storage Time</h4>
                    <p>{currentStage?.storageTime}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      
      <Footer />
    </>
  );
};

export default Banana;
