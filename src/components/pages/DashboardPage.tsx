"use client";

import Link from "next/link";
import {
  Activity,
  BedDouble,
  BellRing,
  BriefcaseBusiness,
  Bus,
  CalendarDays,
  Camera,
  Eye,
  GraduationCap,
  Lightbulb,
  ScanFace,
  Sparkles,
  Trophy,
  UsersRound
} from "lucide-react";
import { AIInsightCard } from "@/components/cards/AIInsightCard";
import { StatCard } from "@/components/cards/StatCard";
import { AttendanceChart } from "@/components/charts/AttendanceChart";
import { CampusHealthChart } from "@/components/charts/CampusHealthChart";
import { InnovationChart } from "@/components/charts/InnovationChart";
import { PlacementChart } from "@/components/charts/PlacementChart";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/shared/PageHeader";
import { ScoreBadge } from "@/components/shared/ScoreBadge";
import { Badge, Card, CardContent, CardHeader, CardTitle, Progress } from "@/components/ui";
import { aiInsights, events, placementDrives, startupIdeas, students, timetableSlots } from "@/data/demoData";
import { buildDemoClassroom } from "@/data/vision";
import { useAuthStore } from "@/store/authStore";
import { calculatePlacementReadiness } from "@/services/ai/placementReadiness";
import { getAtRiskStudents } from "@/services/ai/performancePredictor";
import { recommendTeammates } from "@/services/ai/teammateRecommender";
import { getDashboardMetrics, generateSmartAlerts } from "@/services/analytics/campusMetrics";

export function DashboardPage() {
  const role = useAuthStore((state) => state.user?.role ?? state.role);
  const metrics = getDashboardMetrics();
  const alerts = generateSmartAlerts();
  const vision = buildDemoClassroom();

  return (
    <AppShell>
      <div className="space-y-6">
        <PageHeader
          eyebrow={`${role} Workspace`}
          title="Campus command dashboard"
          description="A role-aware operating view across academics, placements, hostels, transport, events, innovation, alerts, and AI recommendations."
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard title="Campus health score" value={metrics.campusHealth} change="Attendance, placements, engagement, hostel, transport, innovation" icon={Activity} tone="cyan" />
          <StatCard title="Attendance overview" value={`${metrics.averageAttendance}%`} change="2 departments need action" icon={GraduationCap} tone="indigo" />
          <StatCard title="Placement stats" value={`${metrics.placementRate}%`} change={`${placementDrives.length} active/upcoming drives`} icon={BriefcaseBusiness} tone="emerald" />
          <StatCard title="Active hackathons" value={metrics.activeHackathons} change="Final round tracker enabled" icon={Trophy} tone="violet" />
        </div>

        <RoleDashboard role={role} />

        <Card className="overflow-hidden border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 via-background to-emerald-500/10">
          <CardContent className="grid gap-5 p-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <Badge variant="info">New AI + OpenCV module</Badge>
              <h2 className="mt-3 text-xl font-bold tracking-normal">Smart Classroom Engagement</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Vision attendance, board-attention signals, confidence checks, and supportive engagement alerts for CSE-A Year 2.
              </p>
              <Link className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-cyan-600 dark:text-cyan-300" href="/smart-classroom">
                Open Smart Classroom <ScanFace className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-4">
              <div className="rounded-lg border border-border/70 bg-background/70 p-4">
                <Eye className="mb-3 h-5 w-5 text-cyan-500" />
                <p className="text-xs text-muted-foreground">Avg engagement</p>
                <p className="mt-1 text-2xl font-bold">{vision.averageEngagement}%</p>
              </div>
              <div className="rounded-lg border border-border/70 bg-background/70 p-4">
                <Camera className="mb-3 h-5 w-5 text-emerald-500" />
                <p className="text-xs text-muted-foreground">Vision confidence</p>
                <p className="mt-1 text-2xl font-bold">{vision.attendanceConfidence}%</p>
              </div>
              <div className="rounded-lg border border-border/70 bg-background/70 p-4">
                <BellRing className="mb-3 h-5 w-5 text-amber-500" />
                <p className="text-xs text-muted-foreground">Warnings</p>
                <p className="mt-1 text-2xl font-bold">{vision.warningsCount}</p>
              </div>
              <div className="rounded-lg border border-border/70 bg-background/70 p-4">
                <UsersRound className="mb-3 h-5 w-5 text-violet-500" />
                <p className="text-xs text-muted-foreground">Manual review</p>
                <p className="mt-1 text-2xl font-bold">{vision.manualReviewCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 xl:grid-cols-[1fr_0.9fr]">
          <div className="grid gap-4 lg:grid-cols-2">
            <AttendanceChart />
            <PlacementChart />
          </div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BellRing className="h-5 w-5 text-rose-500" />
                Smart alerts
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {alerts.map((alert, index) => (
                <div key={alert} className="flex items-start gap-3 rounded-xl border border-border/70 bg-background/45 p-3">
                  <Badge variant={index < 2 ? "danger" : "warning"}>{index < 2 ? "High" : "AI"}</Badge>
                  <p className="text-sm leading-5">{alert}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Upcoming events</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {events.slice(0, 3).map((event) => (
                <div key={event.id} className="rounded-xl bg-muted/45 p-3">
                  <p className="text-sm font-semibold">{event.title}</p>
                  <p className="text-xs text-muted-foreground">{event.date} · {event.location}</p>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Innovation leaderboard</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {startupIdeas.slice(0, 3).map((idea, index) => (
                <div key={idea.id} className="flex items-center justify-between rounded-xl bg-muted/45 p-3">
                  <div>
                    <p className="text-sm font-semibold">{index + 1}. {idea.title}</p>
                    <p className="text-xs text-muted-foreground">{idea.category} · {idea.ownerName}</p>
                  </div>
                  <Badge variant="success">{idea.upvotes}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>AI recommendations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {aiInsights.slice(0, 3).map((insight) => (
                <AIInsightCard key={insight.id} insight={insight} />
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <InnovationChart />
          <CampusHealthChart />
        </div>
      </div>
    </AppShell>
  );
}

function RoleDashboard({ role }: { role: string }) {
  const student = students[0];
  const readiness = calculatePlacementReadiness(student);
  const teammates = recommendTeammates(student, "AI", students).slice(0, 3);
  const atRisk = getAtRiskStudents(students).slice(0, 4);

  if (role === "Admin") {
    return (
      <div className="grid gap-4 lg:grid-cols-4">
        <StatCard title="Total students" value={students.length} icon={UsersRound} tone="indigo" change="Synthetic national campus cohort" />
        <StatCard title="Hostel occupancy" value="80%" icon={BedDouble} tone="emerald" change="1 maintenance room flagged" />
        <StatCard title="Transport usage" value="87%" icon={Bus} tone="amber" change="Route B is over capacity" />
        <StatCard title="Club engagement" value="86%" icon={CalendarDays} tone="violet" change="4 active high-signal clubs" />
      </div>
    );
  }

  if (role === "Faculty") {
    return (
      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader><CardTitle>At-risk students</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {atRisk.map(({ student: row, prediction }) => (
              <div key={row.id} className="flex items-center justify-between rounded-xl bg-muted/45 p-3">
                <div>
                  <p className="text-sm font-semibold">{row.name}</p>
                  <p className="text-xs text-muted-foreground">{row.departmentCode} · attendance {row.attendancePercentage}%</p>
                </div>
                <ScoreBadge score={prediction.predictedScore} />
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Today's timetable</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {timetableSlots.slice(0, 3).map((slot) => (
              <div key={slot.id} className="rounded-xl bg-muted/45 p-3 text-sm">
                <p className="font-semibold">{slot.subject}</p>
                <p className="text-xs text-muted-foreground">{slot.time} · {slot.room}</p>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>AI performance prediction</CardTitle></CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Class risk clusters are concentrated in attendance below 70% plus internal marks below 65.</p>
            <Progress value={68} className="mt-4" />
          </CardContent>
        </Card>
      </div>
    );
  }

  if (role === "Mentor") {
    return (
      <div className="grid gap-4 lg:grid-cols-3">
        {startupIdeas.slice(0, 3).map((idea) => (
          <Card key={idea.id}>
            <CardHeader><CardTitle>{idea.title}</CardTitle></CardHeader>
            <CardContent>
              <Badge variant="violet">{idea.category}</Badge>
              <p className="mt-3 text-sm text-muted-foreground">{idea.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (role === "Placement Officer") {
    return (
      <div className="grid gap-4 lg:grid-cols-3">
        <StatCard title="Eligible students" value="148" icon={UsersRound} tone="emerald" change="Across 4 active company drives" />
        <StatCard title="Skill gap risk" value="23%" icon={Sparkles} tone="amber" change="Cloud + SQL gaps most common" />
        <StatCard title="Resume readiness" value="76%" icon={BriefcaseBusiness} tone="cyan" change="42 resumes need final polish" />
      </div>
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-4">
      <StatCard title="My attendance" value={`${student.attendancePercentage}%`} icon={GraduationCap} tone="cyan" change="AI warning threshold is 70%" />
      <StatCard title="Placement readiness" value={readiness.score} icon={BriefcaseBusiness} tone="emerald" change={readiness.recommendedRoles[0]} />
      <StatCard title="Recommended teammates" value={teammates.length} icon={UsersRound} tone="violet" change={teammates[0]?.student.name} />
      <StatCard title="Startup ideas" value="2" icon={Lightbulb} tone="amber" change="1 idea is mentor-backed" />
    </div>
  );
}
