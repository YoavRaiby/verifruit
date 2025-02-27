
import { useState } from "react";

type RipenessStage = {
  id: string;
  name: string;
  color: string;
  description: string;
  usageIdeas: string[];
  storageTime: string;
  bgcolor: string;
};

const avocadoStages: RipenessStage[] = [
  {
    id: "unripe",
    name: "Not Yet Ripe",
    color: "#2D572C",
    description: "Hard to the touch with bright green skin. Not ready to eat yet.",
    usageIdeas: ["Wait 3-5 days", "Place in a paper bag to speed ripening", "Store at room temperature"],
    storageTime: "5-7 days until ripe",
    bgcolor: "bg-green-100"
  },
  {
    id: "almost",
    name: "Almost Ripe",
    color: "#567D46",
    description: "Slightly softer with some give when pressed. Still green but starting to darken.",
    usageIdeas: ["Wait 1-2 days", "Can be used for cooking if needed", "Firmer texture in salads"],
    storageTime: "1-2 days until ripe",
    bgcolor: "bg-green-50"
  },
  {
    id: "perfect",
    name: "Perfectly Ripe",
    color: "#2E4022",
    description: "Yields to gentle pressure. Dark green to nearly black skin. Perfect creamy texture.",
    usageIdeas: ["Guacamole", "Avocado toast", "Salads", "Eating fresh"],
    storageTime: "1-2 days in refrigerator",
    bgcolor: "bg-slate-50"
  },
  {
    id: "overripe",
    name: "Overripe",
    color: "#1A1F17",
    description: "Very soft with dents in the skin. May have brown spots inside.",
    usageIdeas: ["Smoothies", "Face masks", "Baking recipes"],
    storageTime: "Use immediately",
    bgcolor: "bg-slate-100"
  }
];

const RipenessGuide = () => {
  const [selectedStage, setSelectedStage] = useState<string>("perfect");

  const currentStage = avocadoStages.find(stage => stage.id === selectedStage) || avocadoStages[2];

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <div className="rounded-2xl overflow-hidden">
            <div className="grid grid-cols-4 h-16">
              {avocadoStages.map((stage) => (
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
            {avocadoStages.map((stage) => (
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
        
        <div className={`ripeness-card ${currentStage.bgcolor}`}>
          <div className="mb-6">
            <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-2">
              {currentStage.name}
            </span>
            <h3 className="text-2xl font-semibold">Avocado Ripeness Stage</h3>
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default RipenessGuide;
