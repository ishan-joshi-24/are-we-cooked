export type ThreatLevel = "CHILL" | "WARMING" | "TOASTY" | "CRISPY" | "FULLY_COOKED";

export interface SubIndex {
  name: string;
  slug: "capability" | "jobs" | "investment" | "content";
  score: number; // 0-100
  previousScore: number;
  change: number;
  threatLevel: ThreatLevel;
  reasoning: string;
  keySignals: string[];
}

export interface OverallScore {
  score: number;
  previousScore: number;
  change: number;
  threatLevel: ThreatLevel;
  headline: string;
}

export interface DailySummary {
  date: string; // YYYY-MM-DD
  narrative: string;
  topSignals: string[];
  outlook: string;
}

export interface DataSourceStatus {
  name: string;
  slug: string;
  lastUpdated: string; // ISO timestamp
  status: "fresh" | "stale" | "error";
  itemCount: number;
}

export interface ProcessedData {
  date: string;
  generatedAt: string;
  overall: OverallScore;
  subIndices: SubIndex[];
  dailySummary: DailySummary;
  dataSources: DataSourceStatus[];
}

export type ProfessionCategory =
  | "Software & Tech"
  | "Creative & Media"
  | "Finance & Business"
  | "Healthcare"
  | "Legal"
  | "Education"
  | "Science & Research"
  | "Trades & Labor"
  | "Transportation"
  | "Administrative"
  | "Sales & Marketing"
  | "Government & Policy";

export type RiskTrend = "rising" | "stable" | "falling";

export interface Profession {
  name: string;
  category: ProfessionCategory;
  riskScore: number; // 0-100
  previousRiskScore: number;
  trend: RiskTrend;
  reasoning: string;
  aiCapabilities: string;
  timeHorizon: string;
}

export interface ProfessionsData {
  date: string;
  generatedAt: string;
  summary: string;
  professions: Profession[];
}

// Raw data types for fetchers

export interface PolymarketData {
  markets: {
    question: string;
    slug: string;
    outcomePrices: string;
    volume: number;
    liquidity: number;
    endDate: string;
    active: boolean;
  }[];
  fetchedAt: string;
}

export interface HuggingFaceData {
  trendingModels: {
    id: string;
    likes: number;
    downloads: number;
    createdAt: string;
    tags: string[];
  }[];
  totalModels: number;
  fetchedAt: string;
}

export interface GitHubTrendingData {
  repositories: {
    fullName: string;
    description: string;
    stars: number;
    language: string;
    createdAt: string;
    updatedAt: string;
    topics: string[];
  }[];
  fetchedAt: string;
}

export interface ArxivData {
  recentPapers: {
    title: string;
    authors: string[];
    summary: string;
    published: string;
    categories: string[];
  }[];
  totalResults: number;
  fetchedAt: string;
}

export interface NewsRSSData {
  articles: {
    title: string;
    link: string;
    source: string;
    publishedAt: string;
    snippet: string;
  }[];
  fetchedAt: string;
}

export interface BenchmarkData {
  benchmarks: {
    name: string;
    topScore: number;
    topModel: string;
    previousTopScore: number;
    lastUpdated: string;
  }[];
  fetchedAt: string;
}

// New data source types

export interface KarpathyTweetsData {
  tweets: {
    text: string;
    link: string;
    date: string;
  }[];
  fetchedAt: string;
}

export interface CeoTweetsData {
  tweets: {
    text: string;
    author: string;
    link: string;
    date: string;
  }[];
  fetchedAt: string;
}

export interface MetaculusData {
  questions: {
    id: number;
    title: string;
    communityMedian: string; // predicted date or value
    forecasterCount: number;
    recentMovement: string; // e.g. "earlier by 6 months"
    url: string;
  }[];
  fetchedAt: string;
}

export interface InferenceCostData {
  models: {
    provider: string;
    model: string;
    inputCostPer1M: number;
    outputCostPer1M: number;
    dateChecked: string;
  }[];
  fetchedAt: string;
}

export interface HNAIDensityData {
  totalChecked: number;
  aiStoryCount: number;
  aiPercentage: number;
  topAIStories: {
    title: string;
    url: string;
    score: number;
  }[];
  fetchedAt: string;
}

export interface NormieIndexData {
  score: number; // 0-100
  reasoning: string;
  date: string;
  fetchedAt: string;
}

export interface DoomerRatioData {
  doomerPercent: number; // 0-100
  builderPercent: number; // 0-100
  sampleSize: number;
  reasoning: string;
  date: string;
  fetchedAt: string;
}
