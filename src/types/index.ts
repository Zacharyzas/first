export interface ClothingAnalysis {
  id: string;
  imageUrl: string;
  brand: string;
  itemType: string;
  style: string;
  condition: "new" | "like new" | "good" | "fair" | "worn";
  estimatedPriceRange: {
    low: number;
    high: number;
  };
  confidenceScore: number; // 0-100
  worthItScore: number; // 1-10
  worthItReason: string;
  platforms: PlatformSuggestion[];
  listing: GeneratedListing;
  createdAt: string;
}

export interface PlatformSuggestion {
  name: string;
  reason: string;
  estimatedFees: string;
  bestFor: string;
  url: string;
}

export interface GeneratedListing {
  title: string;
  description: string;
  suggestedPrice: number;
  tags: string[];
}

export type AnalysisStatus = "idle" | "uploading" | "analyzing" | "complete" | "error";
