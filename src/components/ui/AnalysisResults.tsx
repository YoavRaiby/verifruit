
import React from "react";
import { Check, X, AlertCircle, Info, Trash2, Leaf, ShieldAlert } from "lucide-react";
import { 
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface AnalysisResultsProps {
  freshness: string;
  ripeness: string;
  isCorrectProduce: boolean;
  details?: {
    color: string;
    texture: string;
    spotting: string;
    firmness: string;
  };
}

const AnalysisResults = ({ freshness, ripeness, isCorrectProduce, details }: AnalysisResultsProps) => {
  // Convert freshness string to a number
  const freshnessPercentage = parseInt(freshness.replace('%', ''));
  
  // Detect disease/damaged condition from ripeness or details
  const isDiseased = ripeness.toLowerCase().includes("disease") || 
                     ripeness.toLowerCase().includes("damaged") || 
                     (details?.spotting && details.spotting.toLowerCase().includes("disease"));
  
  // Force lower freshness for diseased produce
  const adjustedFreshness = isDiseased ? Math.min(freshnessPercentage, 45) : freshnessPercentage;
  
  // Determine color based on freshness with enhanced thresholds
  const getStatusColor = (percentage: number) => {
    if (percentage >= 90) return "text-green-600";
    if (percentage >= 75) return "text-amber-500";
    if (percentage >= 50) return "text-orange-500";
    if (percentage >= 30) return "text-red-600";
    return "text-red-800"; // Very rotten/bad
  };
  
  const getStatusBackground = (percentage: number) => {
    if (percentage >= 90) return "bg-green-100";
    if (percentage >= 75) return "bg-amber-100";
    if (percentage >= 50) return "bg-orange-100";
    if (percentage >= 30) return "bg-red-100";
    return "bg-red-200"; // Very rotten/bad
  };
  
  const getStatusIcon = (percentage: number) => {
    if (percentage >= 75) return <Check className="h-4 w-4 sm:h-5 sm:w-5" />;
    if (percentage >= 50) return <AlertCircle className="h-4 w-4 sm:h-5 sm:w-5" />;
    if (percentage >= 30) return <AlertCircle className="h-4 w-4 sm:h-5 sm:w-5" />;
    return <ShieldAlert className="h-4 w-4 sm:h-5 sm:w-5" />;
  };
  
  const getStatusLabel = (percentage: number) => {
    if (percentage >= 90) return "Fresh";
    if (percentage >= 75) return "Good";
    if (percentage >= 50) return "Fair";
    if (percentage >= 30) return "Poor";
    return "Unsafe";
  };
  
  // Display health warning for diseased produce or very low quality
  const isBadQuality = adjustedFreshness < 50 || isDiseased;
  
  // If produce is incorrect, show error
  if (!isCorrectProduce) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 mb-4">
        <div className="flex items-center gap-3">
          <AlertCircle className="text-red-600 h-5 w-5 flex-shrink-0" />
          <h3 className="font-medium text-red-700">Incorrect Produce Detected</h3>
        </div>
        <p className="mt-2 text-sm text-red-600">
          The image does not appear to contain the selected produce type. Please try again with a correct image.
        </p>
        <div className="mt-3 bg-white/70 rounded-md p-3 border border-red-100">
          <p className="text-xs text-red-600/80 flex items-center">
            <Info className="h-3.5 w-3.5 mr-1.5 flex-shrink-0" />
            Our system detected features inconsistent with produce or specifically not matching the selected type.
          </p>
        </div>
      </div>
    );
  }
  
  // For potentially unsafe produce (rotten, damaged, or with disease)
  if (isBadQuality) {
    const severity = isDiseased ? "Unsafe - Disease Detected" : 
                      (adjustedFreshness < 30 ? "Unsafe - Poor Quality" : 
                      "Low Quality Produce");
    
    return (
      <div className="space-y-4">
        <div className="rounded-lg border border-red-300 bg-red-50 p-4">
          <div className="flex items-center gap-3 mb-2">
            {isDiseased ? (
              <ShieldAlert className="text-red-600 h-5 w-5 flex-shrink-0" />
            ) : (
              <Trash2 className="text-red-600 h-5 w-5 flex-shrink-0" />
            )}
            <h3 className="font-medium text-red-700">{severity}</h3>
          </div>
          <p className="mb-3 text-sm text-red-600">
            {isDiseased 
              ? "This produce shows signs of disease or damage and may not be safe for consumption."
              : "This produce appears to be past its prime and reduced in quality."}
          </p>
          
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-red-800 font-medium text-sm flex items-center">
              <span className="bg-red-100 p-1 rounded-full mr-2">
                <Leaf className="h-3.5 w-3.5 text-red-600" />
              </span>
              Freshness Analysis
            </h3>
            <span className="font-bold text-red-800">
              {isDiseased ? `${adjustedFreshness}%` : freshness}
            </span>
          </div>
          
          <div className="w-full bg-white/80 rounded-full h-2.5">
            <div 
              className="h-2.5 rounded-full bg-red-600"
              style={{ width: `${adjustedFreshness}%` }}
            ></div>
          </div>
        </div>
        
        {details && (
          <div className="grid grid-cols-2 gap-3">
            <DetailItem title="Color" value={details.color} warning={true} />
            <DetailItem title="Texture" value={details.texture} warning={true} />
            <DetailItem title="Surface Spotting" value={details.spotting} warning={true} />
            <DetailItem title="Firmness" value={details.firmness} warning={true} />
          </div>
        )}
      </div>
    );
  }
  
  // Standard display for acceptable freshness ranges
  return (
    <div className="space-y-4">
      <div className={`rounded-lg p-4 ${getStatusBackground(adjustedFreshness)}`}>
        <div className="flex justify-between items-center mb-2">
          <h3 className={`font-medium ${getStatusColor(adjustedFreshness)} flex items-center`}>
            <span className={`p-1 rounded-full mr-2 ${adjustedFreshness >= 75 ? 'bg-green-50/80' : 'bg-amber-50/80'}`}>
              {getStatusIcon(adjustedFreshness)}
            </span>
            Freshness Analysis
          </h3>
          <span className={`font-bold ${getStatusColor(adjustedFreshness)} flex items-center`}>
            {freshness}
            <span className="ml-1.5 text-xs font-medium px-1.5 py-0.5 rounded-full bg-white/60">
              {getStatusLabel(adjustedFreshness)}
            </span>
          </span>
        </div>
        
        <div className="w-full bg-white rounded-full h-2.5">
          <div 
            className={`h-2.5 rounded-full ${
              adjustedFreshness >= 90 ? "bg-green-500" : 
              adjustedFreshness >= 75 ? "bg-amber-500" : 
              adjustedFreshness >= 50 ? "bg-orange-500" : 
              adjustedFreshness >= 30 ? "bg-red-500" :
              "bg-red-800"
            }`}
            style={{ width: `${adjustedFreshness}%` }}
          ></div>
        </div>
      </div>
      
      {details && (
        <div className="grid grid-cols-2 gap-3">
          <DetailItem 
            title="Color" 
            value={details.color} 
            warning={adjustedFreshness < 60} 
          />
          <DetailItem 
            title="Texture" 
            value={details.texture} 
            warning={adjustedFreshness < 60} 
          />
          <DetailItem 
            title="Surface Spotting" 
            value={details.spotting} 
            warning={adjustedFreshness < 60} 
          />
          <DetailItem 
            title="Firmness" 
            value={details.firmness} 
            warning={adjustedFreshness < 60} 
          />
        </div>
      )}
    </div>
  );
};

const DetailItem = ({ 
  title, 
  value, 
  warning = false 
}: { 
  title: string; 
  value: string; 
  warning?: boolean;
}) => {
  return (
    <div className={`rounded-lg ${warning ? 'bg-red-50 border border-red-100' : 'bg-gray-50 border border-gray-100'} p-3`}>
      <div className="flex justify-between items-center mb-1">
        <span className={`text-xs ${warning ? 'text-red-500' : 'text-gray-500'}`}>{title}</span>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Info className={`h-3.5 w-3.5 ${warning ? 'text-red-400 hover:text-red-600' : 'text-gray-400 hover:text-gray-600'} cursor-help`} />
            </TooltipTrigger>
            <TooltipContent>
              <p className="text-xs max-w-48">This data is based on visual analysis of your produce.</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      <p className={`text-sm font-medium ${warning ? 'text-red-800' : 'text-gray-800'}`}>{value}</p>
    </div>
  );
};

export default AnalysisResults;
