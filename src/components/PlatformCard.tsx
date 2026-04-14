"use client";

import { ExternalLink } from "lucide-react";
import { PlatformSuggestion } from "@/types";

const PLATFORM_COLORS: Record<string, string> = {
  Grailed: "from-gray-800 to-gray-900",
  Depop: "from-red-500 to-red-600",
  Poshmark: "from-pink-500 to-rose-500",
  eBay: "from-blue-500 to-blue-600",
  StockX: "from-emerald-600 to-emerald-700",
};

interface PlatformCardProps {
  platform: PlatformSuggestion;
  rank: number;
}

export default function PlatformCard({ platform, rank }: PlatformCardProps) {
  const gradient = PLATFORM_COLORS[platform.name] || "from-violet-500 to-fuchsia-500";

  return (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
      <div className="flex items-start gap-3 p-4">
        <div
          className={`w-10 h-10 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center flex-shrink-0`}
        >
          <span className="text-white font-bold text-xs">
            #{rank}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h4 className="font-semibold text-gray-900">{platform.name}</h4>
            <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
              {platform.bestFor}
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-1">{platform.reason}</p>
          <div className="flex items-center justify-between mt-2">
            <span className="text-xs text-gray-400">
              Fees: {platform.estimatedFees}
            </span>
            <a
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs text-violet-600 hover:text-violet-700 font-medium"
            >
              Visit <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
