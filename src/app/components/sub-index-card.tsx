import type { SubIndex } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CookedGauge } from "./cooked-gauge";
import { CookedLabel } from "./cooked-label";
import { ThreatMeter } from "./threat-meter";

interface SubIndexCardProps {
  index: SubIndex;
}

const SLUG_ICONS: Record<string, string> = {
  capability: "🧠",
  jobs: "💼",
  investment: "💰",
  content: "📝",
};

export function SubIndexCard({ index }: SubIndexCardProps) {
  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-sm font-medium">
          <span className="text-2xl">{SLUG_ICONS[index.slug]}</span>
          {index.name}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <CookedGauge score={index.score} size={140} />
        <ThreatMeter score={index.score} />
        <CookedLabel level={index.threatLevel} size="sm" />
        <div className="space-y-1">
          {index.keySignals.slice(0, 2).map((signal, i) => (
            <div key={i} className="flex items-start gap-1.5 text-xs text-muted-foreground">
              <span className="mt-0.5 text-orange-500">&#x2022;</span>
              <span>{signal}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
