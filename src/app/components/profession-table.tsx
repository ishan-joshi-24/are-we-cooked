"use client";

import { useState, useMemo } from "react";
import type { Profession, ProfessionCategory, RiskTrend } from "@/lib/types";
import { CATEGORIES } from "../../../config/professions";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { scoreToColor, scoreToBarColor } from "@/lib/utils";
import {
  TrendingUp,
  TrendingDown,
  Minus,
  ChevronDown,
  ChevronUp,
  Search,
  Filter,
} from "lucide-react";

interface ProfessionTableProps {
  professions: Profession[];
}

type SortField = "name" | "riskScore" | "change" | "category";
type SortDir = "asc" | "desc";

function TrendIcon({ trend }: { trend: RiskTrend }) {
  if (trend === "rising") return <TrendingUp className="h-3 w-3 text-red-400" />;
  if (trend === "falling") return <TrendingDown className="h-3 w-3 text-green-400" />;
  return <Minus className="h-3 w-3 text-muted-foreground" />;
}

export function ProfessionTable({ professions }: ProfessionTableProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<ProfessionCategory | "all">("all");
  const [sortField, setSortField] = useState<SortField>("riskScore");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  const filtered = useMemo(() => {
    let result = professions;

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.reasoning.toLowerCase().includes(q)
      );
    }

    if (category !== "all") {
      result = result.filter((p) => p.category === category);
    }

    result = [...result].sort((a, b) => {
      let cmp = 0;
      switch (sortField) {
        case "name":
          cmp = a.name.localeCompare(b.name);
          break;
        case "riskScore":
          cmp = a.riskScore - b.riskScore;
          break;
        case "change":
          cmp =
            a.riskScore - a.previousRiskScore - (b.riskScore - b.previousRiskScore);
          break;
        case "category":
          cmp = a.category.localeCompare(b.category);
          break;
      }
      return sortDir === "asc" ? cmp : -cmp;
    });

    return result;
  }, [professions, search, category, sortField, sortDir]);

  function toggleSort(field: SortField) {
    if (sortField === field) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDir(field === "name" || field === "category" ? "asc" : "desc");
    }
  }

  function SortIndicator({ field }: { field: SortField }) {
    if (sortField !== field) return null;
    return sortDir === "asc" ? (
      <ChevronUp className="ml-0.5 inline h-3 w-3" />
    ) : (
      <ChevronDown className="ml-0.5 inline h-3 w-3" />
    );
  }

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search professions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-secondary/50 border-border/50"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 shrink-0 text-muted-foreground" />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as ProfessionCategory | "all")}
            className="w-full rounded-md border border-border/50 bg-secondary/50 px-3 py-2 text-sm text-foreground sm:w-auto"
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="text-xs text-muted-foreground">
        {filtered.length} profession{filtered.length !== 1 ? "s" : ""}
      </div>

      {/* Mobile list */}
      <div className="space-y-1 sm:hidden">
        {filtered.map((p) => {
          const change = p.riskScore - p.previousRiskScore;
          const isExpanded = expandedRow === p.name;

          return (
            <div
              key={p.name}
              className="cursor-pointer rounded-lg border border-border/30 transition-colors hover:bg-secondary/20"
              onClick={() => setExpandedRow(isExpanded ? null : p.name)}
            >
              <div className="flex items-center gap-3 px-3 py-2.5">
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{p.name}</div>
                  <div className="mt-0.5 text-[10px] text-muted-foreground">
                    {p.category} &middot; {p.timeHorizon}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <TrendIcon trend={p.trend} />
                  <div className="text-right">
                    <span
                      className={`font-mono text-lg font-bold ${scoreToColor(p.riskScore)}`}
                    >
                      {p.riskScore}
                    </span>
                  </div>
                  <div className="w-8 text-right font-mono text-xs">
                    {change > 0 ? (
                      <span className="text-red-400">+{change}</span>
                    ) : change < 0 ? (
                      <span className="text-green-400">{change}</span>
                    ) : (
                      <span className="text-muted-foreground">0</span>
                    )}
                  </div>
                </div>
              </div>
              {/* Risk bar */}
              <div className="mx-3 mb-2 h-1 overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${p.riskScore}%`,
                    backgroundColor: scoreToBarColor(p.riskScore),
                  }}
                />
              </div>
              {isExpanded && (
                <div className="space-y-2 border-t border-border/20 bg-secondary/10 px-3 py-2.5">
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {p.reasoning}
                  </p>
                  <div className="text-xs">
                    <span className="font-medium text-muted-foreground">
                      AI Capabilities:{" "}
                    </span>
                    <span className="text-muted-foreground/80">
                      {p.aiCapabilities}
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Desktop table */}
      <div className="hidden overflow-x-auto rounded-lg border border-border/50 sm:block">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border/50 bg-secondary/30">
              <th
                className="cursor-pointer px-4 py-3 text-left font-medium text-muted-foreground"
                onClick={() => toggleSort("name")}
              >
                Profession
                <SortIndicator field="name" />
              </th>
              <th
                className="cursor-pointer px-4 py-3 text-left font-medium text-muted-foreground"
                onClick={() => toggleSort("category")}
              >
                Category
                <SortIndicator field="category" />
              </th>
              <th
                className="cursor-pointer px-4 py-3 text-right font-medium text-muted-foreground"
                onClick={() => toggleSort("riskScore")}
              >
                Risk Score
                <SortIndicator field="riskScore" />
              </th>
              <th
                className="cursor-pointer px-4 py-3 text-right font-medium text-muted-foreground"
                onClick={() => toggleSort("change")}
              >
                Change
                <SortIndicator field="change" />
              </th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                Trend
              </th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                Timeline
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => {
              const change = p.riskScore - p.previousRiskScore;
              const isExpanded = expandedRow === p.name;

              return (
                <tr key={p.name} className="group">
                  <td colSpan={6} className="p-0">
                    <div
                      className="cursor-pointer border-b border-border/30 transition-colors hover:bg-secondary/20"
                      onClick={() =>
                        setExpandedRow(isExpanded ? null : p.name)
                      }
                    >
                      <div className="grid grid-cols-[2fr_1.5fr_0.8fr_0.8fr_0.6fr_0.8fr] items-center gap-2 px-4 py-3">
                        <div className="font-medium">{p.name}</div>
                        <div>
                          <Badge
                            variant="secondary"
                            className="text-[10px] font-normal"
                          >
                            {p.category}
                          </Badge>
                        </div>
                        <div className="text-right">
                          <span
                            className={`font-mono font-bold ${scoreToColor(p.riskScore)}`}
                          >
                            {p.riskScore}
                          </span>
                          <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-secondary">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${p.riskScore}%`,
                                backgroundColor: scoreToBarColor(p.riskScore),
                              }}
                            />
                          </div>
                        </div>
                        <div className="text-right font-mono text-xs">
                          {change > 0 ? (
                            <span className="text-red-400">+{change}</span>
                          ) : change < 0 ? (
                            <span className="text-green-400">{change}</span>
                          ) : (
                            <span className="text-muted-foreground">0</span>
                          )}
                        </div>
                        <div className="flex justify-center">
                          <TrendIcon trend={p.trend} />
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {p.timeHorizon}
                        </div>
                      </div>

                      {isExpanded && (
                        <div className="space-y-2 border-t border-border/20 bg-secondary/10 px-4 py-3">
                          <p className="text-xs leading-relaxed text-muted-foreground">
                            {p.reasoning}
                          </p>
                          <div className="text-xs">
                            <span className="font-medium text-muted-foreground">
                              AI Capabilities:{" "}
                            </span>
                            <span className="text-muted-foreground/80">
                              {p.aiCapabilities}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
