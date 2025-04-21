
import * as tf from '@tensorflow/tfjs';
import * as mobilenet from '@tensorflow-models/mobilenet';
import { removeBackground, loadImage } from '../utils/imageProcessing';

// Define interfaces
interface AvocadoAnalysisResult {
  isAvocado: boolean;
  ripeness: 'perfect' | 'underripe' | 'overripe' | 'rotten';
  confidence: number;
  freshness: number; // 0-100 percentage
  details: {
    color: string;
    texture: string;
    spotting: string;
    firmness: string;
  };
  isRotten: boolean;
  disease?: string;
  severity?: 'mild' | 'moderate' | 'severe';
  rawPredictions?: ClassificationPrediction[]; // Added rawPredictions as optional property
}

// Define our own interface for classification predictions
interface ClassificationPrediction {
  className: string;
  probability: number;
}

// Color ranges for different ripeness states - based on research of actual avocado colors
const COLOR_RANGES = {
  underripe: {
    hueMin: 80, // Green
    hueMax: 140,
    satMin: 20,
    satMax: 100
  },
  perfect: {
    hueMin: 50, // Dark green to almost black
    hueMax: 100,
    satMin: 10,
    satMax: 60
  },
  overripe: {
    hueMin: 20, // Brown tones
    hueMax: 60,
    satMin: 10,
    satMax: 70
  },
  rotten: {
    hueMin: 0, // Very dark or with pink/white spots
    hueMax: 30,
    satMin: 0,
    satMax: 40
  }
};

// Keywords that might indicate avocado in the image classification results
const AVOCADO_KEYWORDS = [
  'avocado', 'fruit', 'alligator pear', 'green', 'food', 'vegetable',
  'produce', 'pear', 'aguacate', 'superfood', 'healthy', 'hass',
  'green fruit', 'guacamole', 'tropical fruit', 'california', 'florida',
  'green vegetable', 'persea americana'
];

// Primary avocado keywords with higher weights
const PRIMARY_AVOCADO_KEYWORDS = [
  'avocado', 'hass', 'alligator pear', 'aguacate', 'persea americana'
];

// Related classes that might be predicted
const RELATED_CLASSES = [
  'fig', 'pear', 'zucchini', 'gourd', 'cucumber', 'bell pepper', 'eggplant'
];

// Color signature for avocados (typical green to black range)
const AVOCADO_COLOR_SIGNATURE = {
  greenHue: { min: 60, max: 180 },
  greenSat: { min: 15, max: 100 },
  brownHue: { min: 15, max: 60 },
  yellowHue: { min: 40, max: 80 },
  darkThreshold: 30 // lightness value below which we consider "dark"
};

// Disease pattern keywords to look for in classification results
const DISEASE_PATTERNS = [
  { keywords: ['spot', 'blemish', 'mark', 'pink'], disease: 'anthracnose', severity: 'severe' as const },
  { keywords: ['rot', 'decay', 'brown', 'black'], disease: 'stem end rot', severity: 'severe' as const },
  { keywords: ['mold', 'fungus', 'fuzzy'], disease: 'mold growth', severity: 'severe' as const },
  { keywords: ['bruise', 'damaged', 'dent'], disease: 'physical damage', severity: 'moderate' as const }
];

export class AvocadoAnalysisService {
  private static model: mobilenet.MobileNet | null = null;
  private static isModelLoading: boolean = false;
  private static modelLoadPromise: Promise<mobilenet.MobileNet> | null = null;
  private static useBackgroundRemoval: boolean = true;
  private static confidenceThreshold: number = 0.15;
  private static debugMode: boolean = true; // Enable debug logging by default

  /**
   * Load the MobileNet model once and cache it
   */
  static async getModel(): Promise<mobilenet.MobileNet> {
    if (this.model) {
      return this.model;
    }

    if (this.modelLoadPromise) {
      return this.modelLoadPromise;
    }

    console.log('Loading MobileNet model for avocado analysis...');
    this.isModelLoading = true;
    
    this.modelLoadPromise = tf.ready()
      .then(() => mobilenet.load({ version: 2, alpha: 1.0 }))
      .then((loadedModel) => {
        console.log('MobileNet model loaded successfully');
        this.model = loadedModel;
        this.isModelLoading = false;
        return loadedModel;
      })
      .catch((error) => {
        console.error('Error loading MobileNet model:', error);
        this.isModelLoading = false;
        throw error;
      });

    return this.modelLoadPromise;
  }

  /**
   * Toggle background removal feature
   */
  static toggleBackgroundRemoval(enable: boolean): void {
    this.useBackgroundRemoval = enable;
    console.log(`Background removal ${enable ? 'enabled' : 'disabled'}`);
  }

  /**
   * Set confidence threshold for avocado detection
   */
  static setConfidenceThreshold(threshold: number): void {
    this.confidenceThreshold = Math.max(0.05, Math.min(0.9, threshold));
    console.log(`Avocado detection threshold set to ${this.confidenceThreshold}`);
  }

  /**
   * Toggle debug mode
   */
  static toggleDebugMode(enable: boolean): void {
    this.debugMode = enable;
    console.log(`Debug mode ${enable ? 'enabled' : 'disabled'}`);
  }

  /**
   * Analyze an avocado image and return detailed results
   */
  static async analyzeAvocado(imageData: string): Promise<AvocadoAnalysisResult> {
    try {
      if (this.debugMode) console.log('Starting avocado analysis with enhanced preprocessing');
      
      // Create an image element from the data URL
      const img = await loadImage(imageData);
      
      // Try multiple detection strategies in parallel for more robust detection
      const [colorResults, initialResults] = await Promise.all([
        this.analyzeColors(img),
        this.analyzeWithModel(img, imageData)
      ]);
      
      // If background removal is enabled, process the image
      let processedImageData = imageData;
      let processedImg = img;
      let processedResults = initialResults;
      let usedBackgroundRemoval = false;
      
      if (this.useBackgroundRemoval && !initialResults.isAvocado) {
        try {
          if (this.debugMode) console.log('Attempting to remove image background before analysis');
          processedImageData = await removeBackground(img);
          processedImg = await loadImage(processedImageData);
          usedBackgroundRemoval = true;
          processedResults = await this.analyzeWithModel(processedImg, processedImageData);
          if (this.debugMode) console.log('Background removed successfully, detection result:', processedResults.isAvocado);
        } catch (error) {
          console.error('Background removal failed, using original results:', error);
        }
      }
      
      // Check if any detection method identified an avocado
      let results = initialResults;
      
      if (processedResults.isAvocado && usedBackgroundRemoval) {
        results = processedResults;
        if (this.debugMode) console.log('Using background-removed image results');
      }
      
      // If not detected as avocado, apply direct color-based detection as fallback
      if (!results.isAvocado) {
        if (this.debugMode) console.log('Applying color-based avocado detection as fallback');
        const isColorMatch = this.isAvocadoByColor(colorResults);
        
        if (isColorMatch.isAvocado) {
          if (this.debugMode) console.log('Avocado detected by color analysis with confidence:', isColorMatch.confidence);
          // Override classification results with color-based detection
          results = {
            ...this.determineRipenessByColor(colorResults),
            rawPredictions: []
          };
          results.confidence = isColorMatch.confidence;
        } else {
          // Try a slightly lower threshold if nothing else worked
          const lastChanceResults = this.reviewPredictionsWithLowerThreshold(initialResults.rawPredictions);
          if (lastChanceResults.isAvocado) {
            if (this.debugMode) console.log('Avocado detected with lower threshold as last resort');
            results = {
              ...results,
              isAvocado: true,
              confidence: lastChanceResults.confidence
            };
          }
        }
      }
      
      if (this.debugMode) {
        console.log('Final analysis result:', {
          isAvocado: results.isAvocado,
          confidence: results.confidence,
          ripeness: results.ripeness,
          freshness: results.freshness
        });
      }
      
      return results;
    } catch (error) {
      console.error('Error analyzing avocado image:', error);
      // Fallback to default result in case of error
      return {
        ...this.createDefaultResult(true)
      };
    }
  }

  /**
   * Analyze an image with the model
   */
  private static async analyzeWithModel(img: HTMLImageElement, imageData: string): Promise<AvocadoAnalysisResult & { rawPredictions: ClassificationPrediction[] }> {
    try {
      // Load the model
      const model = await this.getModel();
      
      // Run image analysis
      const predictions = await model.classify(img);
      
      if (this.debugMode) {
        console.log('MobileNet predictions:', predictions);
      }
      
      // Use color analysis to help with avocado detection
      const colorAnalysis = await this.analyzeColors(img);
      const colorCheck = this.checkAvocadoColorSignature(colorAnalysis);
      
      // Check if related classes are in top predictions
      const relatedClassConfidence = this.checkRelatedClasses(predictions as ClassificationPrediction[]);
      
      // Check if the image contains an avocado with enhanced logic
      const avocadoCheckResult = this.isImageAvocado(
        predictions as ClassificationPrediction[],
        colorCheck,
        relatedClassConfidence
      );
      
      // If not an avocado, return early with default values
      if (!avocadoCheckResult.isAvocado) {
        return {
          ...this.createDefaultResult(false),
          rawPredictions: predictions as ClassificationPrediction[]
        };
      }
      
      // Analyze texture and spots
      const spotAnalysis = await this.analyzeSpots(img);
      
      // Determine ripeness based on color and spots
      const { ripeness, freshness, details } = this.determineRipeness(colorAnalysis, spotAnalysis);
      
      // Check for disease indicators in the classification results
      const diseaseCheck = this.checkForDisease(predictions as ClassificationPrediction[]);
      
      // Combine all results
      return {
        isAvocado: true,
        ripeness,
        freshness,
        confidence: avocadoCheckResult.confidence,
        details,
        isRotten: ripeness === 'rotten' || diseaseCheck.hasDisease,
        disease: diseaseCheck.hasDisease ? diseaseCheck.disease : undefined,
        severity: diseaseCheck.hasDisease ? diseaseCheck.severity : undefined,
        rawPredictions: predictions as ClassificationPrediction[]
      };
    } catch (error) {
      console.error('Error in model analysis:', error);
      return {
        ...this.createDefaultResult(false),
        rawPredictions: []
      };
    }
  }

  /**
   * Last resort check with lower threshold
   */
  private static reviewPredictionsWithLowerThreshold(predictions: ClassificationPrediction[]): { isAvocado: boolean, confidence: number } {
    // Look for any hint of avocado with lower threshold
    let totalScore = 0;
    const lowerThreshold = 0.05;
    
    if (!predictions || predictions.length === 0) {
      return { isAvocado: false, confidence: 0 };
    }
    
    // Check every prediction against all keywords
    predictions.forEach(prediction => {
      const lowerClassName = prediction.className.toLowerCase();
      
      // Check primary keywords
      PRIMARY_AVOCADO_KEYWORDS.forEach(keyword => {
        if (lowerClassName.includes(keyword)) {
          totalScore += prediction.probability * 2.0;
        }
      });
      
      // Check all keywords
      AVOCADO_KEYWORDS.forEach(keyword => {
        if (lowerClassName.includes(keyword) && 
            !PRIMARY_AVOCADO_KEYWORDS.includes(keyword)) {
          totalScore += prediction.probability * 0.5;
        }
      });
      
      // Check related classes
      RELATED_CLASSES.forEach(relatedClass => {
        if (lowerClassName.includes(relatedClass)) {
          totalScore += prediction.probability * 0.2;
        }
      });
    });
    
    const isAvocado = totalScore > lowerThreshold;
    const confidence = Math.min(0.5, totalScore);
    
    return { isAvocado, confidence };
  }

  /**
   * Determine if an image is an avocado based purely on color analysis
   */
  private static isAvocadoByColor(colorAnalysis: {
    dominant: { hue: number, saturation: number, lightness: number },
    distribution: { green: number, brown: number, dark: number, yellow: number }
  }): {isAvocado: boolean, confidence: number} {
    const { distribution, dominant } = colorAnalysis;
    
    // Detection based on color distribution
    const hasGreen = distribution.green > 20;
    const hasYellowGreen = distribution.yellow > 20 && distribution.green > 15;
    const hasBrownGreen = distribution.brown > 20 && distribution.green > 15;
    const hasDarkGreen = distribution.dark > 20 && distribution.green > 15;
    
    // Check dominant hue against avocado typical ranges
    const inGreenRange = 
      dominant.hue >= AVOCADO_COLOR_SIGNATURE.greenHue.min && 
      dominant.hue <= AVOCADO_COLOR_SIGNATURE.greenHue.max;
      
    const inYellowRange = 
      dominant.hue >= AVOCADO_COLOR_SIGNATURE.yellowHue.min && 
      dominant.hue <= AVOCADO_COLOR_SIGNATURE.yellowHue.max;
      
    const inBrownRange = 
      dominant.hue >= AVOCADO_COLOR_SIGNATURE.brownHue.min && 
      dominant.hue <= AVOCADO_COLOR_SIGNATURE.brownHue.max;
    
    // Color distribution checks
    const isGreenDominant = distribution.green > 30;
    const isYellowGreenMix = distribution.yellow + distribution.green > 50;
    const isBrownGreenMix = distribution.brown + distribution.green > 50;
    const isDarkGreenMix = distribution.dark + distribution.green > 50;
    
    // Calculate confidence based on multiple factors
    let confidence = 0;
    
    // Add confidence for strong color indicators
    if (isGreenDominant) confidence += 0.3;
    if (isYellowGreenMix) confidence += 0.2;
    if (isBrownGreenMix) confidence += 0.25;
    if (isDarkGreenMix) confidence += 0.25;
    
    // Add confidence for hue range matching
    if (inGreenRange) confidence += 0.2;
    if (inYellowRange) confidence += 0.15;
    if (inBrownRange) confidence += 0.15;
    
    // Add confidence for specific avocado color combinations
    if (hasGreen && (hasBrownGreen || hasDarkGreen || hasYellowGreen)) {
      confidence += 0.2;
    }
    
    // Determine if it's an avocado based on combined color evidence
    const isAvocado = 
      (hasGreen && (hasBrownGreen || hasDarkGreen || hasYellowGreen)) ||
      isGreenDominant || 
      isYellowGreenMix || 
      isBrownGreenMix ||
      isDarkGreenMix;
    
    // Cap confidence
    confidence = Math.min(confidence, 0.8);
    
    if (this.debugMode) {
      console.log('Color-based avocado detection:', {
        isAvocado,
        confidence,
        distribution,
        dominant,
        checks: {
          hasGreen,
          hasYellowGreen,
          hasBrownGreen,
          hasDarkGreen,
          inGreenRange,
          inYellowRange,
          inBrownRange,
          isGreenDominant,
          isYellowGreenMix,
          isBrownGreenMix,
          isDarkGreenMix
        }
      });
    }
    
    return {
      isAvocado,
      confidence: isAvocado ? confidence : 0
    };
  }

  /**
   * Create ripeness result based purely on color analysis
   */
  private static determineRipenessByColor(colorAnalysis: {
    dominant: { hue: number, saturation: number, lightness: number },
    distribution: { green: number, brown: number, dark: number, yellow: number }
  }): AvocadoAnalysisResult {
    const { distribution, dominant } = colorAnalysis;
    
    let ripeness: 'perfect' | 'underripe' | 'overripe' | 'rotten' = 'perfect';
    let freshness = 80; // Start with realistic baseline
    
    // More accurate ripeness determination based on color distribution
    if (distribution.green > 50 && distribution.brown < 20) {
      ripeness = 'underripe';
      freshness = 85; // Realistic for underripe
    } else if (distribution.green > 30 && distribution.brown < 40) {
      ripeness = 'perfect';
      freshness = 90; // Realistic for perfect ripeness
    } else if ((distribution.brown > 40 && distribution.brown < 60) || distribution.dark > 25) {
      ripeness = 'overripe';
      freshness = 60; // Realistic for overripe
    } else if (distribution.brown > 60 || distribution.dark > 40) {
      ripeness = 'rotten';
      freshness = 30; // Realistic for rotten
    }

    // Factor in yellow color for underripe avocados
    if (distribution.yellow > 25 && distribution.green > 15) {
      ripeness = 'underripe';
      freshness = Math.min(freshness, 85);
    }
    
    // Create mock spot analysis data since we don't have actual spot analysis here
    const spotAnalysisMock = {
      spotPercentage: 0,
      largeSpotCount: 0
    };
    
    // Factor in spots more accurately
    if (spotAnalysisMock.spotPercentage > 12 || spotAnalysisMock.largeSpotCount > 8) { 
      // Many spots or large spots indicate overripeness or rotting
      if (ripeness === 'overripe' || distribution.dark > 35) {
        ripeness = 'rotten';
        freshness = Math.max(20, freshness - 40); // Significant impact
      } else {
        ripeness = 'overripe';
        freshness = Math.max(50, freshness - 20);
      }
    } else if (spotAnalysisMock.spotPercentage > 4) {
      // Some spots may indicate overripeness
      if (ripeness === 'perfect') {
        ripeness = 'overripe';
        freshness = Math.max(60, freshness - 15);
      }
    }
    
    // Check for disease patterns
    if (distribution.brown > 35 && spotAnalysisMock.spotPercentage > 8) {
      ripeness = 'rotten';
      freshness = Math.max(25, freshness - 35);
    }
    
    // Generate detailed descriptions based on analysis
    const details = this.generateDetails(ripeness, distribution, spotAnalysisMock.spotPercentage);
    
    return {
      isAvocado: true,
      ripeness,
      confidence: 0.7,
      freshness,
      details,
      isRotten: ripeness === 'rotten'
    };
  }

  /**
   * Check if related classes are present in predictions
   */
  private static checkRelatedClasses(predictions: ClassificationPrediction[]): number {
    let maxConfidence = 0;
    
    if (!predictions || predictions.length === 0) {
      return 0;
    }
    
    predictions.forEach(prediction => {
      const predictionClass = prediction.className.toLowerCase();
      
      RELATED_CLASSES.forEach(relatedClass => {
        if (predictionClass.includes(relatedClass)) {
          const confidenceMultiplier = 
            relatedClass === 'pear' || relatedClass === 'fig' || 
            relatedClass === 'zucchini' || relatedClass === 'cucumber' ? 0.7 : 0.4;
          
          const adjustedConfidence = prediction.probability * confidenceMultiplier;
          maxConfidence = Math.max(maxConfidence, adjustedConfidence);
        }
      });
    });
    
    return maxConfidence;
  }

  /**
   * Check if the avocado's color signature matches expected patterns
   */
  private static checkAvocadoColorSignature(colorAnalysis: {
    dominant: { hue: number, saturation: number, lightness: number },
    distribution: { green: number, brown: number, dark: number, yellow: number }
  }): { matches: boolean, confidence: number } {
    const { distribution, dominant } = colorAnalysis;
    
    // Check if color distribution matches avocado patterns
    const hasGreen = distribution.green > 15; // Lower threshold for more sensitivity
    const hasBrown = distribution.brown > 10;
    const hasDark = distribution.dark > 10;
    const hasYellow = distribution.yellow > 10; // Lower threshold
    
    // Calculate a confidence score
    let confidence = 0;
    
    // Green is a strong indicator, with tiered confidence
    if (distribution.green > 50) confidence += 0.4;
    else if (distribution.green > 30) confidence += 0.3;
    else if (distribution.green > 15) confidence += 0.2;
    
    // Yellow-green can indicate young avocados
    if (hasYellow && hasGreen) confidence += 0.3;
    
    // Brown or dark can indicate ripe avocados
    if ((hasBrown || hasDark) && hasGreen) confidence += 0.3;
    else if (hasBrown || hasDark) confidence += 0.15;
    
    // Check the hue ranges typical for avocados
    const inGreenRange = 
      dominant.hue >= AVOCADO_COLOR_SIGNATURE.greenHue.min && 
      dominant.hue <= AVOCADO_COLOR_SIGNATURE.greenHue.max;
      
    const inBrownRange = 
      dominant.hue >= AVOCADO_COLOR_SIGNATURE.brownHue.min && 
      dominant.hue <= AVOCADO_COLOR_SIGNATURE.brownHue.max;
      
    const inYellowRange =
      dominant.hue >= AVOCADO_COLOR_SIGNATURE.yellowHue.min &&
      dominant.hue <= AVOCADO_COLOR_SIGNATURE.yellowHue.max;
      
    if (inGreenRange) confidence += 0.25;
    if (inBrownRange) confidence += 0.15;
    if (inYellowRange) confidence += 0.15;
    
    // Boost confidence if multiple conditions are true
    if ((hasGreen && hasBrown) || (hasGreen && hasDark) || (hasGreen && hasYellow)) {
      confidence += 0.15;
    }
    
    // More lenient matching criteria
    const matches = confidence > 0.2 || 
                    (hasGreen && (hasBrown || hasDark || hasYellow)) ||
                    (inGreenRange && (inBrownRange || inYellowRange));
    
    // Cap confidence
    confidence = Math.min(confidence, 0.9);
    
    return { matches, confidence };
  }

  /**
   * Check if the image classification results indicate an avocado - enhanced version
   */
  private static isImageAvocado(
    predictions: ClassificationPrediction[],
    colorCheck: { matches: boolean, confidence: number },
    relatedClassConfidence: number
  ): {isAvocado: boolean, confidence: number} {
    if (!predictions || predictions.length === 0) {
      return { isAvocado: false, confidence: 0 };
    }
    
    // Check for exact avocado class with enhanced weighting
    const exactMatch = predictions.find(p => 
      PRIMARY_AVOCADO_KEYWORDS.some(keyword => 
        p.className.toLowerCase().includes(keyword)
      )
    );
    
    if (exactMatch && exactMatch.probability > 0.1) {
      return {
        isAvocado: true, 
        confidence: Math.min(0.95, exactMatch.probability * 1.5)
      };
    }
    
    // Check for keywords in the top predictions with weighted scoring
    let totalScore = 0;
    const topPredictions = predictions.slice(0, 8); // Consider more predictions
    
    topPredictions.forEach(prediction => {
      const lowerClassName = prediction.className.toLowerCase();
      
      // Primary keywords have higher weight
      PRIMARY_AVOCADO_KEYWORDS.forEach(keyword => {
        if (lowerClassName.includes(keyword)) {
          totalScore += prediction.probability * 3.0; // Increased weight
        }
      });
      
      // Secondary keywords have lower weights but still significant
      AVOCADO_KEYWORDS.forEach(keyword => {
        if (lowerClassName.includes(keyword) && 
            !PRIMARY_AVOCADO_KEYWORDS.includes(keyword)) {
          const keywordWeight = 
            keyword === 'fruit' || keyword === 'green' ? 0.7 : 
            keyword === 'food' || keyword === 'pear' ? 0.6 : 0.5;
          totalScore += prediction.probability * keywordWeight;
        }
      });
    });
    
    // Factor in color signature analysis - increased importance
    if (colorCheck.matches) {
      totalScore += colorCheck.confidence * 1.0; // Increased weight for color
    }
    
    // Factor in related class confidence 
    if (relatedClassConfidence > 0) {
      totalScore += relatedClassConfidence * 0.5;
    }
    
    if (this.debugMode) {
      console.log('Avocado detection score:', totalScore, 'threshold:', this.confidenceThreshold);
    }
    
    // Using an adaptive threshold based on color confidence
    let adaptiveThreshold = this.confidenceThreshold;
    
    if (colorCheck.matches) {
      // Lower threshold if color strongly matches avocado
      adaptiveThreshold = colorCheck.confidence > 0.6 ? 
        this.confidenceThreshold * 0.6 : 
        this.confidenceThreshold * 0.7;
    }
    
    // Explicit lower threshold when color analysis strongly suggests avocado
    if (colorCheck.confidence > 0.7) {
      adaptiveThreshold = 0.03; // Very low threshold with strong color evidence
    }
    
    // Always check raw predictions for 'avocado' as a fallback
    const hasExactAvocadoMatch = predictions.some(p => 
      p.className.toLowerCase().includes('avocado')
    );
    
    // If we have an exact match on 'avocado', detect with lower threshold
    if (hasExactAvocadoMatch) {
      adaptiveThreshold = Math.min(adaptiveThreshold, 0.03);
    }
    
    const isAvocado = totalScore > adaptiveThreshold || hasExactAvocadoMatch;
    
    // Adjust confidence level based on detection method
    let confidence = Math.min(0.98, Math.max(0.5, 0.4 + (totalScore * 2.0)));
    
    // Cap confidence lower if we're relying on the fallback method
    if (isAvocado && totalScore <= adaptiveThreshold && hasExactAvocadoMatch) {
      confidence = Math.min(confidence, 0.7);
    }
    
    return { isAvocado, confidence };
  }

  /**
   * Analyze color distribution in the image to determine ripeness
   */
  private static async analyzeColors(img: HTMLImageElement): Promise<{
    dominant: { hue: number, saturation: number, lightness: number },
    distribution: { green: number, brown: number, dark: number, yellow: number }
  }> {
    // Create a canvas to analyze the image
    const canvas = document.createElement('canvas');
    canvas.width = img.width;
    canvas.height = img.height;
    const ctx = canvas.getContext('2d');
    
    if (!ctx) {
      throw new Error('Could not get canvas context');
    }
    
    // Draw the image on the canvas
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    
    // Get the image data
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    
    // Analyze color distribution
    let totalPixels = 0;
    let greenPixels = 0;
    let brownPixels = 0;
    let darkPixels = 0;
    let yellowPixels = 0;
    
    let sumHue = 0;
    let sumSat = 0;
    let sumLight = 0;
    
    // Sample pixels for better accuracy
    const samplingRate = 10; // Sample every 10th pixel
    
    for (let i = 0; i < data.length; i += 4 * samplingRate) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      
      // Skip transparent pixels
      if (data[i + 3] < 128) continue;
      
      // Convert RGB to HSL
      const [h, s, l] = this.rgbToHsl(r, g, b);
      
      sumHue += h;
      sumSat += s;
      sumLight += l;
      
      // Count pixels by color category based on actual avocado research
      if (h >= 75 && h <= 160 && s >= 15) {
        // Green range
        greenPixels++;
      } else if ((h >= 15 && h <= 60) && s >= 5) {
        // Brown range
        brownPixels++;
      } else if (l <= 25) {
        // Dark range
        darkPixels++;
      } else if (h >= 40 && h <= 80 && s >= 20 && l >= 40) {
        // Yellow range
        yellowPixels++;
      }
      
      totalPixels++;
    }
    
    // Handle edge case with no valid pixels
    if (totalPixels === 0) {
      return {
        dominant: { hue: 0, saturation: 0, lightness: 0 },
        distribution: { green: 0, brown: 0, dark: 0, yellow: 0 }
      };
    }
    
    // Calculate dominant color
    const dominant = {
      hue: sumHue / totalPixels,
      saturation: sumSat / totalPixels,
      lightness: sumLight / totalPixels
    };
    
    // Calculate distribution percentages
    const distribution = {
      green: (greenPixels / totalPixels) * 100,
      brown: (brownPixels / totalPixels) * 100,
      dark: (darkPixels / totalPixels) * 100,
      yellow: (yellowPixels / totalPixels) * 100
    };
    
    return { dominant, distribution };
  }

  /**
   * Analyze spots and blemishes in the image
   */
  private static async analyzeSpots(img: HTMLImageElement): Promise<{
    spotCount: number,
    largeSpotCount: number,
    spotPercentage: number
  }> {
    // Simple implementation for now - in a real app, this would use more advanced
    // computer vision techniques like edge detection or blob analysis
    
    // For now, we'll use a simplified approximation based on color variance
    const canvas = document.createElement('canvas');
    canvas.width = img.width;
    canvas.height = img.height;
    const ctx = canvas.getContext('2d');
    
    if (!ctx) {
      throw new Error('Could not get canvas context');
    }
    
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    
    let spotCount = 0;
    let largeSpotCount = 0;
    let totalPixels = 0;
    let lastValue = 0;
    let inSpot = false;
    let currentSpotSize = 0;
    
    // Improved spot detection with better threshold
    const samplingRate = 20; // Sample every 20th pixel
    const spotThreshold = 30; // Threshold to detect spots
    
    for (let i = 0; i < data.length; i += 4 * samplingRate) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      
      // Skip transparent pixels
      if (data[i + 3] < 128) continue;
      
      // Calculate brightness
      const brightness = (r + g + b) / 3;
      
      // Detect significant brightness changes as potential spots
      if (Math.abs(brightness - lastValue) > spotThreshold) {
        if (!inSpot) {
          inSpot = true;
          currentSpotSize = 1;
        } else {
          currentSpotSize++;
        }
      } else if (inSpot) {
        // End of spot
        inSpot = false;
        spotCount++;
        if (currentSpotSize > 3) {
          largeSpotCount++;
        }
      }
      
      lastValue = brightness;
      totalPixels++;
    }
    
    // Calculate spot percentage
    const spotPercentage = (spotCount / (totalPixels / 100)) * 2; // Adjusted for sampling
    
    // Return the analysis
    return {
      spotCount,
      largeSpotCount,
      spotPercentage: Math.min(100, spotPercentage) // Cap at 100%
    };
  }

  /**
   * Convert RGB to HSL
   */
  private static rgbToHsl(r: number, g: number, b: number): [number, number, number] {
    r /= 255;
    g /= 255;
    b /= 255;
    
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;
    
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      
      h *= 60;
    }
    
    return [h, s * 100, l * 100];
  }

  /**
   * Check for disease indicators in the classification results
   */
  private static checkForDisease(predictions: ClassificationPrediction[]): {
    hasDisease: boolean,
    disease?: string,
    severity?: 'mild' | 'moderate' | 'severe'
  } {
    if (!predictions || predictions.length === 0) {
      return { hasDisease: false };
    }
    
    // Search for disease pattern keywords in the predictions
    for (const pattern of DISEASE_PATTERNS) {
      for (const prediction of predictions) {
        const lowerClassName = prediction.className.toLowerCase();
        
        for (const keyword of pattern.keywords) {
          if (lowerClassName.includes(keyword) && prediction.probability > 0.15) {
            return {
              hasDisease: true,
              disease: pattern.disease,
              severity: pattern.severity
            };
          }
        }
      }
    }
    
    return { hasDisease: false };
  }

  /**
   * Determine the ripeness of the avocado based on color and spots
   */
  private static determineRipeness(
    colorAnalysis: {
      dominant: { hue: number, saturation: number, lightness: number },
      distribution: { green: number, brown: number, dark: number, yellow: number }
    },
    spotAnalysis: {
      spotCount: number,
      largeSpotCount: number,
      spotPercentage: number
    }
  ): {
    ripeness: 'perfect' | 'underripe' | 'overripe' | 'rotten',
    freshness: number,
    details: {
      color: string,
      texture: string,
      spotting: string,
      firmness: string
    }
  } {
    // Extract color information
    const { distribution, dominant } = colorAnalysis;
    
    // Extract spot information - fixed reference to spotAnalysis
    const { spotPercentage, largeSpotCount } = spotAnalysis;
    
    // Determine ripeness based on color distribution
    let ripeness: 'perfect' | 'underripe' | 'overripe' | 'rotten' = 'perfect';
    let freshness = 80; // Start with a baseline
    
    // More accurate ripeness determination based on color distribution
    if (distribution.green > 50 && distribution.brown < 20) {
      ripeness = 'underripe';
      freshness = 85;
    } else if (distribution.green > 30 && distribution.brown < 40) {
      ripeness = 'perfect';
      freshness = 90;
    } else if ((distribution.brown > 40 && distribution.brown < 60) || distribution.dark > 25) {
      ripeness = 'overripe';
      freshness = 70;
    } else if (distribution.brown > 60 || distribution.dark > 40) {
      ripeness = 'rotten';
      freshness = 50;
    }
    
    // Factor in yellow color for underripe avocados
    if (distribution.yellow > 25 && distribution.green > 15) {
      ripeness = 'underripe';
      freshness = Math.min(freshness, 85);
    }
    
    // Factor in spots more accurately - fixed reference to spotAnalysis.spotPercentage
    if (spotPercentage > 12 || largeSpotCount > 8) { 
      // Many spots or large spots indicate overripeness or rotting
      if (ripeness === 'overripe' || distribution.dark > 35) {
        ripeness = 'rotten';
        freshness = Math.max(20, freshness - 40); // Significant impact
      } else {
        ripeness = 'overripe';
        freshness = Math.max(50, freshness - 20);
      }
    } else if (spotPercentage > 4) {
      // Some spots may indicate overripeness
      if (ripeness === 'perfect') {
        ripeness = 'overripe';
        freshness = Math.max(60, freshness - 15);
      }
    }
    
    // Generate detailed descriptions
    const details = this.generateDetails(ripeness, distribution, spotPercentage);
    
    return {
      ripeness,
      freshness,
      details
    };
  }

  /**
   * Generate detailed descriptions based on the ripeness state
   */
  private static generateDetails(
    ripeness: 'perfect' | 'underripe' | 'overripe' | 'rotten',
    colorDistribution: { green: number, brown: number, dark: number, yellow: number },
    spotPercentage: number
  ): {
    color: string,
    texture: string,
    spotting: string,
    firmness: string
  } {
    let color, texture, spotting, firmness;
    
    // Color description
    if (ripeness === 'underripe') {
      color = colorDistribution.yellow > 25 
        ? "Yellowy-green skin color" 
        : "Bright green skin color";
    } else if (ripeness === 'perfect') {
      color = colorDistribution.dark > 15 
        ? "Dark green to blackish skin" 
        : "Deep green skin with slight darkening";
    } else if (ripeness === 'overripe') {
      color = colorDistribution.brown > 30 
        ? "Predominantly brown skin" 
        : "Dark skin with brown patches";
    } else {
      color = colorDistribution.dark > 40 
        ? "Very dark, almost black skin" 
        : "Excessively brown or mottled skin";
    }
    
    // Texture description
    if (ripeness === 'underripe') {
      texture = "Firm, smooth texture";
    } else if (ripeness === 'perfect') {
      texture = "Slightly yielding, even texture";
    } else if (ripeness === 'overripe') {
      texture = "Soft texture with some uneven spots";
    } else {
      texture = "Very soft with uneven, potentially mushy texture";
    }
    
    // Spot description
    if (spotPercentage < 2) {
      spotting = "No visible spots or blemishes";
    } else if (spotPercentage < 5) {
      spotting = "Minimal spotting";
    } else if (spotPercentage < 10) {
      spotting = "Moderate spotting across the surface";
    } else {
      spotting = "Significant spotting and potential surface damage";
    }
    
    // Firmness description based on ripeness
    if (ripeness === 'underripe') {
      firmness = "Very firm to the touch";
    } else if (ripeness === 'perfect') {
      firmness = "Gently yields to pressure";
    } else if (ripeness === 'overripe') {
      firmness = "Easily yields to light pressure";
    } else {
      firmness = "Excessively soft or mushy";
    }
    
    return {
      color,
      texture,
      spotting,
      firmness
    };
  }

  /**
   * Create a default result object
   */
  private static createDefaultResult(isAvocado: boolean): AvocadoAnalysisResult {
    return {
      isAvocado,
      ripeness: 'perfect',
      confidence: isAvocado ? 0.7 : 0,
      freshness: isAvocado ? 80 : 0,
      details: {
        color: "Green skin with some darkening",
        texture: "Even texture throughout",
        spotting: "Minimal spotting",
        firmness: "Gently yields to pressure"
      },
      isRotten: false
    };
  }
}
