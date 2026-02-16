import type { OverallScore as OverallScoreType } from "@/lib/types";
import { CookedGauge } from "./cooked-gauge";
import { CookedLabel } from "./cooked-label";
import { scoreToBgColor, scoreToBarColor } from "@/lib/utils";

interface OverallScoreProps {
  data: OverallScoreType;
}

export function OverallScore({ data }: OverallScoreProps) {
  const glowColor = scoreToBarColor(data.score);

  return (
    <section className="relative flex flex-col items-center gap-6 py-12">
      {/* Large ambient glow */}
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full blur-[120px] opacity-15"
        style={{ backgroundColor: glowColor }}
      />

      <CookedGauge score={data.score} size={300} />

      <CookedLabel level={data.threatLevel} size="lg" />

      <div
        className="h-px w-16 opacity-40"
        style={{ background: `linear-gradient(to right, transparent, ${glowColor}, transparent)` }}
      />

      <p className="max-w-sm text-center text-base leading-relaxed text-muted-foreground">
        {data.headline}
      </p>
    </section>
  );
}
