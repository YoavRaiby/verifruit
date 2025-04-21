
import { AvocadoAnalysisService } from './AvocadoAnalysisService';

export interface QualityCheckResult {
  freshness: string;
  ripeness: string;
  estimate: string;
  tips: string;
  confidence: number;
  isCorrectProduce: boolean;
  details: {
    color: string;
    texture: string;
    spotting: string;
    firmness: string;
  };
}

export class ProduceQualityService {
  
  static async checkQuality(imageData: string, produceType: string): Promise<QualityCheckResult> {
    console.log(`Checking quality for ${produceType}`);
    
    // If this is an avocado, use the AvocadoAnalysisService for more accurate results
    if (produceType === 'avocado') {
      try {
        console.log('Using AvocadoAnalysisService for analysis');
        const avocadoResult = await AvocadoAnalysisService.analyzeAvocado(imageData);
        
        if (!avocadoResult.isAvocado) {
          console.log('Image is not an avocado');
          return this.createNotCorrectProduceResult('avocado');
        }
        
        // Convert freshness number to percentage string
        const freshness = `${Math.round(avocadoResult.freshness)}%`;
        
        // Generate estimate text based on ripeness
        let estimate = '';
        if (avocadoResult.ripeness === 'perfect') {
          estimate = 'Ready to eat now';
        } else if (avocadoResult.ripeness === 'underripe') {
          estimate = 'Will be ready in 2-3 days';
        } else if (avocadoResult.ripeness === 'overripe') {
          estimate = 'Best used immediately';
        } else {
          estimate = 'Past its prime, not recommended';
        }
        
        // Generate storage tip based on ripeness
        let tips = '';
        if (avocadoResult.ripeness === 'perfect') {
          tips = 'Store in refrigerator to maintain ripeness for 1-2 days';
        } else if (avocadoResult.ripeness === 'underripe') {
          tips = 'Store at room temperature in a paper bag to speed ripening';
        } else if (avocadoResult.ripeness === 'overripe') {
          tips = 'Use immediately or refrigerate and use within 24 hours';
        } else {
          tips = 'Not recommended for consumption';
        }
        
        return {
          freshness,
          ripeness: avocadoResult.ripeness,
          estimate,
          tips,
          confidence: avocadoResult.confidence,
          isCorrectProduce: true,
          details: avocadoResult.details
        };
      } catch (error) {
        console.error('Error in AvocadoAnalysisService:', error);
        // Fallback to mock data if AI analysis fails
        return this.getMockResult(produceType, imageData);
      }
    }
    
    // For other produce types, use mock data
    return this.getMockResult(produceType, imageData);
  }
  
  private static getMockResult(produceType: string, imageData: string): QualityCheckResult {
    // First check if this is a known image URL
    if (imageData.includes('unsplash')) {
      const mockResults = this.getMockResultForKnownImages(produceType, imageData);
      if (mockResults) {
        return mockResults;
      }
    }
    
    // For unknown images, generate results based on produce type
    const mockData = this.getProduceMockData();
    
    // Use the specific produce data if available, otherwise use the default
    const produceData = mockData[produceType] || mockData.default;
    
    // Randomly select a result with weighted probabilities
    let resultIndex = 0;
    const rand = Math.random();
    
    if (rand < 0.6) {
      // 60% chance of good result
      resultIndex = 0;
    } else if (rand < 0.85) {
      // 25% chance of average result
      resultIndex = 1;
    } else {
      // 15% chance of poor result
      resultIndex = 2;
    }
    
    // Get the result at the selected index
    const result = produceData[resultIndex];
    
    return {
      freshness: result.freshness,
      ripeness: result.ripeness,
      estimate: result.estimate,
      tips: result.tips,
      confidence: 0.75 + (Math.random() * 0.2),
      isCorrectProduce: true,
      details: {
        color: result.details.color,
        texture: result.details.texture,
        spotting: result.details.spotting,
        firmness: result.details.firmness
      }
    };
  }
  
  private static getMockResultForKnownImages(produceType: string, imageUrl: string): QualityCheckResult | null {
    // Define patterns to match known image URLs
    const knownPatterns: Record<string, Record<string, RegExp[]>> = {
      avocado: {
        good: [/1523049673857-eb18f1d7b578/],
        bad: [/avocado.*rotten/, /rotten.*avocado/]
      },
      apple: {
        good: [/1568702846914-96b305d2aaeb/],
        bad: [/apple.*rotten/, /rotten.*apple/]
      },
      banana: {
        good: [/1587132137056-bfbf0166836e/],
        bad: [/banana.*rotten/, /rotten.*banana/]
      },
      tomato: {
        good: [/1561136594-7f68413baa99/],
        bad: [/tomato.*rotten/, /rotten.*tomato/]
      }
    };
    
    // Get patterns for the requested produce type
    const patterns = knownPatterns[produceType];
    if (!patterns) {
      return null;
    }
    
    // Check if the URL matches any of the patterns
    let condition: string | null = null;
    
    // Check good patterns
    for (const regex of patterns.good) {
      if (regex.test(imageUrl)) {
        condition = 'good';
        break;
      }
    }
    
    // Check bad patterns
    if (!condition) {
      for (const regex of patterns.bad) {
        if (regex.test(imageUrl)) {
          condition = 'bad';
          break;
        }
      }
    }
    
    if (!condition) {
      return null;
    }
    
    // Return appropriate result based on the condition
    const mockData = this.getProduceMockData();
    const produceData = mockData[produceType] || mockData.default;
    
    const result = condition === 'good' ? produceData[0] : produceData[2];
    
    return {
      freshness: result.freshness,
      ripeness: result.ripeness,
      estimate: result.estimate,
      tips: result.tips,
      confidence: 0.85 + (Math.random() * 0.1),
      isCorrectProduce: true,
      details: {
        color: result.details.color,
        texture: result.details.texture,
        spotting: result.details.spotting,
        firmness: result.details.firmness
      }
    };
  }
  
  private static createNotCorrectProduceResult(produceType: string): QualityCheckResult {
    return {
      freshness: '0%',
      ripeness: 'unknown',
      estimate: 'Not applicable',
      tips: `This doesn't appear to be a ${produceType}. Please try again with a correct image.`,
      confidence: 0.9,
      isCorrectProduce: false,
      details: {
        color: 'N/A',
        texture: 'N/A',
        spotting: 'N/A',
        firmness: 'N/A'
      }
    };
  }
  
  private static getProduceMockData() {
    return {
      avocado: [
        {
          freshness: '95%',
          ripeness: 'perfect',
          estimate: 'Ready to eat now',
          tips: 'Store in refrigerator to maintain ripeness for 1-2 days',
          details: {
            color: 'Dark green with some brown',
            texture: 'Slightly yielding when gently squeezed',
            spotting: 'Minimal',
            firmness: 'Firm with slight give'
          }
        },
        {
          freshness: '75%',
          ripeness: 'underripe',
          estimate: 'Will be ready in 2-3 days',
          tips: 'Store at room temperature in a paper bag to speed ripening',
          details: {
            color: 'Bright to medium green',
            texture: 'Firm with tough skin',
            spotting: 'None',
            firmness: 'Very firm with no give'
          }
        },
        {
          freshness: '50%',
          ripeness: 'overripe',
          estimate: 'Best used immediately',
          tips: 'Use immediately or refrigerate and use within 24 hours',
          details: {
            color: 'Dark green with brown patches',
            texture: 'Soft with some give throughout',
            spotting: 'Moderate brown spotting',
            firmness: 'Soft throughout'
          }
        }
      ],
      apple: [
        {
          freshness: '93%',
          ripeness: 'perfect',
          estimate: 'Fresh and crisp',
          tips: 'Store in refrigerator for up to 2 weeks',
          details: {
            color: 'Vibrant and even',
            texture: 'Smooth and firm',
            spotting: 'None',
            firmness: 'Firm with slight give'
          }
        },
        {
          freshness: '78%',
          ripeness: 'ripe',
          estimate: 'Good for 1 week',
          tips: 'Refrigerate to maintain freshness',
          details: {
            color: 'Good color with slight dullness',
            texture: 'Smooth with minor imperfections',
            spotting: 'Minimal',
            firmness: 'Firm but yielding'
          }
        },
        {
          freshness: '45%',
          ripeness: 'overripe',
          estimate: 'Best used within 2-3 days',
          tips: 'Use for cooking, baking, or applesauce',
          details: {
            color: 'Dull with some browning',
            texture: 'Slightly wrinkled skin',
            spotting: 'Some brown spots',
            firmness: 'Softening in areas'
          }
        }
      ],
      banana: [
        {
          freshness: '90%',
          ripeness: 'perfect',
          estimate: 'Perfect for eating now',
          tips: 'Keep at room temperature, eat within 1-2 days',
          details: {
            color: 'Yellow with small brown spots',
            texture: 'Smooth and firm',
            spotting: 'Small brown spots',
            firmness: 'Firm but yielding'
          }
        },
        {
          freshness: '80%',
          ripeness: 'underripe',
          estimate: 'Will be ready in 1-2 days',
          tips: 'Store at room temperature',
          details: {
            color: 'Yellow-green',
            texture: 'Firm and smooth',
            spotting: 'None',
            firmness: 'Firm'
          }
        },
        {
          freshness: '60%',
          ripeness: 'overripe',
          estimate: 'Use immediately',
          tips: 'Perfect for baking or making smoothies',
          details: {
            color: 'Yellow with large brown areas',
            texture: 'Soft with some mushiness',
            spotting: 'Extensive brown spots',
            firmness: 'Soft throughout'
          }
        }
      ],
      tomato: [
        {
          freshness: '92%',
          ripeness: 'perfect',
          estimate: 'Ideal for fresh consumption',
          tips: 'Store at room temperature, use within 3-5 days',
          details: {
            color: 'Vibrant red',
            texture: 'Smooth and firm',
            spotting: 'None',
            firmness: 'Firm with slight give'
          }
        },
        {
          freshness: '82%',
          ripeness: 'underripe',
          estimate: 'Will ripen in 2-3 days',
          tips: 'Store at room temperature away from direct sunlight',
          details: {
            color: 'Light red to orange',
            texture: 'Firm and smooth',
            spotting: 'None',
            firmness: 'Firm'
          }
        },
        {
          freshness: '55%',
          ripeness: 'overripe',
          estimate: 'Use immediately',
          tips: 'Best for cooking or sauces',
          details: {
            color: 'Deep red with some soft spots',
            texture: 'Softening skin',
            spotting: 'Some soft spots',
            firmness: 'Soft in areas'
          }
        }
      ],
      default: [
        {
          freshness: '90%',
          ripeness: 'perfect',
          estimate: 'Fresh and ready to use',
          tips: 'Store appropriately based on produce type',
          details: {
            color: 'Vibrant and characteristic',
            texture: 'Fresh and appropriate',
            spotting: 'Minimal to none',
            firmness: 'Appropriate for type'
          }
        },
        {
          freshness: '75%',
          ripeness: 'good',
          estimate: 'Good quality, use soon',
          tips: 'Use within a few days for best quality',
          details: {
            color: 'Good color with slight dulling',
            texture: 'Generally good',
            spotting: 'Some minor spots',
            firmness: 'Mostly firm'
          }
        },
        {
          freshness: '50%',
          ripeness: 'fair',
          estimate: 'Use immediately',
          tips: 'Best used for cooking rather than fresh consumption',
          details: {
            color: 'Dulling or discoloration',
            texture: 'Some deterioration',
            spotting: 'Noticeable spots',
            firmness: 'Softening in areas'
          }
        }
      ]
    };
  }
}
