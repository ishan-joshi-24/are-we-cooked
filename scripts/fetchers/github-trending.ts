import type { GitHubTrendingData } from "../../src/lib/types";

const SEARCH_API = "https://api.github.com/search/repositories";

export async function fetchGitHubTrending(): Promise<GitHubTrendingData> {
  // Search for AI-related repos created or updated recently, sorted by stars
  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0];

  const query = `topic:artificial-intelligence OR topic:llm OR topic:machine-learning pushed:>${weekAgo}`;
  const params = new URLSearchParams({
    q: query,
    sort: "stars",
    order: "desc",
    per_page: "30",
  });

  const res = await fetch(`${SEARCH_API}?${params}`, {
    headers: {
      Accept: "application/vnd.github.v3+json",
      "User-Agent": "are-we-cooked-bot",
    },
    signal: AbortSignal.timeout(15000),
  });

  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status} ${res.statusText}`);
  }

  const raw = await res.json();

  const repositories = ((raw.items as Record<string, unknown>[]) || []).map((r) => ({
    fullName: String(r.full_name || ""),
    description: String(r.description || ""),
    stars: Number(r.stargazers_count) || 0,
    language: String(r.language || ""),
    createdAt: String(r.created_at || ""),
    updatedAt: String(r.updated_at || ""),
    topics: Array.isArray(r.topics) ? r.topics.map(String) : [],
  }));

  return {
    repositories,
    fetchedAt: new Date().toISOString(),
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  fetchGitHubTrending()
    .then((data) => {
      console.log(`Fetched ${data.repositories.length} trending AI repos`);
      console.log(JSON.stringify(data, null, 2));
    })
    .catch(console.error);
}
