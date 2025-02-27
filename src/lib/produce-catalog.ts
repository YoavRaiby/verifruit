
import { ProduceInfo } from "@/components/ui/ProduceGuideTemplate";

// Avocado data (existing)
export const avocadoData: ProduceInfo = {
  name: "Avocado",
  category: "fruit",
  image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=1200&q=80",
  heroDescription: "Learn how to select, store, and enjoy avocados at their peak ripeness. Our comprehensive guide helps you get the most from this nutritious superfood.",
  nutritionFacts: [
    { name: "Good Fats", value: "15g", description: "Monounsaturated fats" },
    { name: "Fiber", value: "7g", description: "13% of daily needs" },
    { name: "Potassium", value: "485mg", description: "More than bananas" },
    { name: "Vitamin K", value: "26%", description: "Of daily needs" },
  ],
  selectionTips: [
    "Gently press the avocado with your palm, not your fingers",
    "Check under the stem cap - green means it's ripe",
    "Avoid avocados with dark sunken spots or cracks",
    "Use VeriFruit's scanner for the most accurate assessment"
  ],
  storageTips: [
    "Store unripe avocados at room temperature",
    "To speed up ripening, place in a paper bag with a banana or apple",
    "Ripe avocados can be refrigerated for 2-3 days",
    "Keep cut avocado with the pit and lemon juice to prevent browning"
  ],
  ripeness: [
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
  ]
};

// Apple data
export const appleData: ProduceInfo = {
  name: "Apple",
  category: "fruit",
  image: "https://images.unsplash.com/photo-1570913149827-d2ac84ab3f9a?auto=format&fit=crop&w=1200&q=80",
  heroDescription: "Discover how to select the crispest, juiciest apples and keep them fresh for longer. Our guide covers everything from selection to storage for this popular fruit.",
  nutritionFacts: [
    { name: "Fiber", value: "4g", description: "14% of daily needs" },
    { name: "Vitamin C", value: "14%", description: "Of daily needs" },
    { name: "Antioxidants", value: "High", description: "Supports immunity" },
    { name: "Calories", value: "95", description: "Per medium apple" },
  ],
  selectionTips: [
    "Choose firm apples with no soft spots",
    "Look for bright, vibrant color characteristic of the variety",
    "Fragrant aroma indicates ripeness and freshness",
    "Avoid apples with wrinkled skin or bruises"
  ],
  storageTips: [
    "Store apples in the refrigerator for maximum freshness",
    "Keep apples separate from other produce as they release ethylene gas",
    "Refrigerated apples can last up to 4-6 weeks",
    "For best flavor, bring refrigerated apples to room temperature before eating"
  ],
  ripeness: [
    {
      id: "unripe",
      name: "Underripe",
      color: "#C1FF72",
      description: "Pale color, very firm texture, and tart flavor. Not yet developed full sweetness.",
      usageIdeas: ["Cooking in pies", "Making applesauce", "Waiting a few days"],
      storageTime: "Store at room temperature to ripen",
      bgcolor: "bg-green-50"
    },
    {
      id: "perfect",
      name: "Perfectly Ripe",
      color: "#E30B17",
      description: "Vibrant color, crisp texture with good balance of sweetness and acidity.",
      usageIdeas: ["Eating fresh", "Salads", "Cheese pairings", "Baking"],
      storageTime: "1-2 weeks in refrigerator",
      bgcolor: "bg-red-50"
    },
    {
      id: "overripe",
      name: "Overripe",
      color: "#990000",
      description: "Softer texture, very sweet, may have slight mealiness. Skin may appear dull.",
      usageIdeas: ["Applesauce", "Baking", "Smoothies"],
      storageTime: "Use within 2-3 days",
      bgcolor: "bg-red-100"
    }
  ]
};

// Banana data
export const bananaData: ProduceInfo = {
  name: "Banana",
  category: "fruit",
  image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=1200&q=80",
  heroDescription: "Master the art of choosing and ripening bananas for perfect sweetness and texture. From green to spotted, learn when bananas are at their best for different uses.",
  nutritionFacts: [
    { name: "Potassium", value: "422mg", description: "9% of daily needs" },
    { name: "Vitamin B6", value: "20%", description: "Of daily needs" },
    { name: "Fiber", value: "3g", description: "10% of daily needs" },
    { name: "Carbs", value: "27g", description: "Natural energy source" },
  ],
  selectionTips: [
    "Choose based on when you'll eat them - yellow for immediate use, green if for later",
    "Avoid bananas with large brown areas or splits in the peel",
    "For smoothies and baking, select bananas with brown spots for sweetness",
    "Look for firm stems with no signs of mold"
  ],
  storageTips: [
    "Store unripe bananas at room temperature",
    "Separate bananas from the bunch to slow ripening",
    "Refrigerate ripe bananas to extend life by 1-2 days (peel may darken)",
    "Freeze peeled ripe bananas for smoothies and baking"
  ],
  ripeness: [
    {
      id: "green",
      name: "Green",
      color: "#5EAD31",
      description: "Firm texture, starchy flavor with little sweetness. Contains resistant starch.",
      usageIdeas: ["Cooking plantain-style", "Wait 3-5 days for ripening", "Lower glycemic index consumption"],
      storageTime: "4-7 days until yellow",
      bgcolor: "bg-green-100"
    },
    {
      id: "yellow",
      name: "Yellow",
      color: "#FFE135",
      description: "Perfect eating texture - firm but yielding. Balanced sweetness and banana flavor.",
      usageIdeas: ["Eating fresh", "Sliced on cereal", "Fruit salads", "Sandwiches"],
      storageTime: "2-3 days at this stage",
      bgcolor: "bg-yellow-50"
    },
    {
      id: "spotted",
      name: "Yellow with Spots",
      color: "#DCAB15",
      description: "Softer texture, sweeter flavor, more developed aroma. Some brown spots on peel.",
      usageIdeas: ["Banana bread", "Smoothies", "Baking", "Eating (if preferred sweeter)"],
      storageTime: "1-2 days before becoming very ripe",
      bgcolor: "bg-yellow-100"
    },
    {
      id: "brown",
      name: "Brown",
      color: "#8B4513",
      description: "Very soft texture, extremely sweet. Peel mostly brown or black.",
      usageIdeas: ["Baking", "Banana bread", "Smoothies", "Freeze for later use"],
      storageTime: "Use immediately or freeze",
      bgcolor: "bg-amber-100"
    }
  ]
};

// Strawberry data
export const strawberryData: ProduceInfo = {
  name: "Strawberry",
  category: "fruit",
  image: "https://images.unsplash.com/photo-1518635017498-87f514b751ba?auto=format&fit=crop&w=1200&q=80",
  heroDescription: "Learn to select perfectly ripe, sweet strawberries and keep them fresh longer. Our guide helps you enjoy these delicious berries at their peak flavor.",
  nutritionFacts: [
    { name: "Vitamin C", value: "97%", description: "Of daily needs" },
    { name: "Manganese", value: "24%", description: "Of daily needs" },
    { name: "Folate", value: "9%", description: "Of daily needs" },
    { name: "Antioxidants", value: "High", description: "Heart-healthy compounds" },
  ],
  selectionTips: [
    "Choose fully red berries with no white shoulders",
    "Look for bright, shiny skin and fresh green caps",
    "Smell the berries - fragrant ones are more flavorful",
    "Avoid berries with soft spots, bruising or mold"
  ],
  storageTips: [
    "Don't wash until ready to use to prevent mold",
    "Refrigerate in a single layer on paper towels",
    "Remove moldy berries immediately to prevent spread",
    "For longer storage, freeze hulled strawberries on a tray, then transfer to container"
  ],
  ripeness: [
    {
      id: "underripe",
      name: "Underripe",
      color: "#F5B6BE",
      description: "Mostly white or pale pink with green caps. Firm texture with minimal sweetness.",
      usageIdeas: ["Wait 1-2 days", "Use in preserves", "Add to fruit drinks"],
      storageTime: "Store at room temperature to ripen",
      bgcolor: "bg-red-50"
    },
    {
      id: "perfect",
      name: "Perfectly Ripe",
      color: "#E30B17",
      description: "Bright red color throughout with fresh green caps. Sweet aroma and juicy texture.",
      usageIdeas: ["Eating fresh", "Fruit salads", "Dessert toppings", "Smoothies"],
      storageTime: "2-3 days in refrigerator",
      bgcolor: "bg-red-100"
    },
    {
      id: "overripe",
      name: "Overripe",
      color: "#9A0D0D",
      description: "Very dark red with possible soft spots. Strong aroma and very soft texture.",
      usageIdeas: ["Jams and preserves", "Baking", "Blended into sauces"],
      storageTime: "Use immediately",
      bgcolor: "bg-red-200"
    }
  ]
};

// Tomato data
export const tomatoData: ProduceInfo = {
  name: "Tomato",
  category: "vegetable",
  image: "https://images.unsplash.com/photo-1524593166156-312f362cada0?auto=format&fit=crop&w=1200&q=80",
  heroDescription: "Discover how to select perfectly ripe tomatoes with the best flavor. Our guide covers selection, ripening techniques, and storage methods for optimal taste and texture.",
  nutritionFacts: [
    { name: "Vitamin C", value: "28%", description: "Of daily needs" },
    { name: "Potassium", value: "8%", description: "Of daily needs" },
    { name: "Lycopene", value: "High", description: "Powerful antioxidant" },
    { name: "Vitamin K", value: "10%", description: "Of daily needs" },
  ],
  selectionTips: [
    "Choose tomatoes with rich color and slight give when pressed",
    "Look for smooth skin with no blemishes or cracks",
    "Good tomatoes should have a sweet, earthy smell at the stem end",
    "Vine-ripened tomatoes typically have better flavor"
  ],
  storageTips: [
    "Store at room temperature, not in the refrigerator",
    "Place stem-side down on a flat surface to preserve freshness",
    "Keep away from direct sunlight",
    "To ripen faster, place in a paper bag with a banana or apple"
  ],
  ripeness: [
    {
      id: "green",
      name: "Green",
      color: "#4CA64C",
      description: "Firm texture, tart flavor. Not yet developed sweetness or typical tomato flavor.",
      usageIdeas: ["Fried green tomatoes", "Pickled", "Green sauces", "Wait for ripening"],
      storageTime: "7-10 days until red",
      bgcolor: "bg-green-100"
    },
    {
      id: "breaking",
      name: "Breaking",
      color: "#E66339",
      description: "Starting to soften with some red/orange color. Developing flavor but still slightly tart.",
      usageIdeas: ["Cooking", "Salsas", "Wait 2-3 days for better flavor"],
      storageTime: "3-5 days until fully ripe",
      bgcolor: "bg-orange-50"
    },
    {
      id: "ripe",
      name: "Ripe",
      color: "#E32817",
      description: "Even red color, slight give when pressed. Full tomato flavor with good balance of sweetness and acidity.",
      usageIdeas: ["Fresh eating", "Salads", "Sandwiches", "Cooking"],
      storageTime: "2-3 days at peak flavor",
      bgcolor: "bg-red-50"
    },
    {
      id: "overripe",
      name: "Overripe",
      color: "#9A0D0D",
      description: "Very soft, may have wrinkled skin. Intense sweetness but deteriorating texture.",
      usageIdeas: ["Sauces", "Soups", "Stews", "Tomato paste"],
      storageTime: "Use immediately",
      bgcolor: "bg-red-100"
    }
  ]
};

// Carrot data
export const carrotData: ProduceInfo = {
  name: "Carrot",
  category: "vegetable",
  image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=1200&q=80",
  heroDescription: "Learn how to select the crispest, sweetest carrots and store them for maximum freshness. Our guide helps you get the most nutrition and flavor from this versatile vegetable.",
  nutritionFacts: [
    { name: "Vitamin A", value: "428%", description: "Of daily needs" },
    { name: "Fiber", value: "3.6g", description: "14% of daily needs" },
    { name: "Vitamin K", value: "13%", description: "Of daily needs" },
    { name: "Potassium", value: "9%", description: "Of daily needs" },
  ],
  selectionTips: [
    "Choose carrots that are firm, smooth, and bright in color",
    "Avoid carrots with cracks, soft spots, or excessive \"hairiness\"",
    "If tops are attached, they should be bright green and fresh",
    "Smaller carrots are generally sweeter and more tender"
  ],
  storageTips: [
    "Remove greens before storing to prevent moisture loss",
    "Store in a plastic bag in the refrigerator crisper drawer",
    "Keep away from fruits that produce ethylene gas (apples, pears)",
    "Properly stored carrots can last 3-4 weeks in the refrigerator"
  ],
  ripeness: [
    {
      id: "immature",
      name: "Immature",
      color: "#FFB067",
      description: "Pale orange color, thinner shape, and less developed sweetness.",
      usageIdeas: ["Juicing", "Cooking in soups", "Use in stock"],
      storageTime: "3-4 weeks in refrigerator",
      bgcolor: "bg-orange-50"
    },
    {
      id: "perfect",
      name: "Perfectly Ripe",
      color: "#FF7800",
      description: "Bright orange color, firm and crisp texture with developed sweetness.",
      usageIdeas: ["Raw eating", "Salads", "Roasting", "All purposes"],
      storageTime: "3-4 weeks in refrigerator",
      bgcolor: "bg-orange-100"
    },
    {
      id: "storing",
      name: "Storage Carrot",
      color: "#E05900",
      description: "Deep orange color, slightly less moisture, concentrated flavor.",
      usageIdeas: ["Root cellaring", "Long-term storage", "Cooking applications"],
      storageTime: "Up to 6 months in proper storage",
      bgcolor: "bg-orange-200"
    }
  ]
};

// Broccoli data
export const broccoliData: ProduceInfo = {
  name: "Broccoli",
  category: "vegetable",
  image: "https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?auto=format&fit=crop&w=1200&q=80",
  heroDescription: "Discover how to select the freshest broccoli and keep it crisp and nutritious. Our guide covers everything from selection to storage for this nutrient-packed vegetable.",
  nutritionFacts: [
    { name: "Vitamin C", value: "135%", description: "Of daily needs" },
    { name: "Vitamin K", value: "116%", description: "Of daily needs" },
    { name: "Folate", value: "14%", description: "Of daily needs" },
    { name: "Fiber", value: "3.8g", description: "15% of daily needs" },
  ],
  selectionTips: [
    "Choose broccoli with tight, green florets (no yellowing)",
    "Look for firm stalks and crisp leaves",
    "Avoid broccoli with soft spots or a strong smell",
    "Smaller stalks tend to be more tender than larger ones"
  ],
  storageTips: [
    "Store unwashed in an open plastic bag in the refrigerator",
    "For longest shelf life, wrap loosely in damp paper towels",
    "Use within 3-5 days for best quality",
    "Blanch and freeze for longer storage"
  ],
  ripeness: [
    {
      id: "perfect",
      name: "Perfectly Fresh",
      color: "#2E7D32",
      description: "Deep green color with tightly closed florets. Firm stalks and crisp texture.",
      usageIdeas: ["Raw in salads", "Steaming", "Stir-frying", "Roasting"],
      storageTime: "3-5 days in refrigerator",
      bgcolor: "bg-green-100"
    },
    {
      id: "mature",
      name: "Mature",
      color: "#1B5E20",
      description: "Slightly more open florets, still green but may show slight yellowing. Firm stalks.",
      usageIdeas: ["Cooking thoroughly", "Soups", "Casseroles"],
      storageTime: "1-2 days in refrigerator",
      bgcolor: "bg-green-200"
    },
    {
      id: "past",
      name: "Past Prime",
      color: "#9E9D24",
      description: "Yellowing florets, less firm stalks. Potential strong odor.",
      usageIdeas: ["Thoroughly cooked dishes", "Soups", "Consider composting"],
      storageTime: "Use immediately",
      bgcolor: "bg-yellow-100"
    }
  ]
};

// Bell Pepper data
export const bellPepperData: ProduceInfo = {
  name: "Bell Pepper",
  category: "vegetable",
  image: "https://images.unsplash.com/photo-1563565375-f0c3fd80a951?auto=format&fit=crop&w=1200&q=80",
  heroDescription: "Learn to select perfectly ripe, sweet bell peppers in any color. Our guide helps you choose the freshest peppers and keep them crisp and flavorful for longer.",
  nutritionFacts: [
    { name: "Vitamin C", value: "169%", description: "Of daily needs" },
    { name: "Vitamin B6", value: "13%", description: "Of daily needs" },
    { name: "Vitamin A", value: "8%", description: "Of daily needs" },
    { name: "Fiber", value: "2g", description: "8% of daily needs" },
  ],
  selectionTips: [
    "Choose peppers with firm, smooth skin and no wrinkles",
    "Look for heavy peppers for their size with bright, vibrant color",
    "Stems should be fresh and green",
    "Avoid peppers with soft spots, cuts or dark areas"
  ],
  storageTips: [
    "Store whole peppers in a plastic bag in the refrigerator",
    "Keep peppers dry until ready to use",
    "Use within 1-2 weeks for best quality",
    "Store cut peppers in an airtight container for 2-3 days"
  ],
  ripeness: [
    {
      id: "green",
      name: "Green",
      color: "#2E7D32",
      description: "Unripe stage with slightly bitter, grassy flavor. Firm texture and thick walls.",
      usageIdeas: ["Cooking", "Stuffing", "Grilling", "Stir-fries"],
      storageTime: "1-2 weeks in refrigerator",
      bgcolor: "bg-green-100"
    },
    {
      id: "yellow",
      name: "Yellow/Orange",
      color: "#FFA000",
      description: "Sweeter flavor than green with bright color. Good balance of sweetness and crunch.",
      usageIdeas: ["Raw in salads", "Roasting", "Snacking", "Colorful dishes"],
      storageTime: "7-10 days in refrigerator",
      bgcolor: "bg-yellow-100"
    },
    {
      id: "red",
      name: "Red",
      color: "#D32F2F",
      description: "Fully ripe with sweetest flavor. Higher vitamin content and softer texture.",
      usageIdeas: ["Raw eating", "Salads", "Roasting for sweetness"],
      storageTime: "5-7 days in refrigerator",
      bgcolor: "bg-red-100"
    }
  ]
};

// NEW FRUITS ADDED BELOW

// Mango data
export const mangoData: ProduceInfo = {
  name: "Mango",
  category: "fruit",
  image: "https://images.unsplash.com/photo-1591073113125-e46713c829ed?auto=format&fit=crop&w=1200&q=80",
  heroDescription: "Discover the secrets to selecting perfectly ripe, sweet mangoes every time. Our guide covers identifying ripeness, proper storage techniques, and when to enjoy this tropical delight.",
  nutritionFacts: [
    { name: "Vitamin C", value: "67%", description: "Of daily needs" },
    { name: "Vitamin A", value: "10%", description: "Of daily needs" },
    { name: "Fiber", value: "3g", description: "12% of daily needs" },
    { name: "Copper", value: "18%", description: "Of daily needs" },
  ],
  selectionTips: [
    "Gently squeeze to check for slight give, which indicates ripeness",
    "Sniff near the stem end - a sweet, fragrant aroma means it's ripe",
    "Look for some reddish or yellow coloring (varies by variety)",
    "Avoid mangoes with wrinkled or shriveled skin"
  ],
  storageTips: [
    "Store unripe mangoes at room temperature",
    "To speed ripening, place in a paper bag with a banana",
    "Ripe mangoes can be refrigerated for up to 5 days",
    "Cut mangoes should be refrigerated in an airtight container"
  ],
  ripeness: [
    {
      id: "unripe",
      name: "Unripe",
      color: "#4CA64C",
      description: "Firm with predominantly green skin. Hard with no give when squeezed. No aroma.",
      usageIdeas: ["Wait 2-7 days to ripen", "Green mango salads", "Pickled mango"],
      storageTime: "Until ripe, at room temperature",
      bgcolor: "bg-green-100"
    },
    {
      id: "almost",
      name: "Almost Ripe",
      color: "#FFCC29",
      description: "Skin changing from green to yellow/red. Slight give when pressed. Developing fragrance.",
      usageIdeas: ["Wait 1-2 days", "Smoothies", "Cooking into chutneys"],
      storageTime: "1-3 days at room temperature",
      bgcolor: "bg-yellow-50"
    },
    {
      id: "perfect",
      name: "Perfect",
      color: "#FFA000",
      description: "Mostly yellow/red (varies by variety). Gentle give when pressed. Strong, sweet aroma.",
      usageIdeas: ["Fresh eating", "Desserts", "Smoothies", "Salsas"],
      storageTime: "2-3 days in refrigerator",
      bgcolor: "bg-amber-50"
    },
    {
      id: "overripe",
      name: "Overripe",
      color: "#E65100",
      description: "Very soft with wrinkled skin. Extremely fragrant, sometimes with fermented smell.",
      usageIdeas: ["Smoothies", "Purees", "Baking", "Frozen desserts"],
      storageTime: "Use immediately or freeze",
      bgcolor: "bg-orange-100"
    }
  ]
};

// Pineapple data
export const pineappleData: ProduceInfo = {
  name: "Pineapple",
  category: "fruit",
  image: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=1200&q=80",
  heroDescription: "Master the art of selecting the sweetest, juiciest pineapples. Our guide explains how to identify ripeness cues, properly store your pineapple, and know exactly when it's ready to eat.",
  nutritionFacts: [
    { name: "Vitamin C", value: "131%", description: "Of daily needs" },
    { name: "Manganese", value: "76%", description: "Of daily needs" },
    { name: "Vitamin B6", value: "9%", description: "Of daily needs" },
    { name: "Copper", value: "9%", description: "Of daily needs" },
  ],
  selectionTips: [
    "Choose pineapples with a sweet, fragrant smell at the base",
    "The leaves should be fresh and green, not dried out or brown",
    "A ripe pineapple feels firm but yields slightly to pressure",
    "Look for yellowing skin - the more yellow-gold, the riper it is"
  ],
  storageTips: [
    "Store whole, ripe pineapple in the refrigerator for up to 3-5 days",
    "Cut pineapple should be stored in an airtight container in the refrigerator",
    "To speed ripening, keep at room temperature for 1-2 days",
    "Freeze cut pineapple for smoothies and later use"
  ],
  ripeness: [
    {
      id: "unripe",
      name: "Unripe",
      color: "#1B5E20",
      description: "Predominantly green outer skin. Very firm with minimal aroma. Leaves are firmly attached.",
      usageIdeas: ["Wait 2-3 days to ripen", "Grilling (less sweet)"],
      storageTime: "Until ripe, at room temperature",
      bgcolor: "bg-green-100"
    },
    {
      id: "nearly",
      name: "Nearly Ripe",
      color: "#FFB300",
      description: "Green-to-yellow color change beginning from the bottom. Moderate aroma. Some give when pressed.",
      usageIdeas: ["Wait 1-2 days", "Cooking with added sweetener", "Grilling"],
      storageTime: "1-2 days at room temperature",
      bgcolor: "bg-amber-50"
    },
    {
      id: "perfect",
      name: "Perfect",
      color: "#FFA000",
      description: "Golden-yellow color on much of the fruit. Strong, sweet aroma. Yields slightly to pressure.",
      usageIdeas: ["Fresh eating", "Fruit salads", "Smoothies", "Desserts"],
      storageTime: "3-5 days in refrigerator",
      bgcolor: "bg-amber-100"
    },
    {
      id: "overripe",
      name: "Overripe",
      color: "#E65100",
      description: "Deep golden color with potential soft spots. Very strong, sometimes fermented smell. Soft texture.",
      usageIdeas: ["Smoothies", "Baking", "Cooking applications"],
      storageTime: "Use immediately or freeze",
      bgcolor: "bg-orange-100"
    }
  ]
};

// Kiwi data
export const kiwiData: ProduceInfo = {
  name: "Kiwi",
  category: "fruit",
  image: "https://images.unsplash.com/photo-1585059895524-72359e06133a?auto=format&fit=crop&w=1200&q=80",
  heroDescription: "Learn how to select and ripen kiwi fruit for the perfect balance of sweetness and tartness. Our guide helps you identify ripeness cues and store kiwis for maximum flavor and nutrition.",
  nutritionFacts: [
    { name: "Vitamin C", value: "273%", description: "Of daily needs" },
    { name: "Vitamin K", value: "31%", description: "Of daily needs" },
    { name: "Fiber", value: "5g", description: "21% of daily needs" },
    { name: "Potassium", value: "15%", description: "Of daily needs" },
  ],
  selectionTips: [
    "Gently press the kiwi - it should yield to slight pressure when ripe",
    "A ripe kiwi will have a fragrant, sweet smell",
    "Avoid kiwis with wrinkled skin, soft spots, or mold",
    "Don't worry about the fuzzy texture - it's normal"
  ],
  storageTips: [
    "Store unripe kiwis at room temperature until they soften",
    "To speed ripening, place in a paper bag with an apple or banana",
    "Ripe kiwis will keep in the refrigerator for 5-7 days",
    "Peeled and sliced kiwi should be consumed within 1-2 days"
  ],
  ripeness: [
    {
      id: "unripe",
      name: "Unripe",
      color: "#33691E",
      description: "Very firm with no give when pressed. Tart flavor with high acidity and less sweetness.",
      usageIdeas: ["Wait 3-5 days to ripen", "Cooking with added sugar"],
      storageTime: "Until ripe, at room temperature",
      bgcolor: "bg-green-100"
    },
    {
      id: "almost",
      name: "Almost Ripe",
      color: "#689F38",
      description: "Slightly yielding to gentle pressure. Balanced sweetness and acidity developing.",
      usageIdeas: ["Wait 1-2 days", "Smoothies", "Cooking"],
      storageTime: "1-2 days at room temperature",
      bgcolor: "bg-green-50"
    },
    {
      id: "perfect",
      name: "Perfect",
      color: "#8BC34A",
      description: "Yields to gentle pressure. Sweet-tart flavor with juicy texture. Pleasant aroma.",
      usageIdeas: ["Fresh eating", "Fruit salads", "Dessert toppings", "Smoothies"],
      storageTime: "5-7 days in refrigerator",
      bgcolor: "bg-lime-50"
    },
    {
      id: "overripe",
      name: "Overripe",
      color: "#9E9D24",
      description: "Very soft with potential wrinkled skin. Very sweet flavor with diminishing acidity.",
      usageIdeas: ["Smoothies", "Baking", "Freezing for later use"],
      storageTime: "Use immediately or freeze",
      bgcolor: "bg-lime-100"
    }
  ]
};

// Grape data
export const grapeData: ProduceInfo = {
  name: "Grape",
  category: "fruit",
  image: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=1200&q=80",
  heroDescription: "Discover how to select the freshest, sweetest grapes and keep them crisp for longer. Our guide covers optimal storage methods and how to identify the best grapes for different purposes.",
  nutritionFacts: [
    { name: "Vitamin K", value: "28%", description: "Of daily needs" },
    { name: "Vitamin C", value: "4%", description: "Of daily needs" },
    { name: "Copper", value: "10%", description: "Of daily needs" },
    { name: "Antioxidants", value: "High", description: "Resveratrol & others" },
  ],
  selectionTips: [
    "Look for plump, firm grapes that are firmly attached to green stems",
    "Grapes should have uniform color (green, red, or black depending on variety)",
    "A slight white powdery coating (bloom) is natural and indicates freshness",
    "Avoid grapes with wrinkled skin, soft spots, or signs of mold"
  ],
  storageTips: [
    "Store unwashed grapes in the refrigerator in their original container",
    "For best results, remove any damaged or moldy grapes before storing",
    "Properly stored grapes can last 1-2 weeks in the refrigerator",
    "Freeze clean, dry grapes for a refreshing snack or to use in smoothies"
  ],
  ripeness: [
    {
      id: "underripe",
      name: "Underripe",
      color: "#A5D6A7",
      description: "Firm texture with tart flavor. Green varieties may have slight yellowing, red grapes may appear pinkish.",
      usageIdeas: ["Wait 1-2 days", "Cooking", "Jellies"],
      storageTime: "1-2 weeks in refrigerator",
      bgcolor: "bg-green-50"
    },
    {
      id: "perfect",
      name: "Perfectly Ripe",
      color: "#8E24AA",
      description: "Plump, firm with vibrant color. Sweet flavor with balanced acidity. Stems are green and pliable.",
      usageIdeas: ["Fresh eating", "Fruit salads", "Wine making", "Freezing"],
      storageTime: "1-2 weeks in refrigerator",
      bgcolor: "bg-purple-50"
    },
    {
      id: "overripe",
      name: "Overripe",
      color: "#4A148C",
      description: "Softer texture with wrinkled skin. Very sweet flavor. Stems may be browning or brittle.",
      usageIdeas: ["Juicing", "Jam making", "Cooking down into sauces"],
      storageTime: "Use immediately",
      bgcolor: "bg-purple-100"
    }
  ]
};

// Group all produce by category for easier navigation
export const allProduce = {
  fruits: [
    { id: "avocado", name: "Avocado", data: avocadoData },
    { id: "apple", name: "Apple", data: appleData },
    { id: "banana", name: "Banana", data: bananaData },
    { id: "strawberry", name: "Strawberry", data: strawberryData },
    { id: "mango", name: "Mango", data: mangoData },
    { id: "pineapple", name: "Pineapple", data: pineappleData },
    { id: "kiwi", name: "Kiwi", data: kiwiData },
    { id: "grape", name: "Grape", data: grapeData },
  ],
  vegetables: [
    { id: "tomato", name: "Tomato", data: tomatoData },
    { id: "carrot", name: "Carrot", data: carrotData },
    { id: "broccoli", name: "Broccoli", data: broccoliData },
    { id: "bell-pepper", name: "Bell Pepper", data: bellPepperData },
  ]
};
