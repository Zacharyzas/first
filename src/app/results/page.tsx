"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ClothingAnalysis } from "@/types";
import { getHistory } from "@/lib/storage";
import AnalysisResult from "@/components/AnalysisResult";

export default function ResultsPage() {
  const router = useRouter();
  const [analysis, setAnalysis] = useState<ClothingAnalysis | null>(null);

  useEffect(() => {
    // Show the most recent analysis
    const history = getHistory();
    if (history.length > 0) {
      setAnalysis(history[0]);
    }
  }, []);

  if (!analysis) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-400">No analysis found.</p>
        <button
          onClick={() => router.push("/")}
          className="mt-4 bg-violet-600 text-white px-4 py-2 rounded-lg text-sm font-medium"
        >
          Upload an item
        </button>
      </div>
    );
  }

  return (
    <AnalysisResult analysis={analysis} onReset={() => router.push("/")} />
  );
}
