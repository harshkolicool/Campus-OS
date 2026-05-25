"use client";

import { create } from "zustand";
import type { DemoUser, Role } from "@/types";

const STORAGE_KEY = "campusos-ai-auth";

type AuthState = {
  user: DemoUser | null;
  role: Role;
  hydrated: boolean;
  hydrate: () => void;
  setDemoRole: (role: Role) => void;
  setUser: (user: DemoUser) => void;
  logout: () => void;
};

function readStoredUser() {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as DemoUser;
      if (parsed && parsed.id && parsed.role && parsed.name && parsed.email) return parsed;
    }
  } catch {
    // Fall through to cookie storage.
  }
  try {
    const cookie = document.cookie
      .split("; ")
      .find((item) => item.startsWith(`${STORAGE_KEY}=`))
      ?.split("=")[1];
    if (!cookie) return null;
    const parsed = JSON.parse(decodeURIComponent(cookie)) as DemoUser;
    return parsed && parsed.id && parsed.role && parsed.name && parsed.email ? parsed : null;
  } catch {
    return null;
  }
}

function writeStoredUser(user: DemoUser | null) {
  if (typeof window === "undefined") return;
  try {
    if (!user) {
      window.localStorage.removeItem(STORAGE_KEY);
    } else {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    }
  } catch {
    // Cookie fallback below keeps demo role persistence working in stricter browsers.
  }
  if (!user) {
    document.cookie = `${STORAGE_KEY}=; path=/; max-age=0; SameSite=Lax`;
    return;
  }
  document.cookie = `${STORAGE_KEY}=${encodeURIComponent(JSON.stringify(user))}; path=/; max-age=604800; SameSite=Lax`;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  role: "Student",
  hydrated: false,
  hydrate: () => {
    const stored = readStoredUser();
    set({ user: stored, role: stored?.role ?? "Student", hydrated: true });
  },
  setDemoRole: (role) => set({ role }),
  setUser: (user) => {
    writeStoredUser(user);
    set({ user, role: user.role, hydrated: true });
  },
  logout: () => {
    writeStoredUser(null);
    set({ user: null, role: "Student", hydrated: true });
  }
}));
