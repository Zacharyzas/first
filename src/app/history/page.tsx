"use client";

import { useState, useEffect } from "react";
import { ClothingAnalysis } from "@/types";
import { getHistory, deleteFromHistory, clearHistory } from "@/lib/storage";
import HistoryItem from "@/components/HistoryItem";
import AnalysisResult from "@/components/AnalysisResult";
import { Clock, Trash2, ArrowLeft, PackageOpen } from "lucide-react";

export default function HistoryPage() {
  const [items, setItems] = useState<ClothingAnalysis[]>([]);
  const [selected, setSelected] = useState<ClothingAnalysis | null>(null);

  useEffect(() => {
    setItems(getHistory());
  }, []);

  const handleDelete = (id: string) => {
    deleteFromHistory(id);
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearAll = () => {
    if (window.confirm("Clear all history? This cannot be undone.")) {
      clearHistory();
      setItems([]);
    }
  };

  if (selected) {
    return (
      <div className="space-y-4">
        <button
          onClick={() => setSelected(null)}
          className="flex items-center gap-1.5 text-gray-500 hover:text-gray-700 text-sm font-medium transition-colors"
        >
          <ArrowLeft size={16} />
          Back to history
        </button>
        <AnalysisResult analysis={selected} onReset={() => setSelected(null)} />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-gray-900 flex items-center gap-2">
            <Clock size={22} className="text-violet-500" />
            History
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {items.length} {items.length === 1 ? "item" : "items"} analyzed
          </p>
        </div>
        {items.length > 0 && (
          <button
            onClick={handleClearAll}
            className="flex items-center gap-1.5 text-sm text-red-500 hover:text-red-600 font-medium transition-colors"
          >
            <Trash2 size={14} />
            Clear all
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <PackageOpen size={28} className="text-gray-300" />
          </div>
          <p className="font-semibold text-gray-400">No items yet</p>
          <p className="text-sm text-gray-300 mt-1">
            Upload a photo to get started
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {items.map((item) => (
            <HistoryItem
              key={item.id}
              item={item}
              onDelete={handleDelete}
              onSelect={setSelected}
            />
          ))}
        </div>
      )}
    </div>
  );
}
