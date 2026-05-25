"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui";
import type { VisionTimelinePoint } from "@/types/vision";

export function ClassEngagementChart({ data }: { data: VisionTimelinePoint[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Class engagement trend</CardTitle>
      </CardHeader>
      <CardContent className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="engagementGradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.55} />
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="minute" tickFormatter={(minute) => `${minute}m`} stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <YAxis domain={[0, 100]} stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <Tooltip
              contentStyle={{
                background: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: 12
              }}
            />
            <Area type="monotone" dataKey="engagement" stroke="#06b6d4" strokeWidth={3} fill="url(#engagementGradient)" />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
