"use client";

import { Sidebar } from "./Sidebar";
import { useUIStore } from "@/store/uiStore";
import { cn } from "@/lib/utils";

export function MobileSidebar() {
  const open = useUIStore((state) => state.sidebarOpen);
  const setSidebarOpen = useUIStore((state) => state.setSidebarOpen);

  return (
    <div className={cn("fixed inset-0 z-50 lg:hidden", open ? "pointer-events-auto" : "pointer-events-none")}>
      <div
        className={cn("absolute inset-0 bg-background/70 backdrop-blur-sm transition-opacity", open ? "opacity-100" : "opacity-0")}
        onClick={() => setSidebarOpen(false)}
      />
      <div className={cn("absolute left-0 top-0 h-full transition-transform duration-300", open ? "translate-x-0" : "-translate-x-full")}>
        <Sidebar mobile />
      </div>
    </div>
  );
}
