
import React from "react";
import { Check, X, AlertCircle, Info } from "lucide-react";
import { 
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface AnalysisResultsProps {
  freshness: string;
  isCorrectProduce: boolean;
  details?: {
    color: string;
    texture: string;
    spotting: string;
    firmness: string;
  };
}

const AnalysisResults = ({ freshness, isCorrectProduce, details }: AnalysisResultsProps) => {
  // Convert freshness string to a number
  const freshnessPercentage = parseInt(freshness.replace('%', ''));
  
  // Determine color based on freshness
  const getStatusColor = (percentage: number) => {
    if (percentage >= 90) return "text-green-600";
    if (percentage >= 75) return "text-amber-500";
    if (percentage >= 50) return "text-orange-500";
    return "text-red-600";
  };
  
  const getStatusBackground = (percentage: number) => {
    if (percentage >= 90) return "bg-green-100";
    if (percentage >= 75) return "bg-amber-100";
    if (percentage >= 50) return "bg-orange-100";
    return "bg-red-100";
  };
  
  // If produce is incorrect, show error
  if (!isCorrectProduce) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 mb-4">
        <div className="flex items-center gap-3">
          <AlertCircle className="text-red-600 h-5 w-5" />
          <h3 className="font-medium text-red-700">Incorrect Produce Detected</h3>
        </div>
        <p className="mt-2 text-sm text-red-600">
          The image does not match the selected produce type. Please try again with a correct image.
        </p>
      </div>
    );
  }
  
  return (
    <div className="space-y-4">
      <div className={`rounded-lg p-4 ${getStatusBackground(freshnessPercentage)}`}>
        <div className="flex justify-between items-center mb-2">
          <h3 className={`font-medium ${getStatusColor(freshnessPercentage)}`}>
            Freshness Analysis
          </h3>
          <span className={`font-bold ${getStatusColor(freshnessPercentage)}`}>
            {freshness}
          </span>
        </div>
        
        <div className="w-full bg-white rounded-full h-2.5">
          <div 
            className={`h-2.5 rounded-full ${
              freshnessPercentage >= 90 ? "bg-green-500" : 
              freshnessPercentage >= 75 ? "bg-amber-500" : 
              freshnessPercentage >= 50 ? "bg-orange-500" : 
              "bg-red-500"
            }`}
            style={{ width: `${freshnessPercentage}%` }}
          ></div>
        </div>
      </div>
      
      {details && (
        <div className="grid grid-cols-2 gap-3">
          <DetailItem title="Color" value={details.color} />
          <DetailItem title="Texture" value={details.texture} />
          <DetailItem title="Surface Spotting" value={details.spotting} />
          <DetailItem title="Firmness" value={details.firmness} />
        </div>
      )}
    </div>
  );
};

const DetailItem = ({ title, value }: { title: string; value: string }) => {
  return (
    <div className="rounded-lg bg-gray-50 p-3 border border-gray-100">
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs text-gray-500">{title}</span>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Info className="h-3.5 w-3.5 text-gray-400 hover:text-gray-600 cursor-help" />
            </TooltipTrigger>
            <TooltipContent>
              <p className="text-xs max-w-48">This data is based on visual analysis of your produce.</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      <p className="text-sm font-medium text-gray-800">{value}</p>
    </div>
  );
};

export default AnalysisResults;
