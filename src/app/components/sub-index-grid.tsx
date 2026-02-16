import type { SubIndex } from "@/lib/types";
import { SubIndexCard } from "./sub-index-card";

interface SubIndexGridProps {
  indices: SubIndex[];
}

export function SubIndexGrid({ indices }: SubIndexGridProps) {
  return (
    <section className="py-6">
      <h2 className="mb-4 text-sm font-medium uppercase tracking-widest text-muted-foreground">
        Sub-Indices
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {indices.map((index) => (
          <SubIndexCard key={index.slug} index={index} />
        ))}
      </div>
    </section>
  );
}
