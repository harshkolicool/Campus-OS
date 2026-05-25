"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";
import { MobileSidebar } from "./MobileSidebar";
import { useAuthStore } from "@/store/authStore";

export function AppShell({ children }: { children: ReactNode }) {
  const hydrate = useAuthStore((state) => state.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="fixed inset-0 -z-10 bg-campus-grid bg-[size:32px_32px]" />
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(6,182,212,.14),transparent_32%),radial-gradient(circle_at_top_right,rgba(139,92,246,.12),transparent_30%),linear-gradient(180deg,rgba(255,255,255,.66),rgba(255,255,255,.92))] dark:bg-[radial-gradient(circle_at_top_left,rgba(6,182,212,.18),transparent_32%),radial-gradient(circle_at_top_right,rgba(139,92,246,.14),transparent_30%),linear-gradient(180deg,rgba(2,6,23,.92),rgba(2,6,23,1))]" />
      <MobileSidebar />
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="min-w-0 flex-1">
          <Navbar />
          <main className="mx-auto w-full max-w-7xl px-4 py-6 lg:px-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
