"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { analyticsSeries } from "@/data/demoData";
import { ChartCard } from "./ChartCard";

export function AttendanceChart() {
  return (
    <ChartCard title="Attendance Trends" description="Monthly campus attendance health">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={analyticsSeries.attendance}>
          <defs>
            <linearGradient id="attendanceFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.45} />
              <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
          <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
          <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} />
          <Area type="monotone" dataKey="value" stroke="#06b6d4" fill="url(#attendanceFill)" strokeWidth={3} />
        </AreaChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
