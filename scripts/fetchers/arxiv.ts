import { XMLParser } from "fast-xml-parser";
import type { ArxivData } from "../../src/lib/types";

const ARXIV_API = "https://export.arxiv.org/api/query";

export async function fetchArxiv(): Promise<ArxivData> {
  const params = new URLSearchParams({
    search_query: "cat:cs.AI OR cat:cs.CL OR cat:cs.LG",
    start: "0",
    max_results: "100",
    sortBy: "submittedDate",
    sortOrder: "descending",
  });

  const res = await fetch(`${ARXIV_API}?${params}`, {
    signal: AbortSignal.timeout(20000),
  });

  if (!res.ok) {
    throw new Error(`ArXiv API error: ${res.status} ${res.statusText}`);
  }

  const xml = await res.text();
  const parser = new XMLParser({
    ignoreAttributes: false,
    isArray: (name) => name === "entry" || name === "author" || name === "category",
  });
  const parsed = parser.parse(xml);

  const feed = parsed.feed || parsed;
  const entries: Record<string, unknown>[] = feed.entry || [];
  const totalResults = Number(feed["opensearch:totalResults"]) || entries.length;

  const recentPapers = entries.map((e) => {
    const authors: { name: string }[] = (e.author as { name: string }[]) || [];
    const categories: { "@_term": string }[] = (e.category as { "@_term": string }[]) || [];

    return {
      title: String(e.title || "").replace(/\s+/g, " ").trim(),
      authors: authors.map((a) => String(a.name || "")).slice(0, 5),
      summary: String(e.summary || "").replace(/\s+/g, " ").trim().slice(0, 500),
      published: String(e.published || ""),
      categories: categories.map((c) => String(c["@_term"] || "")),
    };
  });

  return {
    recentPapers,
    totalResults,
    fetchedAt: new Date().toISOString(),
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  fetchArxiv()
    .then((data) => {
      console.log(`Fetched ${data.recentPapers.length} ArXiv papers (total: ${data.totalResults})`);
      console.log(JSON.stringify(data.recentPapers.slice(0, 3), null, 2));
    })
    .catch(console.error);
}
