"use client";

import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardContent, Progress } from "@/components/ui";
import { cn } from "@/lib/utils";

type EngagementCardProps = {
  title: string;
  value: string | number;
  description: string;
  icon: LucideIcon;
  progress?: number;
  tone?: "cyan" | "emerald" | "amber" | "rose" | "violet";
};

const toneClass = {
  cyan: "text-cyan-500 bg-cyan-500/12",
  emerald: "text-emerald-500 bg-emerald-500/12",
  amber: "text-amber-500 bg-amber-500/12",
  rose: "text-rose-500 bg-rose-500/12",
  violet: "text-violet-500 bg-violet-500/12"
};

export function EngagementCard({ title, value, description, icon: Icon, progress, tone = "cyan" }: EngagementCardProps) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28 }}>
      <Card className="h-full overflow-hidden">
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase text-muted-foreground">{title}</p>
              <p className="mt-2 text-2xl font-bold tracking-normal">{value}</p>
            </div>
            <div className={cn("rounded-lg p-2", toneClass[tone])}>
              <Icon className="h-5 w-5" />
            </div>
          </div>
          {progress !== undefined ? <Progress value={progress} className="mt-4" /> : null}
          <p className="mt-3 text-xs leading-5 text-muted-foreground">{description}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
