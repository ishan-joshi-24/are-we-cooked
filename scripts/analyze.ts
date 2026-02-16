import Anthropic from "@anthropic-ai/sdk";
import { promises as fs } from "fs";
import path from "path";
import type { ProcessedData, ProfessionsData, DataSourceStatus } from "../src/lib/types";
import { PROFESSIONS } from "../config/professions";

const client = new Anthropic();
const RAW_DIR = path.join(process.cwd(), "data", "raw");

async function loadRawData(): Promise<Record<string, unknown>> {
  // Automated sources — warn if missing
  const automatedFiles = [
    "huggingface.json",
    "github-trending.json",
    "arxiv.json",
    "news-rss.json",
    "benchmarks.json",
    "metaculus.json",
    "hn-ai-density.json",
  ];

  // Manual sources — silently skip if missing
  const manualFiles = [
    "karpathy-tweets.json",
    "inference-cost.json",
  ];

  const data: Record<string, unknown> = {};
  for (const file of automatedFiles) {
    try {
      const content = await fs.readFile(path.join(RAW_DIR, file), "utf-8");
      data[file.replace(".json", "")] = JSON.parse(content);
    } catch {
      console.warn(`  Warning: Could not load ${file}`);
      data[file.replace(".json", "")] = null;
    }
  }
  for (const file of manualFiles) {
    try {
      const content = await fs.readFile(path.join(RAW_DIR, file), "utf-8");
      data[file.replace(".json", "")] = JSON.parse(content);
    } catch {
      // Manual sources are optional — no warning
      data[file.replace(".json", "")] = null;
    }
  }
  return data;
}

function truncateForContext(data: Record<string, unknown>): string {
  // Truncate raw data to fit within context limits while keeping signal
  const serialized = JSON.stringify(data, null, 1);
  if (serialized.length > 80000) {
    return serialized.slice(0, 80000) + "\n... [truncated]";
  }
  return serialized;
}

export async function analyzeSubIndices(
  rawData: Record<string, unknown>,
  previousData: ProcessedData | null
): Promise<ProcessedData> {
  const today = new Date().toISOString().split("T")[0];
  const dataContext = truncateForContext(rawData);

  const previousContext = previousData
    ? `\nYesterday's scores for reference:\n- Overall: ${previousData.overall.score}\n- Capability: ${previousData.subIndices.find(s => s.slug === "capability")?.score ?? "N/A"}\n- Jobs: ${previousData.subIndices.find(s => s.slug === "jobs")?.score ?? "N/A"}\n- Investment: ${previousData.subIndices.find(s => s.slug === "investment")?.score ?? "N/A"}\n- Content: ${previousData.subIndices.find(s => s.slug === "content")?.score ?? "N/A"}\n`
    : "\nNo previous data available (first run).\n";

  const prompt = `You are the "Cooked Index Analyst" for the "Are We Cooked?" dashboard — a daily tracker of AI progress and its impact on humanity.

Today's date: ${today}
${previousContext}

Below is today's raw data from our sources:
- HuggingFace: Trending AI models and community activity
- GitHub Trending: Trending AI repositories
- ArXiv: Recent AI research papers
- News RSS: AI headlines from tech publications
- Benchmarks: Latest AI benchmark scores
- Metaculus: AGI timeline community predictions (feeds → Capability Cooked)
- HN AI Density: Percentage of AI stories on Hacker News front page (feeds → Content Cooked)
- Karpathy Tweets: Recent tweets from Andrej Karpathy — expert sentiment (feeds → Capability Cooked) [may be absent]
- Inference Cost: Current AI model pricing from major providers (feeds → Investment + Jobs Cooked) [may be absent]

Sources marked [may be absent] are manually collected and may not be present in every run. Use them when available.

<raw_data>
${dataContext}
</raw_data>

Analyze this data and produce scores for 4 sub-indices plus an overall composite. Each score is 0-100 where:
- 0-19: CHILL (AI is progressing normally, no concerning signals)
- 20-39: WARMING (Notable acceleration, early disruption signals)
- 40-59: TOASTY (Significant disruption underway, widespread impact beginning)
- 60-79: CRISPY (Major disruption, rapid displacement, capability breakthroughs)
- 80-100: FULLY_COOKED (Transformative change, massive displacement, near-AGI capabilities)

Be realistic and data-driven. Don't inflate scores for drama. Base scores on actual signals in the data.
Scores should generally stay within ±5 of yesterday's scores unless there's a genuine major development.

Respond with ONLY valid JSON matching this exact structure (no markdown, no explanation outside JSON):

{
  "overall": {
    "score": <number>,
    "change": <number from yesterday>,
    "threatLevel": "<CHILL|WARMING|TOASTY|CRISPY|FULLY_COOKED>",
    "headline": "<one-line summary of today's AI landscape>"
  },
  "subIndices": [
    {
      "name": "Capability Cooked",
      "slug": "capability",
      "score": <number>,
      "change": <number>,
      "threatLevel": "<level>",
      "reasoning": "<2-3 sentences based on benchmark data, model releases, capability jumps>",
      "keySignals": ["<signal 1>", "<signal 2>", "<signal 3>", "<signal 4>"]
    },
    {
      "name": "Jobs Cooked",
      "slug": "jobs",
      "score": <number>,
      "change": <number>,
      "threatLevel": "<level>",
      "reasoning": "<2-3 sentences about job displacement signals, hiring trends, automation>",
      "keySignals": ["<signal 1>", "<signal 2>", "<signal 3>", "<signal 4>"]
    },
    {
      "name": "Investment Cooked",
      "slug": "investment",
      "score": <number>,
      "change": <number>,
      "threatLevel": "<level>",
      "reasoning": "<2-3 sentences about AI funding, compute growth, enterprise adoption>",
      "keySignals": ["<signal 1>", "<signal 2>", "<signal 3>", "<signal 4>"]
    },
    {
      "name": "Content Cooked",
      "slug": "content",
      "score": <number>,
      "change": <number>,
      "threatLevel": "<level>",
      "reasoning": "<2-3 sentences about AI-generated content prevalence, tools, papers>",
      "keySignals": ["<signal 1>", "<signal 2>", "<signal 3>", "<signal 4>"]
    }
  ],
  "dailySummary": {
    "narrative": "<4-6 paragraphs as a 'field report'. Use markdown bold for emphasis. Start with '## Field Report — <date>'. Be engaging, slightly irreverent, use the 'cooked' metaphor naturally. Reference specific data points from the raw data.>",
    "topSignals": ["<top signal 1>", "<top signal 2>", "<top signal 3>", "<top signal 4>", "<top signal 5>"],
    "outlook": "<2-3 sentences about what to watch for next>"
  }
}`;

  console.log("  Calling Claude for sub-index analysis...");

  const response = await client.messages.create({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 4096,
    messages: [{ role: "user", content: prompt }],
  });

  const text = response.content[0].type === "text" ? response.content[0].text : "";
  // Extract JSON from response (handle potential markdown wrapping)
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("Failed to parse Claude response as JSON");
  }

  const analysis = JSON.parse(jsonMatch[0]);

  // Build data source status — include all sources that have data
  const allSourceSlugs = [
    "huggingface", "github-trending", "arxiv", "news-rss", "benchmarks",
    "metaculus", "hn-ai-density",
    "karpathy-tweets", "inference-cost",
  ];
  const sourceNames: Record<string, string> = {
    huggingface: "HuggingFace",
    "github-trending": "GitHub Trending",
    arxiv: "ArXiv",
    "news-rss": "News RSS",
    benchmarks: "Benchmarks",
    metaculus: "Metaculus",
    "hn-ai-density": "Hacker News AI Density",
    "karpathy-tweets": "Karpathy Tweets",
    "inference-cost": "Inference Cost",
  };

  function getItemCount(slug: string, sourceData: Record<string, unknown> | null): number {
    if (!sourceData) return 0;
    const countFields: Record<string, string> = {
      huggingface: "trendingModels",
      "github-trending": "repositories",
      arxiv: "recentPapers",
      "news-rss": "articles",
      benchmarks: "benchmarks",
      metaculus: "questions",
      "hn-ai-density": "topAIStories",
      "karpathy-tweets": "tweets",
      "ceo-tweets": "tweets",
      "inference-cost": "models",
    };
    const field = countFields[slug];
    if (field && Array.isArray(sourceData[field])) {
      return (sourceData[field] as unknown[]).length;
    }
    return 0;
  }

  const dataSources: DataSourceStatus[] = allSourceSlugs
    .filter(slug => rawData[slug] != null)
    .map(slug => {
      const sourceData = rawData[slug] as Record<string, unknown>;
      const fetchedAt = String(sourceData.fetchedAt || "");
      return {
        name: sourceNames[slug] || slug,
        slug,
        lastUpdated: fetchedAt || new Date().toISOString(),
        status: "fresh" as const,
        itemCount: getItemCount(slug, sourceData),
      };
    });

  // Build complete processed data
  const processed: ProcessedData = {
    date: today,
    generatedAt: new Date().toISOString(),
    overall: {
      score: analysis.overall.score,
      previousScore: previousData?.overall.score ?? analysis.overall.score - analysis.overall.change,
      change: analysis.overall.change,
      threatLevel: analysis.overall.threatLevel,
      headline: analysis.overall.headline,
    },
    subIndices: analysis.subIndices.map((si: Record<string, unknown>) => ({
      ...si,
      previousScore: (si.score as number) - (si.change as number),
    })),
    dailySummary: {
      date: today,
      ...analysis.dailySummary,
    },
    dataSources,
  };

  return processed;
}

export async function analyzeProfessions(
  rawData: Record<string, unknown>,
  currentScores: ProcessedData,
  previousProfessions: ProfessionsData | null
): Promise<ProfessionsData> {
  const today = new Date().toISOString().split("T")[0];

  // Build profession list with previous scores for context
  const professionList = PROFESSIONS.map(p => {
    const prev = previousProfessions?.professions.find(pp => pp.name === p.name);
    return {
      name: p.name,
      category: p.category,
      previousRiskScore: prev?.riskScore ?? null,
    };
  });

  const prompt = `You are the "Profession Risk Analyst" for the "Are We Cooked?" dashboard.

Today's date: ${today}

Current Cooked Index scores:
- Overall: ${currentScores.overall.score} (${currentScores.overall.threatLevel})
- Capability: ${currentScores.subIndices.find(s => s.slug === "capability")?.score ?? "N/A"}
- Jobs: ${currentScores.subIndices.find(s => s.slug === "jobs")?.score ?? "N/A"}
- Investment: ${currentScores.subIndices.find(s => s.slug === "investment")?.score ?? "N/A"}
- Content: ${currentScores.subIndices.find(s => s.slug === "content")?.score ?? "N/A"}

Key signals from today's data:
${currentScores.dailySummary.topSignals.map(s => `- ${s}`).join("\n")}

Score these professions for AI displacement risk (0-100):
- 0-19: Minimal risk, AI is a tool not a threat
- 20-39: Low risk, some tasks automated but core work safe
- 40-59: Moderate risk, significant task automation, role reshaping
- 60-79: High risk, major portions of job automatable
- 80-100: Critical risk, role is being actively displaced

Be realistic. Scores should generally stay within ±3 of previous scores unless today's data shows a genuine shift.

Professions to score:
${JSON.stringify(professionList, null, 1)}

Respond with ONLY valid JSON:
{
  "summary": "<2-3 sentence overview of today's labor market AI impact>",
  "professions": [
    {
      "name": "<exact name from list>",
      "category": "<exact category from list>",
      "riskScore": <0-100>,
      "previousRiskScore": <previous score or best estimate>,
      "trend": "<rising|stable|falling>",
      "reasoning": "<1-2 sentences>",
      "aiCapabilities": "<comma-separated AI capabilities relevant to this role>",
      "timeHorizon": "<Already happening|1-2 years|2-3 years|3-5 years|5+ years>"
    }
  ]
}`;

  console.log("  Calling Claude for profession analysis...");

  const response = await client.messages.create({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 8192,
    messages: [{ role: "user", content: prompt }],
  });

  const text = response.content[0].type === "text" ? response.content[0].text : "";
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("Failed to parse Claude profession analysis as JSON");
  }

  const analysis = JSON.parse(jsonMatch[0]);

  return {
    date: today,
    generatedAt: new Date().toISOString(),
    summary: analysis.summary,
    professions: analysis.professions,
  };
}

// Load previous data if it exists
export async function loadPreviousData(): Promise<{
  processed: ProcessedData | null;
  professions: ProfessionsData | null;
}> {
  let processed: ProcessedData | null = null;
  let professions: ProfessionsData | null = null;

  try {
    const raw = await fs.readFile(
      path.join(process.cwd(), "data", "processed", "current.json"),
      "utf-8"
    );
    processed = JSON.parse(raw);
  } catch {
    console.log("  No previous processed data found");
  }

  try {
    const raw = await fs.readFile(
      path.join(process.cwd(), "data", "professions.json"),
      "utf-8"
    );
    professions = JSON.parse(raw);
  } catch {
    console.log("  No previous professions data found");
  }

  return { processed, professions };
}

export { loadRawData };
