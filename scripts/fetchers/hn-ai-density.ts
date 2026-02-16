import type { HNAIDensityData } from "../../src/lib/types";

const TOP_STORIES_URL = "https://hacker-news.firebaseio.com/v0/topstories.json";
const ITEM_URL = "https://hacker-news.firebaseio.com/v0/item";
const STORIES_TO_CHECK = 100;

const AI_KEYWORDS = [
  "ai", "llm", "gpt", "openai", "anthropic", "claude", "gemini",
  "machine learning", "deep learning", "neural net", "transformer",
  "chatbot", "copilot", "diffusion", "midjourney", "stable diffusion",
  "agi", "artificial intelligence", "large language model",
  "foundation model", "generative ai", "gen ai",
];

function isAIRelated(title: string): boolean {
  const lower = title.toLowerCase();
  return AI_KEYWORDS.some((kw) => {
    // Use word boundary-like matching to avoid false positives (e.g. "said" matching "ai")
    const regex = new RegExp(`\\b${kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
    return regex.test(lower);
  });
}

interface HNItem {
  id: number;
  title?: string;
  url?: string;
  score?: number;
  type?: string;
}

export async function fetchHNAIDensity(): Promise<HNAIDensityData> {
  // Fetch top story IDs
  const idsRes = await fetch(TOP_STORIES_URL, {
    signal: AbortSignal.timeout(10000),
  });
  if (!idsRes.ok) {
    throw new Error(`HN API error: ${idsRes.status}`);
  }
  const allIds: number[] = await idsRes.json();
  const topIds = allIds.slice(0, STORIES_TO_CHECK);

  // Fetch story details in parallel
  const storyResults = await Promise.allSettled(
    topIds.map(async (id) => {
      const res = await fetch(`${ITEM_URL}/${id}.json`, {
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) throw new Error(`HN item ${id}: ${res.status}`);
      return (await res.json()) as HNItem;
    })
  );

  const stories = storyResults
    .filter((r): r is PromiseFulfilledResult<HNItem> => r.status === "fulfilled")
    .map((r) => r.value)
    .filter((s) => s.title);

  const aiStories = stories.filter((s) => isAIRelated(s.title!));
  const totalChecked = stories.length;
  const aiStoryCount = aiStories.length;
  const aiPercentage = totalChecked > 0 ? Math.round((aiStoryCount / totalChecked) * 100) : 0;

  const topAIStories = aiStories
    .sort((a, b) => (b.score || 0) - (a.score || 0))
    .slice(0, 10)
    .map((s) => ({
      title: s.title!,
      url: s.url || `https://news.ycombinator.com/item?id=${s.id}`,
      score: s.score || 0,
    }));

  return {
    totalChecked,
    aiStoryCount,
    aiPercentage,
    topAIStories,
    fetchedAt: new Date().toISOString(),
  };
}

// Allow direct execution for testing
if (import.meta.url === `file://${process.argv[1]}`) {
  fetchHNAIDensity()
    .then((data) => {
      console.log(`HN AI Density: ${data.aiStoryCount}/${data.totalChecked} stories (${data.aiPercentage}%)`);
      data.topAIStories.forEach((s) => console.log(`  - [${s.score}] ${s.title}`));
    })
    .catch(console.error);
}
