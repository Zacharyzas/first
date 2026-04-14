import { ClothingAnalysis } from "@/types";

const STORAGE_KEY = "fitflip_history";

export function getHistory(): ClothingAnalysis[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveToHistory(analysis: ClothingAnalysis): void {
  const history = getHistory();
  history.unshift(analysis);
  // Keep only last 50 items
  const trimmed = history.slice(0, 50);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
}

export function deleteFromHistory(id: string): void {
  const history = getHistory();
  const filtered = history.filter((item) => item.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}

export function clearHistory(): void {
  localStorage.removeItem(STORAGE_KEY);
}
