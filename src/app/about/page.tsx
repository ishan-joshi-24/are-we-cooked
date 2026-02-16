import { NavHeader } from "../components/nav-header";
import { FireBackground } from "../components/fire-background";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Info, Database, Brain, Scale } from "lucide-react";

export const metadata = {
  title: "About — Are We Cooked?",
  description: "Methodology, data sources, and scoring system behind the Are We Cooked? AI progress dashboard.",
};

export default function AboutPage() {
  return (
    <div className="relative min-h-screen">
      <FireBackground />
      <NavHeader />
      <main className="relative z-10 mx-auto max-w-3xl px-4 pb-12">
        {/* Header */}
        <section className="py-8 text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <Info className="h-6 w-6 text-orange-500" />
            <h1 className="text-2xl font-bold">About &amp; Methodology</h1>
          </div>
          <p className="text-sm text-muted-foreground">
            How we measure how cooked humanity is.
          </p>
        </section>

        <div className="space-y-6">
          {/* What is this */}
          <Card className="border-border/50 bg-card/50">
            <CardHeader>
              <CardTitle className="text-base">What is this?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>
                <strong className="text-foreground">Are We Cooked?</strong> is a
                daily-updated dashboard that tracks the pace and impact of AI
                progress across multiple dimensions. It aggregates public data
                across multiple dimensions — from hard data like ArXiv papers and
                benchmark scores, to vibe checks like the Doomer Ratio and
                Normie Awareness Index.
              </p>
              <p>
                It aggregates data from 12 sources, feeds it to Claude for
                analysis, and generates composite scores.
              </p>
            </CardContent>
          </Card>

          {/* Scoring System */}
          <Card className="border-border/50 bg-card/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Scale className="h-4 w-4 text-orange-500" />
                Scoring System
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>
                Each sub-index is scored 0-100 by Claude based on that day&apos;s
                data. Scores map to threat levels:
              </p>
              <div className="space-y-3">
                {[
                  { range: "0-19", level: "CHILL", color: "text-green-400", desc: "Normal AI progress, no concerning signals" },
                  { range: "20-39", level: "WARMING", color: "text-yellow-400", desc: "Notable acceleration, early disruption" },
                  { range: "40-59", level: "TOASTY", color: "text-orange-400", desc: "Significant disruption underway" },
                  { range: "60-79", level: "CRISPY", color: "text-orange-500", desc: "Major disruption, rapid displacement" },
                  { range: "80-100", level: "FULLY COOKED", color: "text-red-500", desc: "Transformative change, massive displacement" },
                ].map((item) => (
                  <div key={item.range} className="flex items-baseline gap-2">
                    <span className={`shrink-0 font-mono text-xs ${item.color}`}>{item.range}</span>
                    <span className={`shrink-0 text-xs font-semibold ${item.color}`}>{item.level}</span>
                    <span className="text-xs text-muted-foreground">{item.desc}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Sub-Indices */}
          <Card className="border-border/50 bg-card/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Brain className="h-4 w-4 text-orange-500" />
                Sub-Indices
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <div>
                <h4 className="font-medium text-foreground">Capability Cooked</h4>
                <p>Tracks AI benchmark scores (MMLU, SWE-bench, HumanEval), model releases, and capability breakthroughs.</p>
              </div>
              <div>
                <h4 className="font-medium text-foreground">Jobs Cooked</h4>
                <p>Monitors AI job displacement signals, automation trends, hiring shifts, and labor market data.</p>
              </div>
              <div>
                <h4 className="font-medium text-foreground">Investment Cooked</h4>
                <p>Tracks AI funding levels, compute growth, enterprise adoption rates, and GPU demand.</p>
              </div>
              <div>
                <h4 className="font-medium text-foreground">Content Cooked</h4>
                <p>Measures AI-generated content prevalence, code assistant usage, AI paper volumes, and creative tool adoption.</p>
              </div>
              <div>
                <h4 className="font-medium text-foreground">Overall Cooked</h4>
                <p>A weighted composite of all sub-indices, reflecting the general state of AI disruption.</p>
              </div>
            </CardContent>
          </Card>

          {/* Data Sources */}
          <Card className="border-border/50 bg-card/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Database className="h-4 w-4 text-orange-500" />
                Data Sources
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-orange-500/80 mb-2">Hard Data</h4>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium text-foreground">HuggingFace</h4>
                    <p>Trending models, downloads, and community activity. Feeds Capability Cooked.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">GitHub Trending</h4>
                    <p>Trending AI repos, star counts, and growth. Feeds Capability Cooked.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">ArXiv</h4>
                    <p>Recent AI paper submissions from cs.AI, cs.CL, and cs.LG. Feeds Capability Cooked.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">News RSS</h4>
                    <p>AI headlines from TechCrunch, VentureBeat, The Verge, and Ars Technica. Feeds Content Cooked.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">Benchmarks</h4>
                    <p>Latest scores from public leaderboards and model evaluations. Feeds Capability Cooked.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">Metaculus</h4>
                    <p>AGI timeline community predictions and forecaster counts. Feeds Capability Cooked.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">Inference Cost</h4>
                    <p>Current pricing ($/1M tokens) from OpenAI, Anthropic, and Google. Feeds Investment + Jobs Cooked.</p>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-orange-500/80 mb-2">Vibe Check</h4>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium text-foreground">Hacker News AI Density</h4>
                    <p>Percentage of AI stories on the Hacker News front page. Feeds Content Cooked.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">Karpathy Tweets</h4>
                    <p>Recent tweets from Andrej Karpathy — expert sentiment on AI progress. Feeds Capability Cooked.</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Disclaimer */}
          <Card className="border-border/50 bg-orange-500/5">
            <CardContent className="py-4 text-xs text-muted-foreground">
              <p>
                <strong className="text-foreground">Disclaimer:</strong> This
                dashboard is for entertainment and informational purposes only.
                Scores are AI-generated analysis of public data and should not be
                used for investment, career, or policy decisions. The &quot;cooked&quot;
                framing is intentionally tongue-in-cheek.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
