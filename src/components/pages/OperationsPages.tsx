"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  AlertTriangle,
  BedDouble,
  BriefcaseBusiness,
  Bus,
  CalendarPlus,
  CheckCircle2,
  ClipboardCheck,
  Download,
  GraduationCap,
  MapPin,
  Plus,
  Route,
  ScanFace,
  ShieldCheck,
  Sparkles,
  UsersRound
} from "lucide-react";
import { AIInsightCard } from "@/components/cards/AIInsightCard";
import { StatCard } from "@/components/cards/StatCard";
import { AttendanceChart } from "@/components/charts/AttendanceChart";
import { DepartmentPerformanceChart } from "@/components/charts/DepartmentPerformanceChart";
import { PlacementChart } from "@/components/charts/PlacementChart";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/shared/PageHeader";
import { ScoreBadge } from "@/components/shared/ScoreBadge";
import { SearchFilterBar } from "@/components/shared/SearchFilterBar";
import { DataTable } from "@/components/tables/DataTable";
import { StudentTable } from "@/components/tables/StudentTable";
import { Badge, Button, Card, CardContent, CardHeader, CardTitle, Progress, Textarea } from "@/components/ui";
import { EventForm } from "@/components/forms/EventForm";
import {
  clubs,
  departments,
  events as initialEvents,
  hostelRooms,
  placementDrives,
  students,
  timetableSlots,
  transportRoutes
} from "@/data/demoData";
import { buildDemoClassroom } from "@/data/vision";
import { useAuthStore } from "@/store/authStore";
import { getAtRiskStudents, predictPerformance } from "@/services/ai/performancePredictor";
import { calculatePlacementReadiness } from "@/services/ai/placementReadiness";
import { optimizeTimetable } from "@/services/ai/timetableOptimizer";
import type { CampusEvent } from "@/types";

export function AcademicsPage() {
  const atRisk = getAtRiskStudents(students);
  const optimized = optimizeTimetable(timetableSlots);

  return (
    <AppShell>
      <div className="space-y-6">
        <PageHeader
          eyebrow="Academic Management"
          title="Departments, courses, timetable, and AI academic risk"
          description="Track department health, faculty mapping, student performance, timetable optimization, and explainable at-risk detection."
        >
          <Button variant="outline"><Sparkles className="h-4 w-4" /> Optimize timetable</Button>
        </PageHeader>

        <div className="grid gap-4 md:grid-cols-4">
          <StatCard title="Departments" value={departments.length} icon={GraduationCap} tone="cyan" />
          <StatCard title="Faculty mapped" value="5" icon={UsersRound} tone="indigo" />
          <StatCard title="At-risk students" value={atRisk.length} icon={AlertTriangle} tone="rose" />
          <StatCard title="Avg performance" value="82%" icon={CheckCircle2} tone="emerald" />
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <DepartmentPerformanceChart />
          <Card>
            <CardHeader><CardTitle>AI performance prediction</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {students.slice(0, 5).map((student) => {
                const prediction = predictPerformance(student);
                return (
                  <div key={student.id} className="rounded-xl border border-border/70 bg-background/45 p-3">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold">{student.name}</p>
                        <p className="text-xs text-muted-foreground">{prediction.explanation[0]}</p>
                      </div>
                      <ScoreBadge score={prediction.predictedScore} />
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader><CardTitle>Timetable view</CardTitle></CardHeader>
            <CardContent>
              <DataTable
                data={timetableSlots}
                columns={[
                  { header: "Day", cell: (slot) => slot.day },
                  { header: "Time", cell: (slot) => slot.time },
                  { header: "Subject", cell: (slot) => <span className="font-medium">{slot.subject}</span> },
                  { header: "Faculty", cell: (slot) => slot.faculty },
                  { header: "Room", cell: (slot) => <Badge variant="outline">{slot.room}</Badge> }
                ]}
              />
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>AI timetable optimization</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {optimized.suggestions.map((item) => (
                <AIInsightCard key={item.title} insight={{ id: item.title, title: item.title, message: `${item.reason} ${item.impact}`, category: "Timetable", impact: "Medium" }} />
              ))}
            </CardContent>
          </Card>
        </div>

        <div>
          <h2 className="mb-3 text-lg font-semibold">Student performance table</h2>
          <StudentTable students={students.slice(0, 10)} />
        </div>
      </div>
    </AppShell>
  );
}

export function AttendancePage() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All Departments");
  const [subject, setSubject] = useState("All Subjects");
  const [manualMarked, setManualMarked] = useState(false);
  const vision = buildDemoClassroom();
  const manualReview = vision.records.filter((record) => record.attendanceStatus === "Manual Review" || record.attendanceStatus === "Pending");

  const filteredStudents = useMemo(
    () =>
      students.filter((student) => {
        const matchesSearch = `${student.name} ${student.rollNumber}`.toLowerCase().includes(search.toLowerCase());
        const matchesDept = department === "All Departments" || student.department === department;
        return matchesSearch && matchesDept;
      }),
    [department, search]
  );

  return (
    <AppShell>
      <div className="space-y-6">
        <PageHeader
          eyebrow="Attendance Automation"
          title="Attendance monitoring, marking, warnings, and anomaly detection"
          description="Faculty and student views for attendance health, filters, manual marking demo, export UI, and suspicious pattern detection."
        >
          <Button variant="outline"><Download className="h-4 w-4" /> Export CSV</Button>
          <Button variant="premium" onClick={() => setManualMarked(true)}><ClipboardCheck className="h-4 w-4" /> Mark demo attendance</Button>
        </PageHeader>

        <div className="grid gap-4 md:grid-cols-4">
          <StatCard title="Average attendance" value="81%" icon={ClipboardCheck} tone="cyan" />
          <StatCard title="Low attendance" value="6" icon={AlertTriangle} tone="rose" change="Below 70%" />
          <StatCard title="Today's marked" value={manualMarked ? "94%" : "72%"} icon={CheckCircle2} tone="emerald" />
          <StatCard title="Suspicious patterns" value="3" icon={Sparkles} tone="amber" change="Proxy/cluster alerts" />
        </div>

        <Card className="border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 via-background to-emerald-500/10">
          <CardContent className="grid gap-5 p-5 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <Badge variant="info">AI Vision Attendance</Badge>
              <h2 className="mt-3 text-lg font-bold tracking-normal">OpenCV-powered attendance confidence</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Faculty can run camera-based verification, review ambiguous faces, and apply manual overrides when consent or visibility requires it.
              </p>
              <Button asChild variant="premium" className="mt-4">
                <Link href="/smart-classroom">
                  <ScanFace className="h-4 w-4" />
                  Open Smart Classroom
                </Link>
              </Button>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-lg border border-border/70 bg-background/70 p-4">
                <ShieldCheck className="mb-3 h-5 w-5 text-emerald-500" />
                <p className="text-xs text-muted-foreground">Recent result</p>
                <p className="mt-1 text-sm font-semibold">{vision.recentResults[0]}</p>
              </div>
              <div className="rounded-lg border border-border/70 bg-background/70 p-4">
                <AlertTriangle className="mb-3 h-5 w-5 text-amber-500" />
                <p className="text-xs text-muted-foreground">Manual verification</p>
                <p className="mt-1 text-sm font-semibold">{manualReview.map((record) => record.studentName).join(", ")}</p>
              </div>
              <div className="rounded-lg border border-border/70 bg-background/70 p-4">
                <Sparkles className="mb-3 h-5 w-5 text-violet-500" />
                <p className="text-xs text-muted-foreground">Pattern detection</p>
                <p className="mt-1 text-sm font-semibold">Confidence dips and missing-face clusters are flagged for human review.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <SearchFilterBar
          search={search}
          onSearchChange={setSearch}
          placeholder="Search student or roll number"
          filters={[
            { label: "Department", value: department, options: ["All Departments", ...departments.map((item) => item.name)], onChange: setDepartment },
            { label: "Subject", value: subject, options: ["All Subjects", "AI Systems", "Database Engineering", "Product Analytics"], onChange: setSubject }
          ]}
        />

        <div className="grid gap-4 lg:grid-cols-[1fr_0.85fr]">
          <StudentTable students={filteredStudents.slice(0, 12)} />
          <div className="space-y-4">
            <AttendanceChart />
            <Card>
              <CardHeader><CardTitle>AI low-attendance warnings</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {students.filter((student) => student.attendancePercentage < 70).slice(0, 4).map((student) => (
                  <div key={student.id} className="rounded-xl bg-rose-500/10 p-3 text-sm">
                    <p className="font-semibold">{student.name} · {student.attendancePercentage}%</p>
                    <p className="text-xs text-muted-foreground">Suggested action: notify faculty advisor and add attendance recovery plan.</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        <Card>
          <CardHeader><CardTitle>Fraud/suspicious pattern detection demo</CardTitle></CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-3">
            {[
              "Repeated late marks from same lab terminal",
              "Three students absent together across two subjects",
              "Location/time mismatch for one attendance cluster"
            ].map((item) => (
              <div key={item} className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm">{item}</div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}

export function HostelTransportPage() {
  const [issue, setIssue] = useState("");
  const occupancy = Math.round((hostelRooms.reduce((sum, room) => sum + room.occupied, 0) / hostelRooms.reduce((sum, room) => sum + room.capacity, 0)) * 100);

  return (
    <AppShell>
      <div className="space-y-6">
        <PageHeader
          eyebrow="Hostel & Transport"
          title="Occupancy, allocations, bus utilization, and issue operations"
          description="A combined operating screen for wardens, transport managers, and admins with AI route optimization."
        />
        <div className="grid gap-4 md:grid-cols-4">
          <StatCard title="Hostel occupancy" value={`${occupancy}%`} icon={BedDouble} tone="emerald" />
          <StatCard title="Available beds" value="4" icon={CheckCircle2} tone="cyan" />
          <StatCard title="Bus occupancy" value="88%" icon={Bus} tone="amber" />
          <StatCard title="Open issues" value="5" icon={AlertTriangle} tone="rose" />
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader><CardTitle>Room allocation table</CardTitle></CardHeader>
            <CardContent>
              <DataTable
                data={hostelRooms}
                columns={[
                  { header: "Hostel", cell: (room) => room.hostelName },
                  { header: "Room", cell: (room) => <Badge variant="outline">{room.roomNumber}</Badge> },
                  { header: "Occupancy", cell: (room) => `${room.occupied}/${room.capacity}` },
                  { header: "Status", cell: (room) => <Badge variant={room.status === "Maintenance" ? "warning" : room.status === "Full" ? "secondary" : "success"}>{room.status}</Badge> }
                ]}
              />
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Transport route table</CardTitle></CardHeader>
            <CardContent>
              <DataTable
                data={transportRoutes}
                columns={[
                  { header: "Route", cell: (route) => <span className="font-medium">{route.routeName}</span> },
                  { header: "Bus", cell: (route) => route.vehicleNumber },
                  { header: "Occupancy", cell: (route) => `${route.occupancy}/${route.capacity}` },
                  { header: "Efficiency", cell: (route) => <ScoreBadge score={route.efficiency} /> }
                ]}
              />
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader><CardTitle className="flex items-center gap-2"><Route className="h-5 w-5 text-cyan-500" /> AI route optimization suggestion</CardTitle></CardHeader>
            <CardContent className="grid gap-3 md:grid-cols-3">
              {[
                ["Add short-loop shuttle", "Route B is 115% occupied during 8:30 AM peak."],
                ["Shift 10 riders", "Move Tech Park riders near Hostel Loop pickup to Route D."],
                ["Update ETA board", "Route C has spare capacity and a reliable 9-minute ETA."]
              ].map(([title, description]) => (
                <div key={title} className="rounded-xl bg-cyan-500/10 p-4">
                  <p className="font-semibold">{title}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{description}</p>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Issue reporting</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <Textarea value={issue} onChange={(event) => setIssue(event.target.value)} placeholder="Describe hostel or transport issue" />
              <Button variant="premium" className="w-full"><Plus className="h-4 w-4" /> Submit issue</Button>
              <p className="text-xs text-muted-foreground">Demo tracker: {issue ? "Issue ready to submit" : "No draft issue"}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

export function PlacementsPage() {
  const readinessRows = students
    .map((student) => ({ student, readiness: calculatePlacementReadiness(student) }))
    .sort((a, b) => b.readiness.score - a.readiness.score);

  return (
    <AppShell>
      <div className="space-y-6">
        <PageHeader
          eyebrow="Placement Portal"
          title="Company drives, eligibility, skill gaps, and AI readiness"
          description="Placement officers can identify eligible students, skill gaps, resume readiness, and role-fit predictions from one screen."
        />
        <div className="grid gap-4 md:grid-cols-4">
          <StatCard title="Eligible students" value="148" icon={UsersRound} tone="emerald" />
          <StatCard title="Upcoming drives" value={placementDrives.length} icon={BriefcaseBusiness} tone="cyan" />
          <StatCard title="Avg readiness" value="76%" icon={CheckCircle2} tone="indigo" />
          <StatCard title="Skill gap alerts" value="23" icon={AlertTriangle} tone="amber" />
        </div>

        <div className="grid gap-4 lg:grid-cols-4">
          {placementDrives.map((drive) => (
            <Card key={drive.id}>
              <CardHeader>
                <CardTitle>{drive.company}</CardTitle>
              </CardHeader>
              <CardContent>
                <Badge variant={drive.status === "Live" ? "success" : "info"}>{drive.status}</Badge>
                <p className="mt-3 font-semibold">{drive.role}</p>
                <p className="text-sm text-muted-foreground">{drive.package} · CGPA {drive.eligibilityCgpa}+</p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {drive.requiredSkills.map((skill) => <Badge key={skill} variant="secondary">{skill}</Badge>)}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
          <PlacementChart />
          <Card>
            <CardHeader><CardTitle>Eligible students and AI job-role recommendation</CardTitle></CardHeader>
            <CardContent>
              <DataTable
                data={readinessRows.slice(0, 8)}
                columns={[
                  { header: "Student", cell: (row) => <div><p className="font-medium">{row.student.name}</p><p className="text-xs text-muted-foreground">{row.student.departmentCode}</p></div> },
                  { header: "Readiness", cell: (row) => <ScoreBadge score={row.readiness.score} /> },
                  { header: "Best roles", cell: (row) => row.readiness.recommendedRoles.slice(0, 2).join(", ") },
                  { header: "Missing", cell: (row) => row.readiness.missingSkills.length ? row.readiness.missingSkills.join(", ") : "None" }
                ]}
              />
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader><CardTitle>Resume checklist and skill gap analysis</CardTitle></CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-4">
            {["Projects quantified", "GitHub links added", "ATS keywords aligned", "Mock interview complete"].map((item, index) => (
              <div key={item} className="rounded-xl border border-border/70 bg-background/45 p-4">
                <CheckCircle2 className={`mb-3 h-5 w-5 ${index < 2 ? "text-emerald-500" : "text-amber-500"}`} />
                <p className="text-sm font-semibold">{item}</p>
                <Progress value={index < 2 ? 86 : 62} className="mt-3" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}

export function EventsPage() {
  const role = useAuthStore((state) => state.user?.role ?? state.role);
  const [events, setEvents] = useState<CampusEvent[]>(initialEvents);

  function joinEvent(id: string) {
    setEvents((current) => current.map((event) => (event.id === id ? { ...event, joined: true, registeredCount: event.registeredCount + 1 } : event)));
  }

  return (
    <AppShell>
      <div className="space-y-6">
        <PageHeader
          eyebrow="Events & Clubs"
          title="Student engagement, event registration, and club analytics"
          description="Students can join events, admins can create events, and leadership can track participation quality."
        >
          <Button variant="outline"><CalendarPlus className="h-4 w-4" /> Calendar view</Button>
        </PageHeader>

        <div className="grid gap-4 md:grid-cols-4">
          {clubs.map((club) => (
            <Card key={club.id}>
              <CardHeader><CardTitle>{club.name}</CardTitle></CardHeader>
              <CardContent>
                <Badge variant="violet">{club.category}</Badge>
                <p className="mt-3 text-sm text-muted-foreground">{club.description}</p>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span>{club.members} members</span>
                  <ScoreBadge score={club.engagement} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_0.85fr]">
          <Card>
            <CardHeader><CardTitle>Event list and registration</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {events.map((event) => (
                <div key={event.id} className="flex flex-col gap-3 rounded-xl border border-border/70 bg-background/45 p-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="font-semibold">{event.title}</p>
                    <p className="text-sm text-muted-foreground"><MapPin className="mr-1 inline h-3.5 w-3.5" />{event.location} · {event.date}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{event.registeredCount}/{event.capacity} registered</p>
                  </div>
                  <Button variant={event.joined ? "secondary" : "premium"} onClick={() => joinEvent(event.id)} disabled={event.joined}>
                    {event.joined ? "Joined" : "Join event"}
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
          <div className="space-y-4">
            <Card>
              <CardHeader><CardTitle>Participation leaderboard</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {students.slice(0, 5).map((student, index) => (
                  <div key={student.id} className="flex items-center justify-between rounded-xl bg-muted/45 p-3 text-sm">
                    <span>{index + 1}. {student.name}</span>
                    <Badge variant="success">{92 - index * 4} pts</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
            {role === "Admin" ? (
              <Card>
                <CardHeader><CardTitle>Admin create event</CardTitle></CardHeader>
                <CardContent><EventForm onCreate={(event) => setEvents((current) => [event, ...current])} /></CardContent>
              </Card>
            ) : null}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
