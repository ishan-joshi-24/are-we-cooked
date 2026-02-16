import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { ThreatLevel } from "./types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function scoreToColor(score: number): string {
  if (score < 20) return "text-green-400";
  if (score < 40) return "text-yellow-400";
  if (score < 60) return "text-orange-400";
  if (score < 80) return "text-orange-500";
  return "text-red-500";
}

export function scoreToGradient(score: number): string {
  if (score < 20) return "from-green-500 to-green-400";
  if (score < 40) return "from-yellow-500 to-yellow-400";
  if (score < 60) return "from-orange-500 to-orange-400";
  if (score < 80) return "from-orange-600 to-red-500";
  return "from-red-600 to-red-500";
}

export function scoreToBgColor(score: number): string {
  if (score < 20) return "bg-green-500/10";
  if (score < 40) return "bg-yellow-500/10";
  if (score < 60) return "bg-orange-500/10";
  if (score < 80) return "bg-orange-600/10";
  return "bg-red-500/10";
}

export function scoreToBarColor(score: number): string {
  if (score < 20) return "#22c55e";
  if (score < 40) return "#eab308";
  if (score < 60) return "#f97316";
  if (score < 80) return "#ea580c";
  return "#ef4444";
}

export function threatLevelLabel(level: ThreatLevel): string {
  switch (level) {
    case "CHILL": return "Chill";
    case "WARMING": return "Warming Up";
    case "TOASTY": return "Getting Toasty";
    case "CRISPY": return "Crispy";
    case "FULLY_COOKED": return "Fully Cooked";
  }
}

export function threatLevelEmoji(level: ThreatLevel): string {
  switch (level) {
    case "CHILL": return "❄️";
    case "WARMING": return "🌡️";
    case "TOASTY": return "🔥";
    case "CRISPY": return "🍳";
    case "FULLY_COOKED": return "💀";
  }
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatRelativeTime(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  if (diffHours < 1) return "just now";
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return "yesterday";
  return `${diffDays}d ago`;
}

export function scoreToThreatLevel(score: number): ThreatLevel {
  if (score < 20) return "CHILL";
  if (score < 40) return "WARMING";
  if (score < 60) return "TOASTY";
  if (score < 80) return "CRISPY";
  return "FULLY_COOKED";
}
