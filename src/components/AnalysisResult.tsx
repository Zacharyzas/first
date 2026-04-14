"use client";

import { ClothingAnalysis } from "@/types";
import WorthItScore from "./WorthItScore";
import PlatformCard from "./PlatformCard";
import ListingPreview from "./ListingPreview";
import { Shirt, Sparkles, TrendingUp, ArrowLeft } from "lucide-react";

interface AnalysisResultProps {
  analysis: ClothingAnalysis;
  onReset: () => void;
}

export default function AnalysisResult({ analysis, onReset }: AnalysisResultProps) {
  return (
    <div className="w-full max-w-lg mx-auto space-y-4 animate-fadeIn">
      {/* Back button */}
      <button
        onClick={onReset}
        className="flex items-center gap-1.5 text-gray-500 hover:text-gray-700 text-sm font-medium transition-colors"
      >
        <ArrowLeft size={16} />
        Analyze another item
      </button>

      {/* Item Detection Card */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles size={18} className="text-violet-500" />
            <h2 className="font-bold text-lg text-gray-900">AI Analysis</h2>
            <span className="ml-auto text-xs bg-violet-100 text-violet-700 px-2 py-0.5 rounded-full font-medium">
              {analysis.confidenceScore}% confident
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Brand</p>
              <p className="font-bold text-gray-900 mt-0.5">{analysis.brand}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Type</p>
              <p className="font-bold text-gray-900 mt-0.5 flex items-center gap-1">
                <Shirt size={14} className="text-gray-400" />
                {analysis.itemType}
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Style</p>
              <p className="font-bold text-gray-900 mt-0.5">{analysis.style}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Condition</p>
              <p className="font-bold text-gray-900 mt-0.5 capitalize">{analysis.condition}</p>
            </div>
          </div>

          {/* Price Range */}
          <div className="mt-4 bg-gradient-to-r from-violet-50 to-fuchsia-50 rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-violet-500 font-medium uppercase tracking-wider flex items-center gap-1">
                <TrendingUp size={12} />
                Estimated Resale Value
              </p>
              <p className="text-2xl font-black text-gray-900 mt-1">
                ${analysis.estimatedPriceRange.low}
                <span className="text-gray-400 mx-1">–</span>
                ${analysis.estimatedPriceRange.high}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Worth It Score */}
      <WorthItScore score={analysis.worthItScore} reason={analysis.worthItReason} />

      {/* Platform Suggestions */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
          Best Platforms to Sell
        </h3>
        <div className="space-y-2">
          {analysis.platforms.map((platform, i) => (
            <PlatformCard key={platform.name} platform={platform} rank={i + 1} />
          ))}
        </div>
      </div>

      {/* Generated Listing */}
      <ListingPreview listing={analysis.listing} />

      {/* Analyze another */}
      <button
        onClick={onReset}
        className="w-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white font-semibold py-3.5 rounded-xl transition-all active:scale-[0.98]"
      >
        Analyze Another Item
      </button>
    </div>
  );
}
