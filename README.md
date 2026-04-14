# FitFlip — AI Clothing Resale Assistant

A mobile-first web app that helps users resell clothing items using AI. Upload a photo of any clothing item and instantly get brand detection, resale value estimates, marketplace suggestions, and auto-generated listings.

## Features

- **AI Image Analysis** — Detects brand, item type, style, and condition from a photo
- **Resale Value Estimation** — Provides price range estimates based on brand tier and condition
- **Marketplace Suggestions** — Recommends the best platform to sell (Grailed, Depop, Poshmark, eBay, StockX)
- **"Worth It?" Score** — 1-10 score based on expected price, demand, and effort
- **Auto Listing Generator** — Creates SEO-optimized title, description, price, and tags ready to copy-paste
- **History** — Saves analyzed items locally so you can revisit them

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Storage**: localStorage (client-side)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm (comes with Node.js)

### Installation

```bash
# Clone the repo
git clone https://github.com/zacharyzas/first.git
cd first

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser (or on mobile via your local IP).

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── analyze/          # POST — AI image analysis endpoint
│   │   └── generate-listing/ # POST — Listing generation endpoint
│   ├── history/              # History page
│   ├── results/              # Results page
│   ├── globals.css           # Global styles + custom animations
│   ├── layout.tsx            # Root layout with Header
│   └── page.tsx              # Home page (upload flow)
├── components/
│   ├── AnalysisResult.tsx    # Full analysis display
│   ├── Header.tsx            # App header with navigation
│   ├── HistoryItem.tsx       # History list item
│   ├── ListingPreview.tsx    # Auto-generated listing with copy buttons
│   ├── PlatformCard.tsx      # Marketplace suggestion card
│   ├── PhotoUpload.tsx       # Photo upload with drag-and-drop + camera
│   └── WorthItScore.tsx      # Worth-it score display
├── lib/
│   ├── mock-data.ts          # Mock AI analysis data generator
│   └── storage.ts            # localStorage helpers for history
└── types/
    └── index.ts              # TypeScript type definitions
```

## How It Works

1. **Upload** — User takes or uploads a photo of a clothing item
2. **Analyze** — The image is sent to `/api/analyze`, which returns brand, type, condition, price range, and more
3. **Results** — The app displays the full analysis with a worth-it score, platform recommendations, and a ready-to-post listing
4. **History** — Each analysis is saved to localStorage and accessible from the History page

## Adding Real AI

The app is structured so you can swap in real AI APIs. In `src/app/api/analyze/route.ts`, replace the mock data generation with:

1. Upload the image to cloud storage (e.g., Cloudinary, S3)
2. Send the image URL to OpenAI's Vision API (GPT-4o)
3. Parse the structured response into the `ClothingAnalysis` type
4. Optionally cross-reference with real pricing data from eBay/StockX APIs

## License

MIT
