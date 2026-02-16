import type { ThreatLevel } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ThreatMeterProps {
  score: number;
  className?: string;
}

const SEGMENTS: { level: ThreatLevel; label: string; min: number; max: number; color: string }[] = [
  { level: "CHILL", label: "Chill", min: 0, max: 20, color: "bg-green-500" },
  { level: "WARMING", label: "Warming", min: 20, max: 40, color: "bg-yellow-500" },
  { level: "TOASTY", label: "Toasty", min: 40, max: 60, color: "bg-orange-500" },
  { level: "CRISPY", label: "Crispy", min: 60, max: 80, color: "bg-orange-600" },
  { level: "FULLY_COOKED", label: "Cooked", min: 80, max: 100, color: "bg-red-500" },
];

export function ThreatMeter({ score, className }: ThreatMeterProps) {
  const markerPosition = Math.min(Math.max(score, 0), 100);

  return (
    <div className={cn("w-full", className)}>
      <div className="relative">
        {/* Segments */}
        <div className="flex h-3 overflow-hidden rounded-full">
          {SEGMENTS.map((seg) => (
            <div
              key={seg.level}
              className={cn("flex-1", seg.color, "opacity-60")}
            />
          ))}
        </div>
        {/* Marker */}
        <div
          className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${markerPosition}%` }}
        >
          <div className="h-5 w-2 rounded-full bg-white shadow-lg shadow-white/20" />
        </div>
      </div>
      {/* Labels */}
      <div className="mt-1.5 flex justify-between text-[10px] text-muted-foreground">
        {SEGMENTS.map((seg) => (
          <span key={seg.level} className="flex-1 text-center">
            {seg.label}
          </span>
        ))}
      </div>
    </div>
  );
}
