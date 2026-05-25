"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BriefcaseBusiness, GraduationCap, Handshake, Shield, UserCog } from "lucide-react";
import { Button, Card, CardContent } from "@/components/ui";
import { RoleBadge } from "@/components/shared/RoleBadge";
import { getDemoUserForRole } from "@/lib/auth";
import { useAuthStore } from "@/store/authStore";
import type { Role } from "@/types";

const roles: { role: Role; icon: typeof GraduationCap; description: string }[] = [
  { role: "Student", icon: GraduationCap, description: "Explore attendance, teams, mentors, startups, hackathons, and placement readiness." },
  { role: "Faculty", icon: UserCog, description: "Track classes, attendance, at-risk students, timetable, and AI performance predictions." },
  { role: "Admin", icon: Shield, description: "Operate the full campus command center with alerts, health score, and analytics." },
  { role: "Mentor", icon: Handshake, description: "Review student requests, startup teams, idea quality, and mentorship schedule." },
  { role: "Placement Officer", icon: BriefcaseBusiness, description: "Analyze eligibility, drives, skill gaps, resumes, and job-role recommendations." }
];

export function LoginPage() {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);
  const [selected, setSelected] = useState<Role>("Student");

  function login() {
    setUser(getDemoUserForRole(selected));
    router.push("/dashboard");
  }

  return (
    <main className="min-h-screen bg-background px-4 py-8 text-foreground">
      <div className="fixed inset-0 -z-10 bg-campus-grid bg-[size:32px_32px]" />
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col justify-center">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400 via-indigo-500 to-violet-500 font-black text-white">
            OS
          </div>
          <h1 className="text-3xl font-black md:text-5xl">Choose a demo role</h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
            Role-based authentication simulation for judges. Your selection is stored locally and unlocks tailored dashboard widgets.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {roles.map(({ role, icon: Icon, description }) => (
            <button key={role} onClick={() => setSelected(role)} className="text-left">
              <Card className={selected === role ? "border-cyan-400 ring-2 ring-cyan-400/30" : "hover:border-cyan-400/50"}>
                <CardContent className="flex h-full flex-col p-5">
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <div className="rounded-xl bg-gradient-to-br from-cyan-500/16 to-violet-500/16 p-3 text-cyan-500">
                      <Icon className="h-5 w-5" />
                    </div>
                    <RoleBadge role={role} />
                  </div>
                  <h2 className="text-base font-bold">{role}</h2>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
                </CardContent>
              </Card>
            </button>
          ))}
        </div>
        <div className="mt-8 flex flex-col items-center gap-3">
          <Button size="lg" variant="premium" onClick={login}>
            Login as {selected}
          </Button>
          <p className="text-xs text-muted-foreground">Demo user: {getDemoUserForRole(selected).email}</p>
        </div>
      </div>
    </main>
  );
}
