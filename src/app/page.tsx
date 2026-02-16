import { getProcessedData } from "@/lib/data";
import { NavHeader } from "./components/nav-header";
import { FireBackground } from "./components/fire-background";
import { OverallScore } from "./components/overall-score";
import { SubIndexGrid } from "./components/sub-index-grid";
import { DailySummary } from "./components/daily-summary";
import { DataSourcesBar } from "./components/data-sources-bar";
import { formatDate } from "@/lib/utils";

export default async function Home() {
  const data = await getProcessedData();

  return (
    <div className="relative min-h-screen">
      <FireBackground />
      <NavHeader />
      <main className="relative z-10 mx-auto max-w-6xl px-4 pb-12">
        <div className="py-4 text-center text-xs text-muted-foreground">
          Last updated: {formatDate(data.date)}
        </div>
        <OverallScore data={data.overall} />
        <SubIndexGrid indices={data.subIndices} />
        <DailySummary data={data.dailySummary} />
        <DataSourcesBar sources={data.dataSources} />
      </main>
    </div>
  );
}
