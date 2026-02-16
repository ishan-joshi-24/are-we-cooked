import type { ThreatLevel } from "@/lib/types";
import { threatLevelLabel, threatLevelEmoji, scoreToColor } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface CookedLabelProps {
  level: ThreatLevel;
  className?: string;
  showEmoji?: boolean;
  size?: "sm" | "md" | "lg";
}

export function CookedLabel({
  level,
  className,
  showEmoji = true,
  size = "md",
}: CookedLabelProps) {
  const sizeClasses = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-xl font-bold",
  };

  const score =
    level === "CHILL"
      ? 10
      : level === "WARMING"
        ? 30
        : level === "TOASTY"
          ? 50
          : level === "CRISPY"
            ? 70
            : 90;

  return (
    <span
      className={cn(
        "font-semibold uppercase tracking-wider",
        scoreToColor(score),
        sizeClasses[size],
        className
      )}
    >
      {showEmoji && <span className={cn("mr-1.5", size === "lg" ? "text-3xl" : size === "md" ? "text-xl" : "text-lg")}>{threatLevelEmoji(level)}</span>}
      {threatLevelLabel(level)}
    </span>
  );
}
