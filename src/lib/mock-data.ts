import { ClothingAnalysis, PlatformSuggestion } from "@/types";
import { v4 as uuidv4 } from "uuid";

// Mock brand detection database
const BRAND_PROFILES: Record<
  string,
  {
    tier: "luxury" | "streetwear" | "mid" | "fast-fashion";
    demandLevel: number;
  }
> = {
  Nike: { tier: "streetwear", demandLevel: 8 },
  Adidas: { tier: "streetwear", demandLevel: 7 },
  "Supreme": { tier: "streetwear", demandLevel: 9 },
  Zara: { tier: "fast-fashion", demandLevel: 4 },
  "H&M": { tier: "fast-fashion", demandLevel: 3 },
  "Ralph Lauren": { tier: "mid", demandLevel: 6 },
  Gucci: { tier: "luxury", demandLevel: 9 },
  "The North Face": { tier: "mid", demandLevel: 7 },
  Levi: { tier: "mid", demandLevel: 7 },
  Patagonia: { tier: "mid", demandLevel: 8 },
  Carhartt: { tier: "streetwear", demandLevel: 7 },
  Uniqlo: { tier: "fast-fashion", demandLevel: 5 },
};

const ITEM_TYPES = [
  "Hoodie",
  "T-Shirt",
  "Jeans",
  "Sneakers",
  "Jacket",
  "Dress",
  "Sweater",
  "Shorts",
  "Pants",
  "Coat",
];

const CONDITIONS: ClothingAnalysis["condition"][] = [
  "new",
  "like new",
  "good",
  "fair",
  "worn",
];

const STYLES = [
  "Streetwear",
  "Casual",
  "Athleisure",
  "Vintage",
  "Minimalist",
  "Workwear",
  "Preppy",
];

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getPlatforms(
  tier: string,
  itemType: string
): PlatformSuggestion[] {
  const platforms: PlatformSuggestion[] = [];

  if (tier === "streetwear" || tier === "luxury") {
    platforms.push({
      name: "Grailed",
      reason: `Best marketplace for ${tier} items with knowledgeable buyers willing to pay fair prices`,
      estimatedFees: "9% + payment processing",
      bestFor: "Streetwear & Designer",
      url: "https://grailed.com",
    });
    platforms.push({
      name: "Depop",
      reason: "Large Gen-Z audience that loves trendy and vintage pieces",
      estimatedFees: "10% flat fee",
      bestFor: "Trendy & Vintage",
      url: "https://depop.com",
    });
  }

  if (tier === "mid" || tier === "fast-fashion") {
    platforms.push({
      name: "Poshmark",
      reason: "Huge user base for everyday fashion with social selling features",
      estimatedFees: "20% for sales over $15",
      bestFor: "Everyday Fashion",
      url: "https://poshmark.com",
    });
    platforms.push({
      name: "eBay",
      reason: "Largest marketplace with global reach and auction format for rare finds",
      estimatedFees: "13.25% final value fee",
      bestFor: "Everything",
      url: "https://ebay.com",
    });
  }

  if (itemType === "Sneakers") {
    platforms.unshift({
      name: "StockX",
      reason: "The stock market of sneakers — best for authenticated, in-demand kicks",
      estimatedFees: "10% transaction fee",
      bestFor: "Sneakers & Streetwear",
      url: "https://stockx.com",
    });
  }

  return platforms.slice(0, 3);
}

function calculateWorthIt(
  priceHigh: number,
  demandLevel: number,
  condition: string
): { score: number; reason: string } {
  const conditionMultiplier: Record<string, number> = {
    new: 1.0,
    "like new": 0.9,
    good: 0.7,
    fair: 0.5,
    worn: 0.3,
  };

  const baseScore =
    (priceHigh / 10) * 0.4 +
    demandLevel * 0.4 +
    (conditionMultiplier[condition] || 0.5) * 10 * 0.2;

  const score = Math.min(10, Math.max(1, Math.round(baseScore)));

  let reason: string;
  if (score >= 8) {
    reason =
      "High demand item in great condition — you'll likely sell this fast at a good price!";
  } else if (score >= 6) {
    reason =
      "Decent resale potential. Price it right and it should move within a few weeks.";
  } else if (score >= 4) {
    reason =
      "Moderate resale value. Consider bundling with other items to make it more attractive.";
  } else {
    reason =
      "Low resale potential. May be better to donate unless it has sentimental value.";
  }

  return { score, reason };
}

function generateListing(
  brand: string,
  itemType: string,
  style: string,
  condition: string,
  priceHigh: number
): ClothingAnalysis["listing"] {
  const conditionTag =
    condition === "new" ? "NWT" : condition === "like new" ? "NWOT" : "";
  const titlePrefix = conditionTag ? `${conditionTag} ` : "";

  return {
    title: `${titlePrefix}${brand} ${itemType} — ${style} Style | Size M`,
    description: `${brand} ${itemType.toLowerCase()} in ${condition} condition. ${
      style
    } style that's perfect for any season. ${
      condition === "new"
        ? "Brand new with tags, never worn."
        : condition === "like new"
        ? "Worn once, no flaws or signs of wear."
        : condition === "good"
        ? "Gently used with minimal signs of wear. No stains or damage."
        : "Pre-loved with some signs of wear. See photos for details."
    } Ships within 1-2 business days. Open to reasonable offers!`,
    suggestedPrice: Math.round(priceHigh * 0.85),
    tags: [
      brand.toLowerCase(),
      itemType.toLowerCase(),
      style.toLowerCase(),
      condition,
      "resale",
      "fashion",
      `${brand.toLowerCase()}-${itemType.toLowerCase()}`,
      "streetstyle",
    ],
  };
}

export function generateMockAnalysis(imageUrl: string): ClothingAnalysis {
  const brands = Object.keys(BRAND_PROFILES);
  const brand = pickRandom(brands);
  const profile = BRAND_PROFILES[brand];
  const itemType = pickRandom(ITEM_TYPES);
  const condition = pickRandom(CONDITIONS);
  const style = pickRandom(STYLES);

  // Price ranges based on tier
  const priceRanges: Record<string, { low: number; high: number }> = {
    luxury: { low: 80, high: 350 },
    streetwear: { low: 30, high: 120 },
    mid: { low: 20, high: 70 },
    "fast-fashion": { low: 5, high: 25 },
  };

  const priceRange = priceRanges[profile.tier];
  const conditionMultiplier: Record<string, number> = {
    new: 1.0,
    "like new": 0.85,
    good: 0.65,
    fair: 0.45,
    worn: 0.3,
  };

  const mult = conditionMultiplier[condition] || 0.5;
  const low = Math.round(priceRange.low * mult);
  const high = Math.round(priceRange.high * mult);

  const platforms = getPlatforms(profile.tier, itemType);
  const { score, reason } = calculateWorthIt(high, profile.demandLevel, condition);
  const listing = generateListing(brand, itemType, style, condition, high);
  const confidenceScore = 70 + Math.floor(Math.random() * 25);

  return {
    id: uuidv4(),
    imageUrl,
    brand,
    itemType,
    style,
    condition,
    estimatedPriceRange: { low, high },
    confidenceScore,
    worthItScore: score,
    worthItReason: reason,
    platforms,
    listing,
    createdAt: new Date().toISOString(),
  };
}
