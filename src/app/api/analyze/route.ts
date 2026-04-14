import { NextRequest, NextResponse } from "next/server";
import { generateMockAnalysis } from "@/lib/mock-data";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const image = formData.get("image") as File | null;

    if (!image) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 });
    }

    // Simulate AI processing delay (1.5–3 seconds)
    await new Promise((resolve) =>
      setTimeout(resolve, 1500 + Math.random() * 1500)
    );

    // In production, this would:
    // 1. Upload image to cloud storage (S3, Cloudinary, etc.)
    // 2. Send image to OpenAI Vision API for analysis
    // 3. Parse the AI response into structured data
    // 4. Cross-reference with pricing databases
    //
    // For the MVP, we generate realistic mock data.
    // The imageUrl would normally be the cloud storage URL.
    const imageUrl = `/uploads/${image.name}`;

    const analysis = generateMockAnalysis(imageUrl);

    return NextResponse.json(analysis);
  } catch (error) {
    console.error("Analysis error:", error);
    return NextResponse.json(
      { error: "Failed to analyze image" },
      { status: 500 }
    );
  }
}
