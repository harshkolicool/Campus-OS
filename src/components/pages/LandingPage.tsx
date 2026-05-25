"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  BellRing,
  Bot,
  BrainCircuit,
  Building2,
  CheckCircle2,
  GraduationCap,
  Network,
  Rocket,
  ScanFace,
  ShieldCheck,
  Sparkles,
  UsersRound
} from "lucide-react";
import { Badge, Button, Card, CardContent } from "@/components/ui";
import { FeatureCard } from "@/components/cards/FeatureCard";
import { calculateCampusHealthScore } from "@/services/analytics/campusMetrics";

const modules = [
  { icon: GraduationCap, title: "Academics & Attendance", description: "Timetable, faculty mapping, risk detection, and attendance automation." },
  { icon: ScanFace, title: "Smart Classroom Vision", description: "OpenCV attendance confidence, board attention, engagement support alerts, and manual review." },
  { icon: Building2, title: "Campus Operations", description: "Hostels, transport, issues, route utilization, and smart operating alerts." },
  { icon: Rocket, title: "Startup Hub", description: "Idea boards, AI startup scoring, upvotes, mentor support, and innovation rankings." },
  { icon: UsersRound, title: "Collaboration Graph", description: "Teammate discovery, balanced hackathon teams, mentors, and skill matching." },
  { icon: BarChart3, title: "Analytics Command Center", description: "Campus health, placements, event participation, and predictive analytics." },
  { icon: Bot, title: "AI Assistant", description: "Natural language campus analysis with rule-based fallback and explainable outputs." }
];

export function LandingPage() {
  const campusHealth = calculateCampusHealthScore();

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <section className="relative min-h-[92vh] overflow-hidden px-4 py-6 md:px-8">
        <div className="absolute inset-0 bg-campus-grid bg-[size:34px_34px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(6,182,212,.22),transparent_32%),radial-gradient(circle_at_80%_12%,rgba(139,92,246,.18),transparent_30%),linear-gradient(180deg,rgba(255,255,255,.80),rgba(255,255,255,.96))] dark:bg-[radial-gradient(circle_at_20%_20%,rgba(6,182,212,.18),transparent_32%),radial-gradient(circle_at_80%_12%,rgba(139,92,246,.16),transparent_30%),linear-gradient(180deg,rgba(2,6,23,.82),rgba(2,6,23,1))]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-background to-transparent" />

        <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-cyan-400 via-indigo-500 to-violet-500 text-sm font-black text-white">
              OS
            </span>
            <div>
              <p className="font-bold">CampusOS AI</p>
              <p className="text-xs text-muted-foreground">National Smart Campus MVP</p>
            </div>
          </Link>
          <div className="hidden items-center gap-2 md:flex">
            <Button variant="ghost" asChild>
              <Link href="/pitch">Pitch</Link>
            </Button>
            <Button variant="premium" asChild>
              <Link href="/login">Launch demo</Link>
            </Button>
          </div>
        </nav>

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 pt-20 lg:grid-cols-[1.02fr_0.98fr] lg:pt-28">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Badge variant="info" className="mb-5">
              Unified National Smart Campus + AI Innovation Ecosystem
            </Badge>
            <h1 className="max-w-4xl text-4xl font-black tracking-normal md:text-6xl lg:text-7xl">
              CampusOS AI — One AI Operating System for Smart Campuses
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
              A production-style hackathon MVP that unifies academics, attendance, placements, hostels, transport, clubs, startups, mentors, hackathons,
              notifications, and analytics into one role-aware AI dashboard.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button variant="premium" size="lg" asChild>
                <Link href="/login">
                  Try demo roles
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/pitch">Open presentation page</Link>
              </Button>
            </div>
            <div className="mt-8 grid max-w-xl grid-cols-3 gap-3">
              {[
                ["84", "Campus health"],
                ["20+", "Synthetic students"],
                ["8", "AI workflows"]
              ].map(([value, label]) => (
                <div key={label} className="rounded-xl border border-border/70 bg-card/72 p-4 backdrop-blur-xl">
                  <p className="text-2xl font-bold">{value}</p>
                  <p className="text-xs text-muted-foreground">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="relative min-h-[520px]">
            <div className="absolute inset-0 animate-pulse-ring rounded-[2rem] border border-cyan-400/30 bg-card/45 shadow-glow backdrop-blur-xl" />
            <div className="absolute left-6 top-8 w-[72%] rounded-2xl border border-border/70 bg-card/88 p-5 shadow-soft backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase text-muted-foreground">Campus Health Score</p>
                  <p className="text-5xl font-black">{campusHealth}</p>
                </div>
                <BrainCircuit className="h-10 w-10 text-cyan-500" />
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2">
                {["Attendance", "Placement", "Innovation"].map((item, index) => (
                  <div key={item} className="rounded-xl bg-muted/65 p-3">
                    <div className="mb-2 h-2 rounded-full bg-gradient-to-r from-cyan-500 to-violet-500" style={{ width: `${72 + index * 8}%` }} />
                    <p className="text-xs text-muted-foreground">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute right-4 top-44 w-[58%] rounded-2xl border border-border/70 bg-card/90 p-4 shadow-soft backdrop-blur-xl">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Sparkles className="h-4 w-4 text-violet-500" />
                AI Explainability
              </div>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">
                Every score shows why: attendance, marks, engagement, skill coverage, mentor support, prototype readiness, and operational utilization.
              </p>
            </div>
            <div className="absolute bottom-10 left-0 w-[64%] rounded-2xl border border-border/70 bg-card/90 p-4 shadow-soft backdrop-blur-xl">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <BellRing className="h-4 w-4 text-rose-500" />
                Smart Alerts
              </div>
              <div className="mt-3 space-y-2 text-xs text-muted-foreground">
                <p>Route B over capacity</p>
                <p>5 React-role ready students</p>
                <p>3 AI teams need mentors</p>
              </div>
            </div>
            <div className="absolute bottom-4 right-8 grid h-24 w-24 place-items-center rounded-full border border-emerald-400/40 bg-emerald-500/10 text-emerald-500 shadow-glow backdrop-blur-xl">
              <Network className="h-9 w-9" />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 py-16 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <Card>
              <CardContent className="p-6">
                <Badge variant="danger">Problem</Badge>
                <h2 className="mt-4 text-2xl font-bold">Campus systems are fragmented and reactive.</h2>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  Colleges often manage academics, logistics, placements, events, and innovation in disconnected tools. Students struggle to find teams,
                  mentors, startup opportunities, and career pathways. Administrators lack a single intelligence layer.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <Badge variant="success">Solution</Badge>
                <h2 className="mt-4 text-2xl font-bold">One operating system with role-based workflows and explainable AI.</h2>
                <div className="mt-5 grid gap-3 md:grid-cols-2">
                  {["Unified dashboard", "AI risk prediction", "Team and mentor matching", "Startup scoring", "Campus health analytics", "Smart alerts"].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      {item}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-16">
            <div className="mb-6 flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div>
                <Badge variant="violet">Modules Preview</Badge>
                <h2 className="mt-3 text-3xl font-bold">Built for a live hackathon demo</h2>
              </div>
              <Button variant="outline" asChild>
                <Link href="/dashboard">Explore dashboard</Link>
              </Button>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {modules.map((module) => (
                <FeatureCard key={module.title} {...module} />
              ))}
            </div>
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-3">
            {[
              { icon: ShieldCheck, title: "Ethical AI & Privacy", description: "Synthetic data, no real surveillance, explainable recommendations, and role-based access control." },
              { icon: BrainCircuit, title: "Real AI/ML Flow", description: "Performance prediction, placement readiness, team matching, mentor matching, startup scoring, and assistant responses." },
              { icon: BarChart3, title: "Judge-Ready Impact", description: "Campus health score, smart alerts, analytics command center, and final presentation route." }
            ].map((item) => (
              <FeatureCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-border/70 px-4 py-8 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>CampusOS AI · Hackathon MVP · Synthetic data only</p>
          <div className="flex gap-4">
            <Link href="/login" className="hover:text-foreground">Login</Link>
            <Link href="/pitch" className="hover:text-foreground">Pitch</Link>
            <Link href="/assistant" className="hover:text-foreground">Assistant</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
