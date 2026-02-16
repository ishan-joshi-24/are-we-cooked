import { promises as fs } from "fs";
import path from "path";
import { fetchHuggingFace } from "./fetchers/huggingface";
import { fetchGitHubTrending } from "./fetchers/github-trending";
import { fetchArxiv } from "./fetchers/arxiv";
import { fetchNewsRSS } from "./fetchers/news-rss";
import { fetchBenchmarks } from "./fetchers/benchmarks";
import { fetchMetaculus } from "./fetchers/metaculus";
import { fetchHNAIDensity } from "./fetchers/hn-ai-density";

const RAW_DIR = path.join(process.cwd(), "data", "raw");

interface FetchResult {
  name: string;
  success: boolean;
  itemCount: number;
  error?: string;
}

export async function fetchAllSources(): Promise<FetchResult[]> {
  await fs.mkdir(RAW_DIR, { recursive: true });

  const fetchers = [
    { name: "huggingface", file: "huggingface.json", fn: fetchHuggingFace },
    { name: "github-trending", file: "github-trending.json", fn: fetchGitHubTrending },
    { name: "arxiv", file: "arxiv.json", fn: fetchArxiv },
    { name: "news-rss", file: "news-rss.json", fn: fetchNewsRSS },
    { name: "benchmarks", file: "benchmarks.json", fn: fetchBenchmarks },
    { name: "metaculus", file: "metaculus.json", fn: fetchMetaculus },
    { name: "hn-ai-density", file: "hn-ai-density.json", fn: fetchHNAIDensity },
  ];

  const results = await Promise.allSettled(
    fetchers.map(async ({ name, file, fn }) => {
      console.log(`  Fetching ${name}...`);
      const data = await fn();
      const filePath = path.join(RAW_DIR, file);
      await fs.writeFile(filePath, JSON.stringify(data, null, 2));

      // Count items for status reporting
      const itemCount =
        "trendingModels" in data ? data.trendingModels.length :
        "repositories" in data ? data.repositories.length :
        "recentPapers" in data ? data.recentPapers.length :
        "articles" in data ? data.articles.length :
        "benchmarks" in data ? data.benchmarks.length :
        "questions" in data ? data.questions.length :
        "topAIStories" in data ? data.topAIStories.length :
        0;

      console.log(`  ✓ ${name}: ${itemCount} items`);
      return { name, success: true, itemCount } as FetchResult;
    })
  );

  return results.map((result, i) => {
    if (result.status === "fulfilled") {
      return result.value;
    }
    const name = fetchers[i].name;
    const error = result.reason instanceof Error ? result.reason.message : String(result.reason);
    console.error(`  ✗ ${name}: ${error}`);
    return { name, success: false, itemCount: 0, error };
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log("Fetching all data sources...\n");
  fetchAllSources()
    .then((results) => {
      console.log("\nResults:");
      results.forEach((r) => {
        console.log(`  ${r.success ? "✓" : "✗"} ${r.name}: ${r.itemCount} items${r.error ? ` (${r.error})` : ""}`);
      });
      const successCount = results.filter((r) => r.success).length;
      console.log(`\n${successCount}/${results.length} sources fetched successfully`);
    })
    .catch(console.error);
}
