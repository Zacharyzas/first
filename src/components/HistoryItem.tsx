"use client";

import { ClothingAnalysis } from "@/types";
import { Trash2, ChevronRight } from "lucide-react";

interface HistoryItemProps {
  item: ClothingAnalysis;
  onDelete: (id: string) => void;
  onSelect: (item: ClothingAnalysis) => void;
}

export default function HistoryItem({ item, onDelete, onSelect }: HistoryItemProps) {
  const date = new Date(item.createdAt);
  const formattedDate = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });

  const getScoreColor = (score: number) => {
    if (score >= 8) return "bg-emerald-100 text-emerald-700";
    if (score >= 6) return "bg-amber-100 text-amber-700";
    if (score >= 4) return "bg-orange-100 text-orange-700";
    return "bg-red-100 text-red-700";
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-sm transition-shadow">
      <div className="flex items-center gap-3 p-3">
        {/* Thumbnail placeholder */}
        <div className="w-14 h-14 bg-gradient-to-br from-violet-100 to-fuchsia-100 rounded-lg flex items-center justify-center flex-shrink-0">
          <span className="text-violet-500 font-bold text-xs">
            {item.brand.slice(0, 2).toUpperCase()}
          </span>
        </div>

        {/* Info */}
        <button
          onClick={() => onSelect(item)}
          className="flex-1 min-w-0 text-left"
        >
          <p className="font-semibold text-gray-900 truncate">
            {item.brand} {item.itemType}
          </p>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-sm text-gray-500">
              ${item.estimatedPriceRange.low}–${item.estimatedPriceRange.high}
            </span>
            <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${getScoreColor(item.worthItScore)}`}>
              {item.worthItScore}/10
            </span>
            <span className="text-xs text-gray-400">{formattedDate}</span>
          </div>
        </button>

        {/* Actions */}
        <div className="flex items-center gap-1">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(item.id);
            }}
            className="w-8 h-8 flex items-center justify-center text-gray-300 hover:text-red-500 transition-colors rounded-lg hover:bg-red-50"
          >
            <Trash2 size={16} />
          </button>
          <button
            onClick={() => onSelect(item)}
            className="w-8 h-8 flex items-center justify-center text-gray-300 hover:text-violet-500 transition-colors"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
