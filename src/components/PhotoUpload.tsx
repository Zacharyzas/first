"use client";

import { useCallback, useState } from "react";
import { Upload, Camera, X, Loader2 } from "lucide-react";
import { AnalysisStatus } from "@/types";

interface PhotoUploadProps {
  onUpload: (file: File) => void;
  status: AnalysisStatus;
}

export default function PhotoUpload({ onUpload, status }: PhotoUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) return;
      const url = URL.createObjectURL(file);
      setPreview(url);
      onUpload(file);
    },
    [onUpload]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragActive(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const clearPreview = () => {
    setPreview(null);
  };

  const isLoading = status === "uploading" || status === "analyzing";

  return (
    <div className="w-full">
      {preview ? (
        <div className="relative rounded-2xl overflow-hidden bg-gray-100 aspect-square max-w-sm mx-auto">
          <img
            src={preview}
            alt="Upload preview"
            className="w-full h-full object-cover"
          />
          {isLoading && (
            <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center gap-3">
              <div className="relative">
                <Loader2 className="w-12 h-12 text-white animate-spin" />
              </div>
              <div className="text-white text-center">
                <p className="font-semibold text-lg">
                  {status === "uploading" ? "Uploading..." : "Analyzing with AI..."}
                </p>
                <p className="text-white/70 text-sm mt-1">
                  Detecting brand, condition & value
                </p>
              </div>
              {/* Animated progress bar */}
              <div className="w-48 h-1.5 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-violet-400 to-fuchsia-400 rounded-full animate-progress" />
              </div>
            </div>
          )}
          {!isLoading && (
            <button
              onClick={clearPreview}
              className="absolute top-3 right-3 w-8 h-8 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          )}
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer aspect-square max-w-sm mx-auto flex flex-col items-center justify-center ${
            dragActive
              ? "border-violet-500 bg-violet-50"
              : "border-gray-200 hover:border-violet-300 hover:bg-violet-50/50"
          }`}
        >
          <input
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <div className="w-16 h-16 bg-gradient-to-br from-violet-100 to-fuchsia-100 rounded-2xl flex items-center justify-center mb-4">
            <Upload className="w-8 h-8 text-violet-500" />
          </div>
          <p className="font-semibold text-gray-800 text-lg">
            Drop your photo here
          </p>
          <p className="text-gray-500 text-sm mt-1">or tap to take a photo</p>
          <div className="flex items-center gap-2 mt-4">
            <div className="flex items-center gap-1.5 bg-violet-100 text-violet-700 px-3 py-1.5 rounded-full text-xs font-medium">
              <Camera size={14} />
              Camera
            </div>
            <div className="flex items-center gap-1.5 bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full text-xs font-medium">
              <Upload size={14} />
              Gallery
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
