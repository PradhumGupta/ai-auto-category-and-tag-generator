// AI Engine - Rule-based categorization and tag generation

export interface CategoryDefinition {
  primary: string;
  subCategories: string[];
  keywords: string[];
  department?: string;
}

export interface SustainabilityFilter {
  key: string;
  label: string;
  color: "green" | "blue" | "purple" | "yellow" | "orange" | "teal";
  keywords: string[];
}

export interface AIResult {
  id: string;
  timestamp: string;
  schemaVersion: string;
  productTitle: string;
  productDescription: string;
  primaryCategory: string;
  subCategory: string;
  department: string;
  seoTags: string[];
  sustainabilityFilters: SustainabilityFilterResult[];
  latencyMs: number;
  tokensUsed: number;
}

export interface SustainabilityFilterResult {
  key: string;
  label: string;
  color: "green" | "blue" | "purple" | "yellow" | "orange" | "teal";
  icon: string;
}

const CATEGORIES: CategoryDefinition[] = [
  {
    primary: "Apparel",
    department: "Fashion",
    subCategories: ["Outerwear", "Winter Wear", "Summer Wear", "Activewear", "Sportswear", "Casual Wear", "Formal Wear", "Swimwear", "Accessories"],
    keywords: ["jacket", "coat", "parka", "shirt", "pants", "dress", "apparel", "clothing", "wear", "fabric", "textile", "hoodie", "sweater", "blouse", "skirt", "jeans", "trouser", "vest", "suit", "blazer", "leggings", "shorts", "tshirt", "t-shirt", "socks", "scarf", "gloves", "hat", "cap", "beanie", "uniform", "garment", "fleece", "raincoat", "windbreaker", "fashion"],
  },
  {
    primary: "Electronics",
    department: "Technology",
    subCategories: ["Smartphones", "Laptops & Computers", "Audio & Headphones", "Wearables", "Gaming", "Home Office", "Cameras & Photography", "Smart Home", "Tablets"],
    keywords: ["phone", "laptop", "computer", "tablet", "earphone", "headphone", "speaker", "camera", "electronic", "battery", "charger", "cable", "monitor", "keyboard", "mouse", "printer", "router", "wifi", "bluetooth", "smart", "gadget", "device", "tech", "cpu", "gpu", "motherboard", "ssd", "hard drive", "microphone", "webcam", "projector", "earbuds"],
  },
  {
    primary: "Food & Beverage",
    department: "Nutrition",
    subCategories: ["Organic Food", "Vegan Food", "Beverages", "Snacks & Sweets", "Supplements", "Coffee & Tea", "Cooking & Baking", "Superfoods"],
    keywords: ["food", "drink", "beverage", "eat", "meal", "snack", "supplement", "nutrition", "organic food", "coffee", "tea", "juice", "water", "milk", "protein", "vitamin", "mineral", "cereal", "bread", "pasta", "rice", "vegetable", "fruit", "spice", "sauce", "oil", "vinegar", "chocolate", "candy", "cookie", "cake", "bar"],
  },
  {
    primary: "Home & Garden",
    department: "Living",
    subCategories: ["Furniture", "Kitchen & Dining", "Garden & Outdoors", "Bedding & Bath", "Home Decor", "Storage & Organization", "Lighting", "Tools & Hardware"],
    keywords: ["furniture", "kitchen", "garden", "home", "sofa", "bed", "curtain", "lamp", "decor", "table", "chair", "shelf", "desk", "drawer", "cabinet", "rug", "pillow", "blanket", "towel", "planter", "pot", "seed", "tool", "drill", "hammer", "paint", "wallpaper", "faucet", "sink", "shower", "bath"],
  },
  {
    primary: "Beauty & Personal Care",
    department: "Wellness",
    subCategories: ["Skincare", "Haircare", "Makeup & Cosmetics", "Fragrance", "Body Care", "Dental Care", "Men's Grooming"],
    keywords: ["skin", "face", "makeup", "lipstick", "cream", "serum", "hair", "shampoo", "conditioner", "perfume", "cologne", "lotion", "moisturizer", "cleanser", "toner", "foundation", "mascara", "eyeliner", "blush", "bronzer", "nail", "deodorant", "razor", "shave", "sunscreen", "spf", "vitamin c", "retinol", "hyaluronic"],
  },
  {
    primary: "Sports & Fitness",
    department: "Active",
    subCategories: ["Outdoor Sports", "Gym Equipment", "Yoga & Pilates", "Cycling", "Water Sports", "Running", "Team Sports", "Hiking & Camping"],
    keywords: ["sport", "fitness", "gym", "yoga", "cycling", "running", "exercise", "workout", "outdoor", "hiking", "camping", "fishing", "swimming", "climbing", "skiing", "snowboard", "surfing", "football", "basketball", "tennis", "golf", "boxing", "weight", "dumbbell", "treadmill", "resistance", "athletic", "marathon", "trail"],
  },
  {
    primary: "Books & Media",
    department: "Entertainment",
    subCategories: ["Fiction", "Non-Fiction", "Education & Learning", "Music", "Movies & TV", "Magazines", "Audiobooks"],
    keywords: ["book", "novel", "magazine", "music", "movie", "podcast", "audiobook", "film", "album", "comic", "manga", "encyclopedia", "textbook", "guide", "journal", "diary", "fiction", "nonfiction", "biography", "history", "science", "art", "photography"],
  },
  {
    primary: "Toys & Games",
    department: "Kids",
    subCategories: ["Kids Toys", "Board Games", "Puzzles", "Educational Toys", "Outdoor Play", "Building & Construction", "Collectibles"],
    keywords: ["toy", "game", "puzzle", "play", "kid", "children", "doll", "action figure", "lego", "blocks", "board game", "card game", "video game", "console", "stuffed animal", "plush", "remote control", "rc car", "rc", "educational toy"],
  },
  {
    primary: "Pets",
    department: "Animals",
    subCategories: ["Dog Supplies", "Cat Supplies", "Bird & Fish", "Pet Food", "Pet Care & Grooming", "Pet Accessories", "Small Animals"],
    keywords: ["pet", "dog", "cat", "fish", "bird", "animal", "puppy", "kitten", "hamster", "rabbit", "turtle", "lizard", "collar", "leash", "cage", "aquarium", "terrarium", "pet food", "kibble", "treat", "toy for pet", "vet", "flea"],
  },
  {
    primary: "Automotive",
    department: "Vehicles",
    subCategories: ["Car Accessories", "Motorcycle Gear", "Bicycle & E-Bike", "Car Care", "Car Electronics", "Tyres & Wheels", "Tools & Equipment"],
    keywords: ["car", "vehicle", "motorcycle", "auto", "bike", "bicycle", "tyre", "wheel", "engine", "oil", "brake", "exhaust", "dashboard", "seat cover", "car mat", "wiper", "headlight", "battery car", "electric vehicle", "ev", "hybrid"],
  },
];

const SUSTAINABILITY_FILTERS: SustainabilityFilter[] = [
  {
    key: "is_recycled",
    label: "Recycled Material",
    color: "green",
    keywords: ["recycled", "ocean plastic", "reclaimed", "upcycled", "post-consumer", "post consumer", "recycle", "recycling"],
  },
  {
    key: "plastic_free",
    label: "Plastic-Free",
    color: "teal",
    keywords: ["plastic-free", "no plastic", "without plastic", "plastic free", "zero plastic"],
  },
  {
    key: "vegan_certified",
    label: "Vegan",
    color: "purple",
    keywords: ["vegan", "cruelty-free", "cruelty free", "animal-free", "animal free", "plant-based", "plant based", "no animal"],
  },
  {
    key: "compostable",
    label: "Compostable",
    color: "green",
    keywords: ["compostable", "biodegradable", "bio-degradable", "decompose"],
  },
  {
    key: "organic",
    label: "Organic",
    color: "yellow",
    keywords: ["organic", "chemical-free", "chemical free", "natural ingredients", "pesticide-free", "pesticide free", "gmo-free", "non-gmo"],
  },
  {
    key: "fair_trade",
    label: "Fair-Trade",
    color: "orange",
    keywords: ["fair trade", "fair-trade", "fairtrade", "ethical sourcing", "ethically sourced"],
  },
  {
    key: "water_conscious",
    label: "Water Conscious",
    color: "blue",
    keywords: ["water-conscious", "water conscious", "water saving", "low water", "pfc-free", "pfc free", "waterproof", "water repellent", "water resistant"],
  },
  {
    key: "carbon_neutral",
    label: "Carbon Neutral",
    color: "teal",
    keywords: ["carbon-neutral", "carbon neutral", "zero emissions", "zero-emission", "net-zero", "net zero", "carbon offset"],
  },
  {
    key: "zero_waste",
    label: "Zero Waste",
    color: "green",
    keywords: ["zero-waste", "zero waste", "minimal packaging", "package free", "packaging free"],
  },
];

function generateId(): string {
  return `prod_${Math.random().toString(36).substr(2, 7)}x`;
}

function extractTitle(text: string): string {
  const words = text.trim().split(/\s+/);
  const titleWords = words.slice(0, Math.min(6, words.length));
  return titleWords
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
}

function detectCategory(text: string): CategoryDefinition {
  const lowerText = text.toLowerCase();
  let bestMatch = CATEGORIES[0];
  let bestScore = 0;

  for (const cat of CATEGORIES) {
    let score = 0;
    for (const kw of cat.keywords) {
      if (lowerText.includes(kw)) {
        score += kw.length; // Longer keyword match = higher confidence
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = cat;
    }
  }
  return bestMatch;
}

function detectSubCategory(text: string, category: CategoryDefinition): string {
  const lowerText = text.toLowerCase();

  const subKeywords: Record<string, string[]> = {
    // Apparel sub-categories
    Outerwear: ["jacket", "coat", "parka", "raincoat", "windbreaker", "outer"],
    "Winter Wear": ["winter", "snow", "fleece", "insulated", "thermal", "warm", "cold"],
    "Summer Wear": ["summer", "beach", "tropical", "light", "breathable"],
    Activewear: ["active", "sport", "athletic", "performance", "compression", "running"],
    Sportswear: ["sport", "workout", "gym", "fitness"],
    Swimwear: ["swim", "bikini", "surf", "beach"],
    // Electronics sub-categories
    Smartphones: ["phone", "smartphone", "mobile", "iphone", "android"],
    "Laptops & Computers": ["laptop", "computer", "pc", "desktop", "notebook"],
    "Audio & Headphones": ["headphone", "earphone", "speaker", "earbuds", "audio"],
    Wearables: ["watch", "wearable", "smartwatch", "band", "fitness tracker"],
    Gaming: ["gaming", "game", "console", "playstation", "xbox", "nintendo"],
    // Sports sub-categories
    "Outdoor Sports": ["outdoor", "adventure", "trail", "nature"],
    "Gym Equipment": ["gym", "dumbbell", "barbell", "weight", "bench"],
    "Yoga & Pilates": ["yoga", "pilates", "mat", "meditation", "mindfulness"],
    Cycling: ["cycling", "bicycle", "bike", "mountain bike"],
    "Hiking & Camping": ["hiking", "camping", "tent", "backpack", "trail"],
    Running: ["running", "marathon", "jogging", "sprint"],
    // Food sub-categories
    "Organic Food": ["organic", "natural", "whole", "unprocessed"],
    "Vegan Food": ["vegan", "plant-based", "plant based"],
    Supplements: ["supplement", "protein", "vitamin", "mineral", "probiotic"],
    "Coffee & Tea": ["coffee", "tea", "espresso", "green tea", "matcha"],
    // Beauty sub-categories
    Skincare: ["skin", "face", "serum", "moisturizer", "cleanser", "toner", "spf"],
    Haircare: ["hair", "shampoo", "conditioner"],
    Makeup: ["makeup", "lipstick", "foundation", "mascara"],
    // Home sub-categories
    Furniture: ["furniture", "sofa", "table", "chair", "bed", "desk", "shelf"],
    "Kitchen & Dining": ["kitchen", "cooking", "utensil", "cookware", "knife", "plate"],
    "Garden & Outdoors": ["garden", "plant", "seed", "planter"],
  };

  for (const [sub, keywords] of Object.entries(subKeywords)) {
    if (category.subCategories.includes(sub)) {
      for (const kw of keywords) {
        if (lowerText.includes(kw)) {
          return sub;
        }
      }
    }
  }

  return category.subCategories[0];
}

function detectSustainability(text: string): SustainabilityFilterResult[] {
  const lowerText = text.toLowerCase();
  const results: SustainabilityFilterResult[] = [];

  const iconMap: Record<string, string> = {
    green: "♻",
    blue: "💧",
    purple: "🌿",
    yellow: "🌱",
    orange: "🤝",
    teal: "🌊",
  };

  for (const filter of SUSTAINABILITY_FILTERS) {
    for (const kw of filter.keywords) {
      if (lowerText.includes(kw)) {
        results.push({
          key: filter.key,
          label: filter.label,
          color: filter.color,
          icon: iconMap[filter.color] || "✓",
        });
        break;
      }
    }
  }

  return results;
}

function generateSEOTags(
  text: string,
  category: CategoryDefinition,
  subCategory: string,
  sustainability: SustainabilityFilterResult[]
): string[] {
  const lowerText = text.toLowerCase();
  const tags = new Set<string>();

  // Add category-based tags
  tags.add(category.primary);
  tags.add(subCategory);

  // Add sustainability-based tags
  for (const s of sustainability) {
    tags.add(s.label);
    if (s.key === "is_recycled") tags.add("Eco Friendly");
    if (s.key === "vegan_certified") tags.add("Cruelty Free");
    if (s.key === "organic") tags.add("Natural");
  }

  // Add keyword-specific tags
  const tagKeywords: Record<string, string> = {
    winter: "Winter 2025",
    summer: "Summer 2025",
    premium: "Premium Quality",
    handmade: "Handcrafted",
    "limited edition": "Limited Edition",
    waterproof: "Waterproof",
    lightweight: "Lightweight",
    "high performance": "High Performance",
    "100%": "Certified Materials",
    sustainable: "Sustainable Fashion",
    eco: "Eco Friendly",
    green: "Green Product",
    natural: "Natural Materials",
    outdoor: "Outdoor Gear",
    sport: "Athletic Performance",
    yoga: "Mindful Living",
    organic: "Organic Certified",
    vegan: "Vegan Certified",
    recycled: "Recycled Materials",
    plant: "Plant Based",
    bamboo: "Bamboo Materials",
    cotton: "Cotton Blend",
    leather: "Genuine Leather",
    "stainless steel": "Stainless Steel",
    wireless: "Wireless Technology",
    fast: "Fast Delivery",
    "free shipping": "Free Shipping",
    sale: "Sale & Discounts",
    new: "New Arrival",
    bestseller: "Bestseller",
  };

  for (const [kw, tag] of Object.entries(tagKeywords)) {
    if (lowerText.includes(kw)) {
      tags.add(tag);
    }
  }

  // Ensure 5–10 tags
  const tagArray = Array.from(tags);
  if (tagArray.length < 5) {
    const extras = ["Best Quality", "Top Rated", "Customer Favorite", "New Collection", "Shop Now", "Great Value", "Trending"];
    for (const extra of extras) {
      if (tagArray.length >= 5) break;
      tagArray.push(extra);
    }
  }

  return tagArray.slice(0, 10);
}

function detectDepartment(text: string, category: CategoryDefinition): string {
  const lowerText = text.toLowerCase();
  if (category.primary === "Apparel") {
    if (lowerText.includes("women") || lowerText.includes("female") || lowerText.includes("girl")) return "Women's";
    if (lowerText.includes("men") || lowerText.includes("male") || lowerText.includes("boy") || lowerText.includes("his")) return "Men's";
    if (lowerText.includes("kid") || lowerText.includes("child") || lowerText.includes("baby")) return "Kids'";
    return "Unisex";
  }
  return category.department || "General";
}

export function runAIEngine(input: string): AIResult {
  const start = Date.now();

  const category = detectCategory(input);
  const subCategory = detectSubCategory(input, category);
  const department = detectDepartment(input, category);
  const sustainabilityFilters = detectSustainability(input);
  const seoTags = generateSEOTags(input, category, subCategory, sustainabilityFilters);

  // Simulate latency
  const latency = Math.floor(Math.random() * 80) + 30;
  const tokens = Math.floor(input.split(/\s+/).length * 4.2) + Math.floor(Math.random() * 30);

  return {
    id: generateId(),
    timestamp: new Date().toISOString(),
    schemaVersion: "2.1.0",
    productTitle: extractTitle(input),
    productDescription: input.length > 100 ? input.substring(0, 100) + "…" : input,
    primaryCategory: category.primary,
    subCategory,
    department,
    seoTags,
    sustainabilityFilters,
    latencyMs: latency,
    tokensUsed: tokens,
  };
}
