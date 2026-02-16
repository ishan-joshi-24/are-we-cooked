import Parser from "rss-parser";
import type { NewsRSSData } from "../../src/lib/types";

const RSS_FEEDS = [
  { name: "TechCrunch AI", url: "https://techcrunch.com/category/artificial-intelligence/feed/" },
  { name: "VentureBeat AI", url: "https://venturebeat.com/category/ai/feed/" },
  { name: "The Verge AI", url: "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml" },
  { name: "Ars Technica AI", url: "https://feeds.arstechnica.com/arstechnica/features" },
];

export async function fetchNewsRSS(): Promise<NewsRSSData> {
  const parser = new Parser({
    timeout: 10000,
  });

  const results = await Promise.allSettled(
    RSS_FEEDS.map(async (feed) => {
      const parsed = await parser.parseURL(feed.url);
      return (parsed.items || []).slice(0, 15).map((item) => ({
        title: item.title || "",
        link: item.link || "",
        source: feed.name,
        publishedAt: item.pubDate || item.isoDate || "",
        snippet: (item.contentSnippet || item.content || "").slice(0, 200),
      }));
    })
  );

  const articles = results
    .filter((r): r is PromiseFulfilledResult<NewsRSSData["articles"]> => r.status === "fulfilled")
    .flatMap((r) => r.value)
    // Filter for AI-related articles
    .filter((a) => {
      const text = `${a.title} ${a.snippet}`.toLowerCase();
      return (
        text.includes("ai") ||
        text.includes("artificial intelligence") ||
        text.includes("machine learning") ||
        text.includes("llm") ||
        text.includes("chatgpt") ||
        text.includes("openai") ||
        text.includes("anthropic") ||
        text.includes("claude") ||
        text.includes("gpt")
      );
    })
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 50);

  return {
    articles,
    fetchedAt: new Date().toISOString(),
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  fetchNewsRSS()
    .then((data) => {
      console.log(`Fetched ${data.articles.length} AI news articles`);
      data.articles.slice(0, 5).forEach((a) => console.log(`  - [${a.source}] ${a.title}`));
    })
    .catch(console.error);
}
