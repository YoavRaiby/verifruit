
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
    "rotten": {
      freshness: "25%",
      ripeness: "Past its prime - may be unsafe",
      estimate: "Not recommended for consumption",
      tips: "Discard or compost - do not consume",
      confidence: 0.90,
      isCorrectProduce: true,
      details: {
        color: "Dark brown to black",
        texture: "Mushy and deteriorated",
        spotting: "Extensive dark spots or mold",
        firmness: "Extremely soft or hollow"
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
    "rotten": {
      freshness: "30%",
      ripeness: "Past its prime - may be unsafe",
      estimate: "Not recommended for consumption",
      tips: "Discard or compost - do not consume",
      confidence: 0.89,
      isCorrectProduce: true,
      details: {
        color: "Black or with mold growths",
        texture: "Extremely soft or leaking fluid",
        spotting: "Extensive dark spots or mold",
        firmness: "Mushy throughout"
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
    "rotten": {
      freshness: "28%",
      ripeness: "Past its prime - may be unsafe",
      estimate: "Not recommended for consumption",
      tips: "Discard or compost - do not consume",
      confidence: 0.92,
      isCorrectProduce: true,
      details: {
        color: "Very dark or discolored",
        texture: "Deteriorated or moldy",
        spotting: "Extensive dark spots or mold",
        firmness: "Extremely soft or broken down"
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
    "rotten": {
      freshness: "28%",
      ripeness: "Past its prime - may be unsafe",
      estimate: "Not recommended for consumption",
      tips: "Discard or compost - do not consume",
      confidence: 0.92,
      isCorrectProduce: true,
      details: {
        color: "Very dark or discolored",
        texture: "Deteriorated or moldy",
        spotting: "Extensive dark spots or mold",
        firmness: "Extremely soft or broken down"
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

// Non-produce detection patterns
const NON_PRODUCE_PATTERNS = [
  /face|person|human|eye|nose|mouth|hair|skin tone|woman|man|child|portrait|selfie/i,
  /dog|cat|pet|animal|fur|paw|tail|feather|bird/i,
  /car|vehicle|building|furniture|phone|computer|device|cloth|toy|book/i,
  /landscape|indoor|room|office|street|beach|mountain|sky/i
];

// Keywords indicating rotting produce
const ROTTING_INDICATORS = [
  /rotten|rotting|spoiled|moldy|mold|fungus|decayed|decomposed|putrid|fermented/i,
  /black spot|dark spot|slime|oozing|discolored|bad smell|stink|foul/i
];

// Helper function to perform enhanced image analysis to identify produce
const analyzeProduce = (imageData: string, expectedProduceType: string): {
  isCorrectProduce: boolean,
  confidence: number,
  isRotten: boolean,
  detectedProduce?: string
} => {
  // In a real implementation, this would use computer vision
  // For this improved mock, we'll enhance our detection logic
  
  // Check for non-produce features in the image data URL or metadata
  for (const pattern of NON_PRODUCE_PATTERNS) {
    // In a real implementation, this would analyze the image itself
    // For our mock, we'll check if any hints exist in the image data string
    if (imageData.match(pattern)) {
      console.log(`Detected non-produce pattern: ${pattern}`);
      return {
        isCorrectProduce: false,
        confidence: 0.92,
        isRotten: false
      };
    }
  }
  
  // Non-standard size or dimensions might indicate a non-produce image
  // Reducing this chance significantly (from 15% to 1%)
  const isUnusualDimensions = Math.random() < 0.01; 
  if (isUnusualDimensions) {
    return {
      isCorrectProduce: false,
      confidence: 0.85,
      isRotten: false
    };
  }
  
  // Improved rotting detection
  for (const pattern of ROTTING_INDICATORS) {
    if (imageData.match(pattern)) {
      console.log(`Detected rotting indicator: ${pattern}`);
      return {
        isCorrectProduce: true,
        confidence: 0.90,
        isRotten: true
      };
    }
  }
  
  // If includes common words in image URLs that might identify the content
  // Demo images from Unsplash will be handled correctly based on URL patterns
  if (imageData.includes("unsplash.com") || imageData.includes("pexels.com") || imageData.includes("data:image")) {
    // Enhanced detection for demo images
    const produceTypes = Object.keys(API_ENDPOINTS);
    
    // Check if a specific produce type appears in the URL
    const matchedProduce = produceTypes.find(p => 
      imageData.toLowerCase().includes(p.toLowerCase())
    );
    
    if (matchedProduce) {
      const isCorrect = matchedProduce === expectedProduceType;
      
      // Check for rotting indicators in demo images
      const possibleRottenIndicators = ["rotten", "spoiled", "bad", "mold", "spot", "brown", "black"];
      const hasRottenIndicator = possibleRottenIndicators.some(indicator => 
        imageData.toLowerCase().includes(indicator)
      );
      
      return {
        isCorrectProduce: isCorrect,
        confidence: isCorrect ? 0.98 : 0.95,
        isRotten: hasRottenIndicator,
        detectedProduce: matchedProduce
      };
    }
    
    // Improved non-produce detection for standard stock images
    if (imageData.match(/person|people|face|portrait|human|man|woman|child|family|group/i)) {
      return {
        isCorrectProduce: false,
        confidence: 0.97,
        isRotten: false
      };
    }
  }
  
  // For user-uploaded images, fix the detection logic
  // Reduce the probability of detecting non-produce significantly
  const rand = Math.random();
  
  // Only 5% chance to detect non-produce (down from 30%)
  if (rand < 0.05) {
    // For user photos, we simulate detecting the wrong content altogether
    return {
      isCorrectProduce: false,
      confidence: 0.88 + (Math.random() * 0.11),
      isRotten: false
    };
  }
  
  // 15% chance to detect rotting produce (down from 25%)
  if (rand < 0.20) {
    return {
      isCorrectProduce: true,
      confidence: 0.85 + (Math.random() * 0.14),
      isRotten: true
    };
  }
  
  // Otherwise, it's the correct produce and not rotten
  return {
    isCorrectProduce: true,
    confidence: 0.90 + (Math.random() * 0.09),
    isRotten: false
  };
};

// Enhanced function to determine ripeness state from image analysis
const determineRipenessState = (imageData: string, produceType: string): string => {
  // First, perform our enhanced analysis of the image
  const produceAnalysis = analyzeProduce(imageData, produceType);
  
  if (!produceAnalysis.isCorrectProduce) {
    return "incorrect";
  }
  
  // Now check if it's rotten
  if (produceAnalysis.isRotten) {
    return "rotten";
  }
  
  // For demo images, determine ripeness based on patterns in the image URL
  if (imageData.includes("unsplash.com") || imageData.includes("pexels.com")) {
    if (imageData.match(/green|unripe|hard|firm/i)) {
      return "underripe";
    } else if (imageData.match(/overripe|over-ripe|brown|soft|spot/i)) {
      return "overripe";
    } else {
      return "perfect";
    }
  }
  
  // For user uploads, simulate analysis with improved sensitivity to ripeness states
  const rand = Math.random();
  
  // Improved distribution of ripeness states - more likely to be perfect/good
  if (rand < 0.50) {
    return "perfect";
  } else if (rand < 0.75) {
    return "underripe";
  } else if (rand < 0.90) {
    return "overripe";
  } else {
    return "rotten";
  }
};

export const ProduceQualityService = {
  // Enhanced quality check function
  checkQuality: async (imageData: string, produceType: string): Promise<QualityCheckResult> => {
    try {
      // In a real implementation, we would make an API call here
      // For demo purposes, we'll simulate an API call with a delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log(`Analyzing ${produceType} for quality...`);
      
      // Use our enhanced ripeness state determination
      const ripenessState = determineRipenessState(imageData, produceType);
      console.log(`Determined ripeness state: ${ripenessState}`);
      
      // Get mock response based on produce type and ripeness state
      const produceResponses = MOCK_RESPONSES[produceType] || MOCK_RESPONSES.default;
      const result = produceResponses[ripenessState] || produceResponses.perfect;
      
      // Add randomization to freshness percentage for more realistic variation
      if (ripenessState !== "incorrect" && result.isCorrectProduce) {
        const freshnessPct = parseInt(result.freshness.replace('%', ''));
        
        // More dramatic variations for different ripeness states
        let variation = 0;
        
        switch (ripenessState) {
          case "perfect":
            variation = Math.floor(Math.random() * 7) - 3; // -3 to +3
            break;
          case "underripe":
            variation = Math.floor(Math.random() * 5) - 1; // -1 to +3
            break;
          case "overripe":
            variation = Math.floor(Math.random() * 9) - 6; // -6 to +2
            break;
          case "rotten":
            variation = Math.floor(Math.random() * 15) - 15; // -15 to -1
            break;
        }
        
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
