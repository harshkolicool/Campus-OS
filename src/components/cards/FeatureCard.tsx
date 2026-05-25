import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui";

export function FeatureCard({ icon: Icon, title, description }: { icon: LucideIcon; title: string; description: string }) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-cyan-500/16 to-violet-500/16 p-3 text-cyan-500">
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="text-base font-semibold">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
