import React, { useState } from "react";

type RipenessStage = {
  id: string;
  name: string;
  color: string;
  description: string;
  usageIdeas: string[];
  storageTime: string;
  bgcolor: string;
};

interface RipenessGuideProps {
  stages: RipenessStage[];
  produceName: string;
  defaultStage?: string;
  produceType?: "fruit" | "vegetable";
  qualityDetails?: {
    color?: string;
    texture?: string;
    spotting?: string;
    firmness?: string;
  };
}

const RipenessGuide = ({ 
  stages, 
  produceName, 
  defaultStage,
  produceType = "fruit",
  qualityDetails 
}: RipenessGuideProps) => {
  const [selectedStage, setSelectedStage] = useState<string>(defaultStage || stages[0].id);

  const currentStage = stages.find(stage => stage.id === selectedStage) || stages[0];
  const accentColor = produceType === "fruit" ? "ring-fruit-yellow" : "ring-vegetable-green";
  const cardClass = produceType === "fruit" ? "ripeness-card-fruit" : "ripeness-card-vegetable";

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <div className="rounded-2xl overflow-hidden">
            <div className="grid grid-cols-4 h-16">
              {stages.map((stage) => (
                <button
                  key={stage.id}
                  className={`h-full transition-all duration-300 ${
                    selectedStage === stage.id 
                      ? `ring-2 ${accentColor} ring-offset-2 ring-offset-background z-10 shadow-lg scale-105` 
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
            {stages.map((stage) => (
              <button
                key={stage.id}
                className={`w-full text-left p-5 rounded-xl transition-all duration-300 ${
                  selectedStage === stage.id 
                    ? `${stage.bgcolor} shadow-sm border ${produceType === "fruit" ? "border-fruit-yellow/20" : "border-vegetable-green/20"}` 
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
        
        <div className={`ripeness-card ${cardClass}`}>
          <div className="mb-6">
            <span className={`inline-block px-3 py-1 ${
              produceType === "fruit" 
                ? "bg-fruit-yellow/10 text-fruit-orange" 
                : "bg-vegetable-green/10 text-vegetable-green"
            } rounded-full text-sm font-medium mb-2`}>
              {currentStage.name}
            </span>
            <h3 className="text-2xl font-semibold">{produceName} Ripeness Stage</h3>
          </div>
          
          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-medium text-muted-foreground mb-1">Appearance & Texture</h4>
              <p>{currentStage.description}</p>
            </div>
            
            <div>
              <h4 className="text-sm font-medium text-muted-foreground mb-1">Best Used For</h4>
              <ul className="list-disc ml-4 space-y-1">
                {currentStage.usageIdeas.map((idea, index) => (
                  <li key={index}>{idea}</li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-sm font-medium text-muted-foreground mb-1">Storage Time</h4>
              <p>{currentStage.storageTime}</p>
            </div>
            
            {qualityDetails && (
              <div className="mt-4 pt-4 border-t border-primary/10">
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Scan Analysis Details</h4>
                <div className="grid grid-cols-2 gap-3">
                  {qualityDetails.color && (
                    <div className="bg-white/50 p-2 rounded-lg">
                      <span className="text-xs text-muted-foreground">Color</span>
                      <p className="text-sm font-medium">{qualityDetails.color}</p>
                    </div>
                  )}
                  {qualityDetails.texture && (
                    <div className="bg-white/50 p-2 rounded-lg">
                      <span className="text-xs text-muted-foreground">Texture</span>
                      <p className="text-sm font-medium">{qualityDetails.texture}</p>
                    </div>
                  )}
                  {qualityDetails.spotting && (
                    <div className="bg-white/50 p-2 rounded-lg">
                      <span className="text-xs text-muted-foreground">Spotting</span>
                      <p className="text-sm font-medium">{qualityDetails.spotting}</p>
                    </div>
                  )}
                  {qualityDetails.firmness && (
                    <div className="bg-white/50 p-2 rounded-lg">
                      <span className="text-xs text-muted-foreground">Firmness</span>
                      <p className="text-sm font-medium">{qualityDetails.firmness}</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RipenessGuide;
