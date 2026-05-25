import { BellRing } from "lucide-react";
import { Badge, Button, Card, CardContent } from "@/components/ui";
import type { NotificationItem } from "@/types";

const priorityVariant = {
  Low: "secondary",
  Medium: "info",
  High: "warning",
  Critical: "danger"
} as const;

export function NotificationCard({ notification, onMarkRead }: { notification: NotificationItem; onMarkRead?: (id: string) => void }) {
  return (
    <Card className={notification.read ? "opacity-70" : ""}>
      <CardContent className="p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-cyan-500/12 p-2 text-cyan-500">
              <BellRing className="h-4 w-4" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-semibold">{notification.title}</h3>
                <Badge variant={priorityVariant[notification.priority]}>{notification.priority}</Badge>
                <Badge variant="outline">{notification.category}</Badge>
              </div>
              <p className="mt-2 text-sm leading-5 text-muted-foreground">{notification.message}</p>
              <p className="mt-2 text-xs text-muted-foreground">{notification.createdAt}</p>
            </div>
          </div>
          {!notification.read && onMarkRead ? (
            <Button variant="outline" size="sm" onClick={() => onMarkRead(notification.id)}>
              Mark read
            </Button>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}
