"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bell, Menu, Moon, Search, Sun } from "lucide-react";
import { Badge, Button, Input } from "@/components/ui";
import { RoleBadge } from "@/components/shared/RoleBadge";
import { useAuthStore } from "@/store/authStore";
import { useUIStore } from "@/store/uiStore";
import { getDemoUserForRole } from "@/lib/auth";
import { initials } from "@/lib/utils";

export function Navbar() {
  const { user, role } = useAuthStore();
  const activeUser = user?.name ? user : getDemoUserForRole(role);
  const toggleSidebar = useUIStore((state) => state.toggleSidebar);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("campusos-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const enabled = stored ? stored === "dark" : prefersDark;
    setDark(enabled);
    document.documentElement.classList.toggle("dark", enabled);
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("campusos-theme", next ? "dark" : "light");
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border/70 bg-background/80 px-4 backdrop-blur-xl lg:px-6">
      <Button variant="ghost" size="icon" onClick={toggleSidebar} className="lg:hidden" aria-label="Open sidebar">
        <Menu className="h-5 w-5" />
      </Button>
      <div className="relative hidden flex-1 md:block">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search students, teams, alerts, routes..." className="max-w-xl pl-9" />
      </div>
      <div className="ml-auto flex items-center gap-2">
        <Badge variant="success">Demo Mode</Badge>
        <RoleBadge role={activeUser.role} />
        <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
          {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </Button>
        <Button variant="ghost" size="icon" asChild>
          <Link href="/notifications" aria-label="Notifications" className="relative">
            <Bell className="h-5 w-5" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500" />
          </Link>
        </Button>
        <Link href="/login" className="flex items-center gap-2 rounded-lg border border-border/70 px-2 py-1.5 hover:bg-muted">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-cyan-500 to-indigo-500 text-xs font-bold text-white">
            {initials(activeUser.name)}
          </span>
          <span className="hidden text-left text-xs sm:block">
            <span className="block font-semibold">{activeUser.name}</span>
            <span className="text-muted-foreground">Switch role</span>
          </span>
        </Link>
      </div>
    </header>
  );
}
