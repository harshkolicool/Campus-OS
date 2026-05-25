"use client";

import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui";
import { cn } from "@/lib/utils";

type StatCardProps = {
  title: string;
  value: string | number;
  change?: string;
  icon: LucideIcon;
  tone?: "cyan" | "indigo" | "violet" | "emerald" | "rose" | "amber";
};

const toneClass = {
  cyan: "from-cyan-500/20 to-cyan-500/5 text-cyan-500",
  indigo: "from-indigo-500/20 to-indigo-500/5 text-indigo-500",
  violet: "from-violet-500/20 to-violet-500/5 text-violet-500",
  emerald: "from-emerald-500/20 to-emerald-500/5 text-emerald-500",
  rose: "from-rose-500/20 to-rose-500/5 text-rose-500",
  amber: "from-amber-500/20 to-amber-500/5 text-amber-500"
};

export function StatCard({ title, value, change, icon: Icon, tone = "cyan" }: StatCardProps) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
      <Card className="overflow-hidden">
        <CardContent className="p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm text-muted-foreground">{title}</p>
              <p className="mt-2 text-3xl font-bold tracking-normal">{value}</p>
              {change ? <p className="mt-2 text-xs font-medium text-muted-foreground">{change}</p> : null}
            </div>
            <div className={cn("rounded-xl bg-gradient-to-br p-3", toneClass[tone])}>
              <Icon className="h-5 w-5" />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
