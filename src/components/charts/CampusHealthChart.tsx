"use client";

import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer, Tooltip } from "recharts";
import { analyticsSeries } from "@/data/demoData";
import { ChartCard } from "./ChartCard";

export function CampusHealthChart() {
  return (
    <ChartCard title="Campus Health Mix" description="Operating score contributors">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={analyticsSeries.campusHealth}>
          <PolarGrid stroke="hsl(var(--border))" />
          <PolarAngleAxis dataKey="metric" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
          <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} />
          <Radar dataKey="value" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.25} strokeWidth={2} />
        </RadarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
