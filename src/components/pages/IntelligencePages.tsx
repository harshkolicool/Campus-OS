"use client";

import { useState } from "react";
import { ArrowRight, BellRing, Bot, BrainCircuit, CheckCircle2, Database, Layers3, LockKeyhole, Network, Send, ShieldCheck, Sparkles } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AIInsightCard } from "@/components/cards/AIInsightCard";
import { NotificationCard } from "@/components/cards/NotificationCard";
import { StatCard } from "@/components/cards/StatCard";
import { AttendanceChart } from "@/components/charts/AttendanceChart";
import { CampusHealthChart } from "@/components/charts/CampusHealthChart";
import { ClassEngagementChart } from "@/components/vision/ClassEngagementChart";
import { DepartmentPerformanceChart } from "@/components/charts/DepartmentPerformanceChart";
import { InnovationChart } from "@/components/charts/InnovationChart";
import { PlacementChart } from "@/components/charts/PlacementChart";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/shared/PageHeader";
import { ScoreBadge } from "@/components/shared/ScoreBadge";
import { Badge, Button, Card, CardContent, CardHeader, CardTitle, Input } from "@/components/ui";
import { notifications as initialNotifications, students } from "@/data/demoData";
import { buildDemoClassroom } from "@/data/vision";
import { demoPrompts } from "@/lib/constants";
import { calculateCampusHealthScore, generateAdminInsights, getDashboardMetrics } from "@/services/analytics/campusMetrics";
import type { NotificationItem } from "@/types";

const architecture = ["Frontend", "API Layer", "Database", "AI Services", "Analytics Engine", "Notifications"];

export function AnalyticsPage() {
  const metrics = getDashboardMetrics();
  const adminInsights = generateAdminInsights();
  const vision = buildDemoClassroom();
  const confidenceData = vision.records.slice(0, 8).map((record) => ({
    name: record.studentName.split(" ")[0],
    confidence: record.confidence,
    engagement: record.engagementScore
  }));
  const departmentEngagement = [
    { department: "CSE", score: vision.averageEngagement },
    { department: "AIDS", score: 81 },
    { department: "IT", score: 76 },
    { department: "ECE", score: 72 },
    { department: "MECH", score: 69 }
  ];

  return (
    <AppShell>
      <div className="space-y-6">
        <PageHeader
          eyebrow="Analytics Command Center"
          title="National and campus-level analytics with predictive insights"
          description="Attendance, department performance, placement rate, innovation activity, event participation, hostel occupancy, and transport efficiency."
        />
        <div className="grid gap-4 md:grid-cols-4">
          <StatCard title="Campus health" value={metrics.campusHealth} icon={BrainCircuit} tone="cyan" />
          <StatCard title="Attendance trend" value={`${metrics.averageAttendance}%`} icon={CheckCircle2} tone="emerald" />
          <StatCard title="Transport efficiency" value={`${metrics.transportEfficiency}%`} icon={Network} tone="indigo" />
          <StatCard title="Innovation ideas" value={metrics.innovationIdeas} icon={Sparkles} tone="violet" />
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
          <ClassEngagementChart data={vision.timeline} />
          <Card>
            <CardHeader><CardTitle>Vision attendance confidence</CardTitle></CardHeader>
            <CardContent className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={confidenceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis domain={[0, 100]} stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      background: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: 12
                    }}
                  />
                  <Bar dataKey="confidence" fill="#06b6d4" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          <Card>
            <CardHeader><CardTitle>Class attention heatmap</CardTitle></CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-5">
              {vision.heatmap.map((zone) => (
                <div key={zone.zone} className="rounded-lg border border-border/70 bg-background/60 p-4 text-center">
                  <p className="text-xs font-semibold text-muted-foreground">{zone.zone}</p>
                  <p className="mt-2 text-2xl font-bold">{zone.attention}%</p>
                  <p className="mt-1 text-xs text-muted-foreground">{zone.students} students</p>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Department-wise engagement score</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {departmentEngagement.map((department) => (
                <div key={department.department} className="rounded-lg border border-border/70 bg-background/45 p-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold">{department.department}</span>
                    <Badge variant={department.score >= 80 ? "success" : department.score >= 70 ? "warning" : "danger"}>{department.score}%</Badge>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
                    <div className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500" style={{ width: `${department.score}%` }} />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <AttendanceChart />
          <DepartmentPerformanceChart />
          <PlacementChart />
          <InnovationChart />
          <CampusHealthChart />
          <Card>
            <CardHeader><CardTitle>Predictive analytics</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {[
                ["Attendance risk", 72, "Year 2 CSE requires intervention this week."],
                ["Placement conversion", 81, "Shortlist conversion likely improves with React and SQL bootcamp."],
                ["Transport overload", 68, "Route B remains overloaded unless shuttle is added."],
                ["Innovation momentum", 92, "AI and Education ideas show strongest demo readiness."]
              ].map(([title, score, description]) => (
                <div key={String(title)} className="rounded-xl border border-border/70 bg-background/45 p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">{String(title)}</p>
                    <ScoreBadge score={Number(score)} />
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{String(description)}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
          <Card>
            <CardHeader><CardTitle>System architecture visual</CardTitle></CardHeader>
            <CardContent>
              <div className="grid gap-3 md:grid-cols-6">
                {architecture.map((block, index) => (
                  <div key={block} className="relative rounded-xl border border-border/70 bg-gradient-to-br from-cyan-500/10 to-violet-500/10 p-4 text-center">
                    <Layers3 className="mx-auto mb-2 h-5 w-5 text-cyan-500" />
                    <p className="text-sm font-semibold">{block}</p>
                    {index < architecture.length - 1 ? <ArrowRight className="absolute -right-4 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-muted-foreground md:block" /> : null}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>AI insights cards</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {adminInsights.slice(0, 3).map((insight) => <AIInsightCard key={insight.id} insight={insight} />)}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export function AssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: "Hi, I am CampusOS AI. Ask me to find at-risk students, suggest teammates, optimize timetable, analyze placements, improve an idea, or generate an admin report." }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function ask(prompt: string) {
    if (!prompt.trim()) return;
    setMessages((current) => [...current, { role: "user", content: prompt }]);
    setInput("");
    setLoading(true);
    try {
      const response = await fetch("/api/ai/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt })
      });
      const data = (await response.json()) as { response: string };
      setMessages((current) => [...current, { role: "assistant", content: data.response }]);
    } catch {
      setMessages((current) => [...current, { role: "assistant", content: "Local assistant fallback is unavailable for this request. Try a quick prompt again." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppShell>
      <div className="space-y-6">
        <PageHeader
          eyebrow="AI Assistant"
          title="Chat with the campus intelligence layer"
          description="Uses an optional OpenAI-compatible integration when configured, and safely falls back to a local explainable rule engine."
        />
        <div className="grid gap-4 lg:grid-cols-[0.72fr_1.28fr]">
          <Card>
            <CardHeader><CardTitle>Quick prompts</CardTitle></CardHeader>
            <CardContent className="grid gap-2">
              {demoPrompts.map((prompt) => (
                <Button key={prompt} variant="outline" className="justify-start whitespace-normal text-left" onClick={() => ask(prompt)}>
                  <Sparkles className="h-4 w-4" />
                  {prompt}
                </Button>
              ))}
            </CardContent>
          </Card>

          <Card className="min-h-[620px]">
            <CardHeader><CardTitle className="flex items-center gap-2"><Bot className="h-5 w-5 text-cyan-500" /> CampusOS AI</CardTitle></CardHeader>
            <CardContent className="flex min-h-[520px] flex-col">
              <div className="flex-1 space-y-3 overflow-y-auto rounded-xl border border-border/70 bg-background/45 p-4">
                {messages.map((message, index) => (
                  <div key={index} className={message.role === "user" ? "ml-auto max-w-[86%] rounded-xl bg-primary px-4 py-3 text-sm text-primary-foreground" : "max-w-[90%] rounded-xl bg-muted px-4 py-3 text-sm"}>
                    <pre className="whitespace-pre-wrap font-sans leading-6">{message.content}</pre>
                  </div>
                ))}
                {loading ? <div className="max-w-[70%] rounded-xl bg-muted px-4 py-3 text-sm text-muted-foreground">Thinking through campus data...</div> : null}
              </div>
              <form
                className="mt-3 flex gap-2"
                onSubmit={(event) => {
                  event.preventDefault();
                  ask(input);
                }}
              >
                <Input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask CampusOS AI..." />
                <Button type="submit" variant="premium"><Send className="h-4 w-4" /></Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

export function NotificationsPage() {
  const [items, setItems] = useState<NotificationItem[]>(initialNotifications);
  const unread = items.filter((item) => !item.read).length;

  return (
    <AppShell>
      <div className="space-y-6">
        <PageHeader
          eyebrow="Notifications"
          title="Real-time style campus notifications and smart alerts"
          description="Priority alerts across attendance, placement, hostel, transport, events, innovation, and hackathons."
        >
          <Button variant="outline" onClick={() => setItems((current) => current.map((item) => ({ ...item, read: true })))}>
            Mark all read
          </Button>
        </PageHeader>
        <div className="grid gap-4 md:grid-cols-4">
          <StatCard title="Unread alerts" value={unread} icon={BellRing} tone="rose" />
          <StatCard title="Critical" value={items.filter((item) => item.priority === "Critical").length} icon={Sparkles} tone="amber" />
          <StatCard title="Categories" value={7} icon={Layers3} tone="cyan" />
          <StatCard title="AI alerts" value={items.length} icon={Bot} tone="violet" />
        </div>
        <div className="grid gap-3">
          {items.map((notification) => (
            <NotificationCard
              key={notification.id}
              notification={notification}
              onMarkRead={(id) => setItems((current) => current.map((item) => (item.id === id ? { ...item, read: true } : item)))}
            />
          ))}
        </div>
      </div>
    </AppShell>
  );
}

export function PitchPage() {
  const health = calculateCampusHealthScore();

  return (
    <AppShell>
      <div className="space-y-6">
        <PageHeader
          eyebrow="Final Presentation Page"
          title="CampusOS AI pitch board"
          description="A concise 3-minute presentation route for judges: problem, solution, architecture, AI, tech stack, innovation, ethics, and future scope."
        />

        <div className="grid gap-4 md:grid-cols-3">
          <StatCard title="Campus Health Score" value={health} icon={BrainCircuit} tone="cyan" />
          <StatCard title="AI/ML workflows" value="8" icon={Sparkles} tone="violet" />
          <StatCard title="Synthetic records" value={`${students.length}+`} icon={Database} tone="emerald" />
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <PitchCard title="Problem Statement" badge="Problem">
            Campuses run on fragmented portals for attendance, academics, placements, logistics, events, and innovation. Students miss collaboration and mentorship
            opportunities, while administrators lack a unified intelligence layer for fast decisions.
          </PitchCard>
          <PitchCard title="Solution Architecture" badge="Solution">
            CampusOS AI brings role-aware dashboards, API routes, Prisma models, synthetic seed data, explainable AI services, analytics, notifications, and a
            demo-ready assistant into one scalable Next.js platform.
          </PitchCard>
        </div>

        <Card>
          <CardHeader><CardTitle>System Architecture Visual</CardTitle></CardHeader>
          <CardContent>
            <div className="grid gap-3 md:grid-cols-6">
              {architecture.map((block, index) => (
                <div key={block} className="relative rounded-xl border border-border/70 bg-gradient-to-br from-cyan-500/10 to-violet-500/10 p-4 text-center">
                  <Layers3 className="mx-auto mb-2 h-5 w-5 text-cyan-500" />
                  <p className="text-sm font-semibold">{block}</p>
                  {index < architecture.length - 1 ? <ArrowRight className="absolute -right-4 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-muted-foreground md:block" /> : null}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 lg:grid-cols-3">
          <PitchCard title="AI/ML Integration" badge="Explainable AI">
            Performance prediction, teammate recommendation, mentor matching, startup success scoring, timetable optimization, placement readiness, and admin
            insight generation are implemented with clear reasoning, plus OpenCV-powered classroom attendance and engagement monitoring.
          </PitchCard>
          <PitchCard title="Tech Stack" badge="Production MVP">
            Next.js 14 App Router, TypeScript, Tailwind, ShadCN-style components, Framer Motion, Lucide icons, Recharts, Zustand, Prisma, SQLite, API routes, and
            optional OpenAI-compatible assistant integration.
          </PitchCard>
          <PitchCard title="Innovation" badge="Winning Edge">
            A single Campus Health Score, smart alerts, role-based operating dashboards, and collaboration intelligence combine campus operations with startup
            ecosystem growth.
          </PitchCard>
        </div>

        <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-emerald-500" /> Ethical AI & Privacy</CardTitle></CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p><LockKeyhole className="mr-2 inline h-4 w-4 text-emerald-500" /> Uses synthetic data only for the demo.</p>
              <p>No real student surveillance or sensitive personal data.</p>
              <p>Privacy-first design with role-based access control.</p>
              <p>Explainable recommendations show why each AI score was produced.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Future Scope</CardTitle></CardHeader>
            <CardContent className="grid gap-3 md:grid-cols-2">
              {[
                "PostgreSQL and multi-campus tenancy",
                "Real SSO and granular permissions",
                "Mobile app and offline attendance capture",
                "LMS, ERP, transport GPS, and placement CRM integrations",
                "Human-in-the-loop AI governance",
                "National innovation graph across colleges"
              ].map((item) => (
                <div key={item} className="rounded-xl bg-muted/45 p-3 text-sm">{item}</div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

function PitchCard({ title, badge, children }: { title: string; badge: string; children: string }) {
  return (
    <Card>
      <CardContent className="p-6">
        <Badge variant="info">{badge}</Badge>
        <h2 className="mt-4 text-xl font-bold">{title}</h2>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">{children}</p>
      </CardContent>
    </Card>
  );
}
