import { Badge } from "@/components/ui";

export function ScoreBadge({ score, suffix = "/100" }: { score: number; suffix?: string }) {
  const variant = score >= 80 ? "success" : score >= 65 ? "warning" : "danger";
  return <Badge variant={variant}>{score}{suffix}</Badge>;
}
