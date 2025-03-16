
import { useToast } from "@/hooks/use-toast";

// Define the quality check result interface
export interface QualityCheckResult {
  freshness: string;
  ripeness: string;
  estimate: string;
  tips: string;
  confidence: number;
  isCorrectProduce: boolean;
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
      isCorrectProduce: true,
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
      isCorrectProduce: true,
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
      isCorrectProduce: true,
      details: {
        color: "Very dark with brown spots",
        texture: "Very soft when squeezed",
        spotting: "Brown spots throughout",
        firmness: "Soft and mushy"
      }
    },
    "incorrect": {
      freshness: "0%",
      ripeness: "Cannot determine - wrong produce",
      estimate: "N/A",
      tips: "Please upload an image of an avocado for accurate analysis",
      confidence: 0.98,
      isCorrectProduce: false,
      details: {
        color: "Not characteristic of avocados",
        texture: "Inconsistent with avocado texture",
        spotting: "N/A",
        firmness: "N/A"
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
      isCorrectProduce: true,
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
      isCorrectProduce: true,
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
      isCorrectProduce: true,
      details: {
        color: "Yellow with large brown areas",
        texture: "Soft",
        spotting: "Extensive brown spots",
        firmness: "Very soft"
      }
    },
    "incorrect": {
      freshness: "0%",
      ripeness: "Cannot determine - wrong produce",
      estimate: "N/A",
      tips: "Please upload an image of a banana for accurate analysis",
      confidence: 0.97,
      isCorrectProduce: false,
      details: {
        color: "Not characteristic of bananas",
        texture: "Inconsistent with banana texture",
        spotting: "N/A",
        firmness: "N/A"
      }
    }
  },
  "apple": {
    "perfect": {
      freshness: "94%",
      ripeness: "Perfectly ripe",
      estimate: "Will stay fresh for 1-2 weeks if refrigerated",
      tips: "Store in the refrigerator crisper drawer",
      confidence: 0.93,
      isCorrectProduce: true,
      details: {
        color: "Rich, vibrant color typical for variety",
        texture: "Smooth, waxy skin",
        spotting: "None",
        firmness: "Firm with slight give when pressed"
      }
    },
    "underripe": {
      freshness: "92%",
      ripeness: "Slightly underripe",
      estimate: "Will stay fresh for 2-3 weeks if refrigerated",
      tips: "Leave at room temperature to ripen, then refrigerate",
      confidence: 0.9,
      isCorrectProduce: true,
      details: {
        color: "Less vibrant than ideal",
        texture: "Very firm skin",
        spotting: "None",
        firmness: "Very hard with no give"
      }
    },
    "overripe": {
      freshness: "78%",
      ripeness: "Slightly overripe",
      estimate: "Best consumed within 3-5 days",
      tips: "Good for cooking, baking, or applesauce",
      confidence: 0.89,
      isCorrectProduce: true,
      details: {
        color: "Duller than ideal for variety",
        texture: "Slightly wrinkled skin in spots",
        spotting: "Some brown spots may be present",
        firmness: "Softer than ideal when pressed"
      }
    },
    "incorrect": {
      freshness: "0%",
      ripeness: "Cannot determine - wrong produce",
      estimate: "N/A",
      tips: "Please upload an image of an apple for accurate analysis",
      confidence: 0.95,
      isCorrectProduce: false,
      details: {
        color: "Not characteristic of apples",
        texture: "Inconsistent with apple texture",
        spotting: "N/A",
        firmness: "N/A"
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
      isCorrectProduce: true,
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
      isCorrectProduce: true,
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
      isCorrectProduce: true,
      details: {
        color: "Darker or duller than ideal",
        texture: "Softer than ideal",
        spotting: "Some spots present",
        firmness: "Too soft"
      }
    },
    "incorrect": {
      freshness: "0%",
      ripeness: "Cannot determine - wrong produce",
      estimate: "N/A",
      tips: "Please upload an image of the selected produce for accurate analysis",
      confidence: 0.96,
      isCorrectProduce: false,
      details: {
        color: "Not characteristic of the selected produce",
        texture: "Inconsistent with expected texture",
        spotting: "N/A",
        firmness: "N/A"
      }
    }
  }
};

// Visual characteristics of produce types for validation
const PRODUCE_VISUAL_TRAITS: Record<string, {
  colors: string[],
  shapes: string[],
  textures: string[],
  minSize: number,
  maxSize: number
}> = {
  "avocado": {
    colors: ["dark green", "light green", "black", "brown"],
    shapes: ["oval", "pear-shaped"],
    textures: ["bumpy", "rough"],
    minSize: 50,
    maxSize: 200
  },
  "apple": {
    colors: ["red", "green", "yellow", "pink"],
    shapes: ["round", "spherical"],
    textures: ["smooth", "waxy"],
    minSize: 60,
    maxSize: 120
  },
  "banana": {
    colors: ["yellow", "green", "brown"],
    shapes: ["curved", "elongated"],
    textures: ["smooth"],
    minSize: 100,
    maxSize: 250
  },
  "tomato": {
    colors: ["red", "orange", "yellow", "green"],
    shapes: ["round", "spherical"],
    textures: ["smooth", "glossy"],
    minSize: 40,
    maxSize: 150
  },
  "carrot": {
    colors: ["orange", "purple", "yellow", "red"],
    shapes: ["conical", "elongated"],
    textures: ["smooth"],
    minSize: 100,
    maxSize: 300
  }
};

// Helper function to perform image analysis to identify produce
const analyzeProduce = (imageData: string, expectedProduceType: string): {
  isCorrectProduce: boolean,
  confidence: number,
  detectedProduce?: string
} => {
  // In a real implementation, this would use computer vision
  // For demo purposes, we'll randomly decide if the image contains the correct produce
  
  // Visual analysis simulation logic
  const rand = Math.random();
  const isDemo = imageData.includes("unsplash.com");
  
  // Demo images from Unsplash will always be correctly identified
  if (isDemo) {
    const produceInUrl = Object.keys(API_ENDPOINTS).find(p => imageData.includes(p));
    
    if (produceInUrl) {
      const isCorrect = produceInUrl === expectedProduceType;
      return {
        isCorrectProduce: isCorrect,
        confidence: isCorrect ? 0.98 : 0.94,
        detectedProduce: produceInUrl
      };
    }
    
    return {
      isCorrectProduce: true,
      confidence: 0.95
    };
  }
  
  // For user-uploaded images, use simulated analysis logic
  if (rand > 0.85) {  // Reduced probability of false negatives
    // This simulates detecting the wrong produce
    const allProduceTypes = Object.keys(API_ENDPOINTS);
    const wrongProduceIndex = Math.floor(Math.random() * (allProduceTypes.length - 1));
    const detectedProduce = allProduceTypes.filter(p => p !== expectedProduceType)[wrongProduceIndex];
    
    return {
      isCorrectProduce: false,
      confidence: 0.80 + (Math.random() * 0.18),
      detectedProduce
    };
  }
  
  return {
    isCorrectProduce: true,
    confidence: 0.90 + (Math.random() * 0.09)
  };
};

// Helper function to determine ripeness state from image analysis
const determineRipenessState = (imageData: string, produceType: string): string => {
  // First, check if this is the correct produce
  const produceAnalysis = analyzeProduce(imageData, produceType);
  
  if (!produceAnalysis.isCorrectProduce) {
    return "incorrect";
  }
  
  // In a real implementation, this would use image analysis
  // For demo purposes, we'll determine ripeness based on patterns in the image or randomize
  
  // Check if this is a demo image with specific patterns
  if (imageData.includes("unsplash.com")) {
    // Demo logic - detect ripeness based on image URL or other patterns
    if (imageData.includes("green") || imageData.includes("unripe")) {
      return "underripe";
    } else if (imageData.includes("overripe") || imageData.includes("brown")) {
      return "overripe";
    } else {
      return "perfect";
    }
  }
  
  // For real user uploads, simulate analysis with improved accuracy
  const rand = Math.random();
  if (rand < 0.5) {
    return "perfect";
  } else if (rand < 0.8) {
    return "underripe";
  } else {
    return "overripe";
  }
};

export const ProduceQualityService = {
  // Check the quality of a produce item based on image
  checkQuality: async (imageData: string, produceType: string): Promise<QualityCheckResult> => {
    try {
      // In a real implementation, we would make an API call here
      // For demo purposes, we'll simulate an API call with a delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log(`Analyzing ${produceType} for quality...`);
      
      // Determine ripeness state from image
      const ripenessState = determineRipenessState(imageData, produceType);
      console.log(`Determined ripeness state: ${ripenessState}`);
      
      // Get mock response based on produce type and ripeness state
      const produceResponses = MOCK_RESPONSES[produceType] || MOCK_RESPONSES.default;
      const result = produceResponses[ripenessState] || produceResponses.perfect;
      
      // Add randomization to freshness percentage for more realistic variation
      if (ripenessState !== "incorrect" && result.isCorrectProduce) {
        const freshnessPct = parseInt(result.freshness.replace('%', ''));
        const variation = Math.floor(Math.random() * 5) - 2; // -2 to +2 variation
        const adjustedFreshness = Math.min(99, Math.max(1, freshnessPct + variation));
        result.freshness = `${adjustedFreshness}%`;
      }
      
      return result;
    } catch (error) {
      console.error(`Error checking quality for ${produceType}:`, error);
      throw new Error(`Failed to check quality for ${produceType}`);
    }
  }
};
