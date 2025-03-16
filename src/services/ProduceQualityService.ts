
import { useToast } from "@/hooks/use-toast";

// Define the quality check result interface
export interface QualityCheckResult {
  freshness: string;
  ripeness: string;
  estimate: string;
  tips: string;
  confidence: number;
  details?: {
    color: string;
    texture: string;
    spotting: string;
    firmness: string;
  };
}

// APIs for each produce type
const API_ENDPOINTS: Record<string, string> = {
  // Fruits
  "avocado": "/api/quality/fruits/avocado",
  "apple": "/api/quality/fruits/apple",
  "banana": "/api/quality/fruits/banana",
  "strawberry": "/api/quality/fruits/strawberry",
  "mango": "/api/quality/fruits/mango",
  "pineapple": "/api/quality/fruits/pineapple",
  "kiwi": "/api/quality/fruits/kiwi",
  "grape": "/api/quality/fruits/grape",
  
  // Vegetables
  "tomato": "/api/quality/vegetables/tomato",
  "carrot": "/api/quality/vegetables/carrot",
  "broccoli": "/api/quality/vegetables/broccoli",
  "bell-pepper": "/api/quality/vegetables/bell-pepper",
};

// Mock API response data for development
const MOCK_RESPONSES: Record<string, Record<string, QualityCheckResult>> = {
  "avocado": {
    "perfect": {
      freshness: "95%",
      ripeness: "Perfect for today",
      estimate: "Will stay fresh for 2-3 more days",
      tips: "Store at room temperature until ripe, then refrigerate",
      confidence: 0.95,
      details: {
        color: "Dark green to nearly black",
        texture: "Slightly yielding when gently squeezed",
        spotting: "None to minimal",
        firmness: "Firm with slight give"
      }
    },
    "underripe": {
      freshness: "98%",
      ripeness: "Underripe - needs 1-2 days",
      estimate: "Will stay fresh for 3-5 more days",
      tips: "Place in a paper bag with a banana to speed ripening",
      confidence: 0.92,
      details: {
        color: "Bright green",
        texture: "Firm and hard",
        spotting: "None",
        firmness: "Very firm with no give"
      }
    },
    "overripe": {
      freshness: "70%",
      ripeness: "Overripe - use immediately",
      estimate: "Best used within 24 hours",
      tips: "Perfect for guacamole or smoothies",
      confidence: 0.88,
      details: {
        color: "Very dark with brown spots",
        texture: "Very soft when squeezed",
        spotting: "Brown spots throughout",
        firmness: "Soft and mushy"
      }
    }
  },
  "banana": {
    "perfect": {
      freshness: "96%",
      ripeness: "Perfectly ripe",
      estimate: "Will stay fresh for 1-2 more days",
      tips: "Store at room temperature away from other fruits",
      confidence: 0.96,
      details: {
        color: "Bright yellow with small brown spots",
        texture: "Firm but yielding",
        spotting: "Small brown spots",
        firmness: "Gives slightly when pressed"
      }
    },
    "underripe": {
      freshness: "99%",
      ripeness: "Underripe - slightly green",
      estimate: "Will stay fresh for 3-4 more days",
      tips: "Keep at room temperature to ripen naturally",
      confidence: 0.94,
      details: {
        color: "Yellow with green tips",
        texture: "Firm",
        spotting: "None",
        firmness: "Hard with no give"
      }
    },
    "overripe": {
      freshness: "75%",
      ripeness: "Overripe - very sweet",
      estimate: "Use immediately",
      tips: "Perfect for banana bread or smoothies",
      confidence: 0.91,
      details: {
        color: "Yellow with large brown areas",
        texture: "Soft",
        spotting: "Extensive brown spots",
        firmness: "Very soft"
      }
    }
  },
  // Default mock responses for other produce
  "default": {
    "perfect": {
      freshness: "94%",
      ripeness: "Perfect ripeness",
      estimate: "Will stay fresh for 3-5 more days",
      tips: "Store properly for maximum freshness",
      confidence: 0.94,
      details: {
        color: "Vibrant, characteristic color",
        texture: "Firm and fresh",
        spotting: "None to minimal",
        firmness: "Appropriate firmness"
      }
    },
    "underripe": {
      freshness: "97%",
      ripeness: "Slightly underripe",
      estimate: "Will stay fresh for 5-7 more days",
      tips: "Allow to ripen at room temperature",
      confidence: 0.90,
      details: {
        color: "Lighter than ideal",
        texture: "Harder than ideal",
        spotting: "None",
        firmness: "Too firm"
      }
    },
    "overripe": {
      freshness: "72%",
      ripeness: "Slightly overripe",
      estimate: "Best used within 1-2 days",
      tips: "Use in cooking or smoothies",
      confidence: 0.85,
      details: {
        color: "Darker or duller than ideal",
        texture: "Softer than ideal",
        spotting: "Some spots present",
        firmness: "Too soft"
      }
    }
  }
};

// Helper function to determine ripeness state from image analysis
const determineRipenessState = (imageData: string, produceType: string): string => {
  // In a real implementation, this would use image analysis
  // For demo purposes, we'll randomly select a ripeness state
  const states = ["perfect", "underripe", "overripe"];
  const randomIndex = Math.floor(Math.random() * states.length);
  return states[randomIndex];
};

export const ProduceQualityService = {
  // Check the quality of a produce item based on image
  checkQuality: async (imageData: string, produceType: string): Promise<QualityCheckResult> => {
    try {
      // In a real implementation, we would make an API call here
      // For demo purposes, we'll simulate an API call with a delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Determine ripeness state from image
      const ripenessState = determineRipenessState(imageData, produceType);
      
      // Get mock response based on produce type and ripeness state
      const produceResponses = MOCK_RESPONSES[produceType] || MOCK_RESPONSES.default;
      return produceResponses[ripenessState] || produceResponses.perfect;
    } catch (error) {
      console.error(`Error checking quality for ${produceType}:`, error);
      throw new Error(`Failed to check quality for ${produceType}`);
    }
  }
};
