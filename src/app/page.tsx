"use client";

import { useState, useCallback } from "react";
import PhotoUpload from "@/components/PhotoUpload";
import AnalysisResult from "@/components/AnalysisResult";
import { ClothingAnalysis, AnalysisStatus } from "@/types";
import { saveToHistory } from "@/lib/storage";
import { Sparkles, TrendingUp, Zap } from "lucide-react";

export default function HomePage() {
  const [status, setStatus] = useState<AnalysisStatus>("idle");
  const [analysis, setAnalysis] = useState<ClothingAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = useCallback(async (file: File) => {
    setStatus("uploading");
    setError(null);

    try {
      const formData = new FormData();
      formData.append("image", file);

      setStatus("analyzing");

      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Analysis failed");
      }

      const result: ClothingAnalysis = await response.json();
      setAnalysis(result);
      saveToHistory(result);
      setStatus("complete");
    } catch {
      setError("Something went wrong. Please try again.");
      setStatus("error");
    }
  }, []);

  const handleReset = () => {
    setStatus("idle");
    setAnalysis(null);
    setError(null);
  };

  return (
    <div className="space-y-6">
      {status === "complete" && analysis ? (
        <AnalysisResult analysis={analysis} onReset={handleReset} />
      ) : (
        <>
          {/* Hero */}
          <div className="text-center pt-2">
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">
              Flip your fits
            </h1>
            <p className="text-gray-500 mt-1">
              Snap a photo. Get instant resale insights.
            </p>
          </div>

          {/* Upload */}
          <PhotoUpload onUpload={handleUpload} status={status} />

          {/* Error */}
          {error && (
            <div className="bg-red-50 text-red-700 text-sm p-3 rounded-xl text-center">
              {error}
            </div>
          )}

          {/* Feature pills */}
          <div className="grid grid-cols-3 gap-2 pt-2">
            <div className="bg-white rounded-xl p-3 text-center border border-gray-100">
              <div className="w-8 h-8 bg-violet-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Sparkles size={16} className="text-violet-500" />
              </div>
              <p className="text-xs font-semibold text-gray-700">AI Detection</p>
              <p className="text-xs text-gray-400 mt-0.5">Brand & style</p>
            </div>
            <div className="bg-white rounded-xl p-3 text-center border border-gray-100">
              <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                <TrendingUp size={16} className="text-emerald-500" />
              </div>
              <p className="text-xs font-semibold text-gray-700">Price Check</p>
              <p className="text-xs text-gray-400 mt-0.5">Resale value</p>
            </div>
            <div className="bg-white rounded-xl p-3 text-center border border-gray-100">
              <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Zap size={16} className="text-amber-500" />
              </div>
              <p className="text-xs font-semibold text-gray-700">Auto Listing</p>
              <p className="text-xs text-gray-400 mt-0.5">Ready to post</p>
            </div>
          </div>

          {/* How it works */}
          <div className="pt-4">
            <h2 className="font-bold text-gray-900 text-sm uppercase tracking-wider mb-3">
              How it works
            </h2>
            <div className="space-y-3">
              {[
                {
                  step: "1",
                  title: "Upload a photo",
                  desc: "Take a pic or upload from your gallery",
                },
                {
                  step: "2",
                  title: "AI analyzes it",
                  desc: "We detect the brand, condition, and value",
                },
                {
                  step: "3",
                  title: "Get your listing",
                  desc: "Copy and paste to your favorite marketplace",
                },
              ].map(({ step, title, desc }) => (
                <div key={step} className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">{step}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">{title}</p>
                    <p className="text-xs text-gray-400">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
