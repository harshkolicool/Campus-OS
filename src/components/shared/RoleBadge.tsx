import { Badge } from "@/components/ui";
import type { Role } from "@/types";

const roleVariant: Record<Role, "info" | "violet" | "success" | "warning" | "secondary"> = {
  Student: "info",
  Faculty: "violet",
  Admin: "success",
  Mentor: "warning",
  "Placement Officer": "secondary"
};

export function RoleBadge({ role }: { role: Role }) {
  return <Badge variant={roleVariant[role]}>{role}</Badge>;
}
