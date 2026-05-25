import { LockKeyhole, ShieldCheck } from "lucide-react";
import { Badge, Card, CardContent, CardHeader, CardTitle } from "@/components/ui";

export function PrivacyNotice() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-emerald-500" />
          Privacy and consent guardrails
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm text-muted-foreground">
        <div className="flex flex-wrap gap-2">
          <Badge variant="warning">Consent Required</Badge>
          <Badge variant="success">Privacy First</Badge>
          <Badge variant="outline">Manual Override</Badge>
        </div>
        <p>
          This demo uses synthetic classroom data. In real deployment, student consent, institutional approval, retention limits, transparency, and opt-out
          alternatives are required.
        </p>
        <p className="flex items-start gap-2">
          <LockKeyhole className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
          Raw webcam video is not stored, raw face images are not retained permanently, and the MVP keeps only synthetic or mock face descriptors.
        </p>
      </CardContent>
    </Card>
  );
}
