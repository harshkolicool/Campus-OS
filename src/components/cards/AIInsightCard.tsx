import { Sparkles } from "lucide-react";
import { Badge, Card, CardContent } from "@/components/ui";
import type { AIInsight } from "@/types";

export function AIInsightCard({ insight }: { insight: AIInsight }) {
  const variant = insight.impact === "High" ? "success" : insight.impact === "Medium" ? "warning" : "secondary";
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-gradient-to-br from-cyan-500/20 to-violet-500/20 p-2 text-cyan-500">
            <Sparkles className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-semibold">{insight.title}</h3>
              <Badge variant={variant}>{insight.impact}</Badge>
            </div>
            <p className="mt-2 text-sm leading-5 text-muted-foreground">{insight.message}</p>
            <p className="mt-3 text-xs font-medium uppercase text-muted-foreground">{insight.category}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
