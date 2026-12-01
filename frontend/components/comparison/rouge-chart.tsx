"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useIsClient } from "@/hooks/use-is-client";
import type { RougeMetric } from "@/types/summarizer";

interface RougeChartProps {
  scores: RougeMetric[];
  traditionalCompressionPct: number;
  transformerCompressionPct: number;
}

export function RougeChart({
  scores,
  traditionalCompressionPct,
  transformerCompressionPct,
}: RougeChartProps) {
  const isClient = useIsClient();

  const chartData = [
    ...scores.map((item) => ({
      name: item.metric,
      "Traditional NLP": item.traditional,
      "Transformer Model": item.transformer,
    })),
    {
      name: "Compression %",
      "Traditional NLP": traditionalCompressionPct,
      "Transformer Model": transformerCompressionPct,
    },
  ];

  if (!isClient) {
    return (
      <div className="h-[300px] w-full animate-pulse rounded-xl bg-muted/40" />
    );
  }

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          margin={{ top: 12, right: 16, left: -8, bottom: 4 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="currentColor"
            className="text-border/60"
          />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 12, fill: "currentColor" }}
            className="text-muted-foreground"
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            domain={[0, 100]}
            tick={{ fontSize: 12, fill: "currentColor" }}
            className="text-muted-foreground"
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--card)",
              borderColor: "var(--border)",
              borderRadius: "12px",
              color: "var(--foreground)",
              fontSize: "12px",
            }}
          />
          <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }} />
          <Bar
            dataKey="Traditional NLP"
            fill="#62aef0"
            radius={[6, 6, 0, 0]}
            maxBarSize={44}
          />
          <Bar
            dataKey="Transformer Model"
            fill="#0075de"
            radius={[6, 6, 0, 0]}
            maxBarSize={44}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
