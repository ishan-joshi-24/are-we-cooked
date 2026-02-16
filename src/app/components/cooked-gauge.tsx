"use client";

import { RadialBarChart, RadialBar, PolarAngleAxis } from "recharts";
import { scoreToBarColor } from "@/lib/utils";

interface CookedGaugeProps {
  score: number;
  size?: number;
  label?: string;
}

export function CookedGauge({ score, size = 200, label }: CookedGaugeProps) {
  const data = [{ value: score, fill: scoreToBarColor(score) }];

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size * 0.6 }}>
        <RadialBarChart
          width={size}
          height={size}
          cx={size / 2}
          cy={size * 0.55}
          innerRadius={size * 0.32}
          outerRadius={size * 0.45}
          startAngle={180}
          endAngle={0}
          data={data}
          barSize={size * 0.12}
        >
          <PolarAngleAxis
            type="number"
            domain={[0, 100]}
            angleAxisId={0}
            tick={false}
          />
          <RadialBar
            dataKey="value"
            cornerRadius={size * 0.06}
            background={{ fill: "rgba(255,255,255,0.05)" }}
          />
        </RadialBarChart>
        <div className="absolute inset-0 flex flex-col items-center justify-end pb-1">
          <span
            className="font-mono text-4xl font-bold tabular-nums"
            style={{ color: scoreToBarColor(score), fontSize: size * 0.2 }}
          >
            {score}
          </span>
        </div>
      </div>
      {label && (
        <span className="mt-1 text-xs text-muted-foreground">{label}</span>
      )}
    </div>
  );
}
