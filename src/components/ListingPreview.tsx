"use client";

import { useState } from "react";
import { Copy, Check, Tag, DollarSign, FileText } from "lucide-react";
import { GeneratedListing } from "@/types";

interface ListingPreviewProps {
  listing: GeneratedListing;
}

export default function ListingPreview({ listing }: ListingPreviewProps) {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(field);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(field);
      setTimeout(() => setCopied(null), 2000);
    }
  };

  const copyAll = () => {
    const fullListing = `${listing.title}\n\n${listing.description}\n\nPrice: $${listing.suggestedPrice}\n\nTags: ${listing.tags.join(", ")}`;
    copyToClipboard(fullListing, "all");
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
      <div className="p-4 border-b border-gray-50 flex items-center justify-between">
        <h3 className="font-semibold text-gray-900 flex items-center gap-2">
          <FileText size={18} className="text-violet-500" />
          Auto-Generated Listing
        </h3>
        <button
          onClick={copyAll}
          className="flex items-center gap-1.5 bg-violet-600 hover:bg-violet-700 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
        >
          {copied === "all" ? (
            <>
              <Check size={14} /> Copied!
            </>
          ) : (
            <>
              <Copy size={14} /> Copy All
            </>
          )}
        </button>
      </div>

      <div className="p-4 space-y-4">
        {/* Title */}
        <div>
          <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">
            Title
          </label>
          <div className="flex items-start justify-between gap-2 mt-1">
            <p className="font-semibold text-gray-900">{listing.title}</p>
            <button
              onClick={() => copyToClipboard(listing.title, "title")}
              className="flex-shrink-0 text-gray-400 hover:text-violet-500 transition-colors"
            >
              {copied === "title" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
            </button>
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">
            Description
          </label>
          <div className="flex items-start justify-between gap-2 mt-1">
            <p className="text-sm text-gray-600 leading-relaxed">
              {listing.description}
            </p>
            <button
              onClick={() => copyToClipboard(listing.description, "desc")}
              className="flex-shrink-0 text-gray-400 hover:text-violet-500 transition-colors"
            >
              {copied === "desc" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
            </button>
          </div>
        </div>

        {/* Price */}
        <div>
          <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">
            Suggested Price
          </label>
          <p className="text-2xl font-black text-emerald-600 flex items-center gap-1 mt-1">
            <DollarSign size={20} />
            {listing.suggestedPrice}
          </p>
        </div>

        {/* Tags */}
        <div>
          <label className="text-xs font-medium text-gray-400 uppercase tracking-wider flex items-center gap-1">
            <Tag size={12} />
            Tags
          </label>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {listing.tags.map((tag) => (
              <span
                key={tag}
                className="bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full text-xs font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
