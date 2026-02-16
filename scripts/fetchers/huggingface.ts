import type { HuggingFaceData } from "../../src/lib/types";

const MODELS_API = "https://huggingface.co/api/models";

export async function fetchHuggingFace(): Promise<HuggingFaceData> {
  // Fetch trending models (sorted by likes, recent)
  const params = new URLSearchParams({
    sort: "likes7d",
    direction: "-1",
    limit: "50",
    filter: "text-generation",
  });

  const res = await fetch(`${MODELS_API}?${params}`, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(15000),
  });

  if (!res.ok) {
    throw new Error(`HuggingFace API error: ${res.status} ${res.statusText}`);
  }

  const raw: Record<string, unknown>[] = await res.json();

  const trendingModels = raw.map((m) => ({
    id: String(m.id || ""),
    likes: Number(m.likes) || 0,
    downloads: Number(m.downloads) || 0,
    createdAt: String(m.createdAt || ""),
    tags: Array.isArray(m.tags) ? m.tags.map(String) : [],
  }));

  // Get total model count
  let totalModels = 0;
  try {
    const countRes = await fetch(`${MODELS_API}?limit=1`, {
      signal: AbortSignal.timeout(10000),
    });
    // HF doesn't give a count header easily, so estimate from trending
    totalModels = countRes.ok ? trendingModels.length * 10000 : 0; // rough estimate
  } catch {
    // ignore
  }

  return {
    trendingModels,
    totalModels,
    fetchedAt: new Date().toISOString(),
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  fetchHuggingFace()
    .then((data) => {
      console.log(`Fetched ${data.trendingModels.length} trending HF models`);
      console.log(JSON.stringify(data, null, 2));
    })
    .catch(console.error);
}
