import type { DailySummary as DailySummaryType } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import { Radio } from "lucide-react";

interface DailySummaryProps {
  data: DailySummaryType;
}

export function DailySummary({ data }: DailySummaryProps) {
  return (
    <section className="py-6">
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm font-medium">
            <Radio className="h-4 w-4 text-red-500" />
            <span>Field Report</span>
            <span className="text-muted-foreground">
              &mdash; {formatDate(data.date)}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {/* Narrative */}
          <div className="prose prose-sm prose-invert max-w-none">
            {data.narrative.split("\n\n").slice(0, 3).map((paragraph, i) => {
              if (paragraph.startsWith("## ")) {
                return (
                  <h3
                    key={i}
                    className="mb-1 text-sm font-bold text-foreground"
                  >
                    {paragraph.replace("## ", "")}
                  </h3>
                );
              }
              // Handle bold text
              const parts = paragraph.split(/(\*\*.*?\*\*)/g);
              return (
                <p
                  key={i}
                  className="text-xs leading-relaxed text-muted-foreground"
                >
                  {parts.map((part, j) =>
                    part.startsWith("**") && part.endsWith("**") ? (
                      <strong key={j} className="text-foreground">
                        {part.slice(2, -2)}
                      </strong>
                    ) : (
                      <span key={j}>{part}</span>
                    )
                  )}
                </p>
              );
            })}
          </div>

          {/* Top Signals */}
          <div className="border-t border-border/50 pt-3">
            <h4 className="mb-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Top Signals
            </h4>
            <ul className="space-y-1">
              {data.topSignals.slice(0, 3).map((signal, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-xs text-muted-foreground"
                >
                  <span className="mt-0.5 text-orange-500">&#x25B8;</span>
                  <span>{signal}</span>
                </li>
              ))}
            </ul>
          </div>

        </CardContent>
      </Card>
    </section>
  );
}
