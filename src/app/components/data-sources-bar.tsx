import type { DataSourceStatus } from "@/lib/types";
import { cn } from "@/lib/utils";
import { CheckCircle2, AlertCircle, Clock } from "lucide-react";

interface DataSourcesBarProps {
  sources: DataSourceStatus[];
}

export function DataSourcesBar({ sources }: DataSourcesBarProps) {
  return (
    <section className="border-t border-border/50 py-6">
      <h2 className="mb-3 text-xs font-medium uppercase tracking-widest text-muted-foreground">
        Data Sources
      </h2>
      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3">
        {sources.map((source) => {
          const StatusIcon =
            source.status === "fresh"
              ? CheckCircle2
              : source.status === "stale"
                ? Clock
                : AlertCircle;
          const statusColor =
            source.status === "fresh"
              ? "text-green-500"
              : source.status === "stale"
                ? "text-yellow-500"
                : "text-red-500";

          return (
            <div
              key={source.slug}
              className="flex items-center gap-1.5 rounded-full bg-secondary/50 px-2.5 py-1.5 sm:px-3"
            >
              <StatusIcon className={cn("h-3 w-3", statusColor)} />
              <span className="text-xs font-medium">{source.name}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
