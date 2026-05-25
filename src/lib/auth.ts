import { demoUsers } from "@/data/demoData";
import type { DemoUser, Role } from "@/types";

export function getDemoUserForRole(role: Role): DemoUser {
  return demoUsers.find((user) => user.role === role) ?? demoUsers[0];
}

export function canManageCampus(role?: Role) {
  return role === "Admin" || role === "Faculty" || role === "Placement Officer";
}
