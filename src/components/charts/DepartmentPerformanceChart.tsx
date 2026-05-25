"use client";

import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { analyticsSeries } from "@/data/demoData";
import { ChartCard } from "./ChartCard";

export function DepartmentPerformanceChart() {
  return (
    <ChartCard title="Department Performance" description="Academic, attendance, and innovation signals">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={analyticsSeries.departmentPerformance}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="department" stroke="hsl(var(--muted-foreground))" fontSize={12} />
          <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
          <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} />
          <Legend />
          <Line type="monotone" dataKey="performance" stroke="#6366f1" strokeWidth={3} />
          <Line type="monotone" dataKey="attendance" stroke="#06b6d4" strokeWidth={3} />
          <Line type="monotone" dataKey="innovation" stroke="#10b981" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
