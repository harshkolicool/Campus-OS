"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Bot,
  BriefcaseBusiness,
  Bus,
  CalendarDays,
  ChartNoAxesCombined,
  ClipboardCheck,
  GraduationCap,
  Handshake,
  LayoutDashboard,
  Lightbulb,
  Presentation,
  ScanFace,
  Trophy,
  UsersRound,
  X
} from "lucide-react";
import { navigationGroups } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/store/uiStore";

const icons = {
  Bell,
  Bot,
  BriefcaseBusiness,
  Bus,
  CalendarDays,
  ChartNoAxesCombined,
  ClipboardCheck,
  GraduationCap,
  Handshake,
  LayoutDashboard,
  Lightbulb,
  Presentation,
  ScanFace,
  Trophy,
  UsersRound
};

export function Sidebar({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname();
  const setSidebarOpen = useUIStore((state) => state.setSidebarOpen);

  return (
    <aside className={cn("flex h-full w-72 flex-col border-r border-border/70 bg-card/82 backdrop-blur-xl", mobile ? "" : "hidden lg:flex")}>
      <div className="flex h-16 items-center justify-between border-b border-border/70 px-5">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-cyan-400 via-indigo-500 to-violet-500 text-sm font-black text-white">
            OS
          </span>
          <div>
            <p className="font-bold">CampusOS AI</p>
            <p className="text-xs text-muted-foreground">Smart Campus Grid</p>
          </div>
        </Link>
        {mobile ? (
          <button aria-label="Close sidebar" onClick={() => setSidebarOpen(false)} className="rounded-lg p-2 hover:bg-muted">
            <X className="h-5 w-5" />
          </button>
        ) : null}
      </div>
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {navigationGroups.map((group) => (
          <div key={group.label} className="mb-5">
            <p className="px-3 pb-2 text-xs font-semibold uppercase text-muted-foreground">{group.label}</p>
            <div className="grid gap-1">
              {group.items.map((item) => {
                const Icon = icons[item.icon as keyof typeof icons];
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground",
                      active && "bg-gradient-to-r from-cyan-500/14 to-indigo-500/12 text-foreground ring-1 ring-cyan-500/20"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {item.title}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
      <div className="border-t border-border/70 p-4">
        <div className="rounded-xl bg-gradient-to-br from-cyan-500/12 via-indigo-500/12 to-emerald-500/12 p-4">
          <p className="text-sm font-semibold">Demo Mode</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">Synthetic data, explainable AI scores, and role-based flows are ready for judges.</p>
        </div>
      </div>
    </aside>
  );
}
