"use client";

import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { analyticsSeries } from "@/data/demoData";
import { ChartCard } from "./ChartCard";

export function InnovationChart() {
  return (
    <ChartCard title="Innovation Activity" description="Ideas and active startup teams by category">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={analyticsSeries.innovation}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
          <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
          <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} />
          <Legend />
          <Bar dataKey="ideas" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
          <Bar dataKey="teams" fill="#10b981" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
