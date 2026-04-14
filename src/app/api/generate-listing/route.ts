import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { brand, itemType, style, condition, priceHigh } = body;

    if (!brand || !itemType) {
      return NextResponse.json(
        { error: "Brand and item type are required" },
        { status: 400 }
      );
    }

    // Simulate AI listing generation delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    // In production, this would use OpenAI to generate optimized listings.
    // For now, we build it from the provided data.
    const conditionTag =
      condition === "new" ? "NWT " : condition === "like new" ? "NWOT " : "";

    const listing = {
      title: `${conditionTag}${brand} ${itemType} — ${style} Style | Size M`,
      description: `Authentic ${brand} ${itemType.toLowerCase()} in ${condition} condition. ${style} style, versatile and on-trend. ${
        condition === "new"
          ? "Brand new with tags attached."
          : condition === "like new"
          ? "Like new, worn once. No visible wear."
          : "Gently pre-loved. See photos for condition details."
      } Fast shipping! Open to reasonable offers.`,
      suggestedPrice: Math.round((priceHigh || 50) * 0.85),
      tags: [
        brand.toLowerCase(),
        itemType.toLowerCase(),
        style.toLowerCase(),
        "resale",
        "fashion",
        "thrift",
      ],
    };

    return NextResponse.json(listing);
  } catch (error) {
    console.error("Listing generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate listing" },
      { status: 500 }
    );
  }
}
