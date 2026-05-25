import { CheckCircle2, CircleDotDashed } from "lucide-react";
import { cn } from "@/lib/utils";

type Step = {
  title: string;
  description?: string;
  status: "complete" | "current" | "upcoming";
};

export function ProgressStepper({ steps }: { steps: Step[] }) {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {steps.map((step, index) => (
        <div key={step.title} className={cn("rounded-xl border p-4", step.status === "current" ? "border-cyan-400 bg-cyan-500/10" : "border-border/70 bg-background/45")}>
          <div className="flex items-center gap-2">
            {step.status === "complete" ? <CheckCircle2 className="h-5 w-5 text-emerald-500" /> : <CircleDotDashed className="h-5 w-5 text-cyan-500" />}
            <span className="text-xs font-semibold uppercase text-muted-foreground">Round {index + 1}</span>
          </div>
          <h3 className="mt-3 text-sm font-semibold">{step.title}</h3>
          {step.description ? <p className="mt-1 text-xs leading-5 text-muted-foreground">{step.description}</p> : null}
        </div>
      ))}
    </div>
  );
}
