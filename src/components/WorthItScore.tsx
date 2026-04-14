"use client";

interface WorthItScoreProps {
  score: number;
  reason: string;
}

export default function WorthItScore({ score, reason }: WorthItScoreProps) {
  const getColor = () => {
    if (score >= 8) return { bg: "bg-emerald-50", text: "text-emerald-600", ring: "ring-emerald-200", bar: "bg-emerald-500" };
    if (score >= 6) return { bg: "bg-amber-50", text: "text-amber-600", ring: "ring-amber-200", bar: "bg-amber-500" };
    if (score >= 4) return { bg: "bg-orange-50", text: "text-orange-600", ring: "ring-orange-200", bar: "bg-orange-500" };
    return { bg: "bg-red-50", text: "text-red-600", ring: "ring-red-200", bar: "bg-red-500" };
  };

  const getLabel = () => {
    if (score >= 8) return "Definitely sell!";
    if (score >= 6) return "Worth selling";
    if (score >= 4) return "Maybe worth it";
    return "Not worth it";
  };

  const colors = getColor();

  return (
    <div className={`${colors.bg} rounded-2xl p-5 ring-1 ${colors.ring}`}>
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="font-semibold text-gray-900">Worth Selling?</h3>
          <p className={`text-sm font-bold ${colors.text}`}>{getLabel()}</p>
        </div>
        <div
          className={`w-14 h-14 rounded-xl ${colors.bg} ring-2 ${colors.ring} flex items-center justify-center`}
        >
          <span className={`text-2xl font-black ${colors.text}`}>{score}</span>
          <span className={`text-xs ${colors.text} opacity-60`}>/10</span>
        </div>
      </div>
      {/* Score bar */}
      <div className="w-full h-2 bg-white/80 rounded-full overflow-hidden mb-3">
        <div
          className={`h-full ${colors.bar} rounded-full transition-all duration-1000 ease-out`}
          style={{ width: `${score * 10}%` }}
        />
      </div>
      <p className="text-sm text-gray-600">{reason}</p>
    </div>
  );
}
