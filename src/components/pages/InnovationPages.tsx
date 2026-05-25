"use client";

import { useState } from "react";
import { GitBranch, Handshake, Lightbulb, Rocket, Search, Sparkles, ThumbsUp, Trophy, UsersRound } from "lucide-react";
import { AIInsightCard } from "@/components/cards/AIInsightCard";
import { StatCard } from "@/components/cards/StatCard";
import { InnovationChart } from "@/components/charts/InnovationChart";
import { IdeaForm } from "@/components/forms/IdeaForm";
import { TeamForm } from "@/components/forms/TeamForm";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/shared/PageHeader";
import { ProgressStepper } from "@/components/shared/ProgressStepper";
import { ScoreBadge } from "@/components/shared/ScoreBadge";
import { SearchFilterBar } from "@/components/shared/SearchFilterBar";
import { DataTable } from "@/components/tables/DataTable";
import { Badge, Button, Card, CardContent, CardHeader, CardTitle, Input, Select, Textarea } from "@/components/ui";
import { hackathonProblemStatements, hackathonSubmissions, hackathons, mentorRequests, mentors, skillCatalog, startupIdeas as initialIdeas, students, teams } from "@/data/demoData";
import { startupCategories } from "@/lib/constants";
import { matchMentors } from "@/services/ai/mentorMatcher";
import { scoreStartupIdea } from "@/services/ai/startupScorer";
import { buildBalancedTeam, recommendTeammates } from "@/services/ai/teammateRecommender";
import type { StartupIdea } from "@/types";

export function InnovationPage() {
  const [ideas, setIdeas] = useState<StartupIdea[]>(initialIdeas);
  const [category, setCategory] = useState("All Categories");

  const filteredIdeas = ideas.filter((idea) => category === "All Categories" || idea.category === category);
  const topIdea = ideas[0];
  const topScore = scoreStartupIdea(topIdea);

  function upvote(id: string) {
    setIdeas((current) => current.map((idea) => (idea.id === id ? { ...idea, upvotes: idea.upvotes + 1 } : idea)));
  }

  return (
    <AppShell>
      <div className="space-y-6">
        <PageHeader
          eyebrow="Innovation & Startup Hub"
          title="Idea board, startup scoring, and campus innovation leaderboard"
          description="Students submit ideas, upvote projects, get AI improvement suggestions, and build toward mentorship and hackathon readiness."
        />
        <div className="grid gap-4 md:grid-cols-4">
          <StatCard title="Startup ideas" value={ideas.length} icon={Lightbulb} tone="violet" />
          <StatCard title="Prototype ready" value={ideas.filter((idea) => idea.prototypeReady).length} icon={Rocket} tone="emerald" />
          <StatCard title="Mentor-backed" value={ideas.filter((idea) => idea.mentorSupport).length} icon={Handshake} tone="cyan" />
          <StatCard title="Top success score" value={`${topScore.successProbability}%`} icon={Sparkles} tone="amber" />
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_0.82fr]">
          <div className="space-y-4">
            <SearchFilterBar
              search=""
              onSearchChange={() => undefined}
              placeholder="Search ideas"
              filters={[{ label: "Category", value: category, options: ["All Categories", ...startupCategories], onChange: setCategory }]}
            />
            <div className="grid gap-4 md:grid-cols-2">
              {filteredIdeas.map((idea) => {
                const score = scoreStartupIdea(idea);
                return (
                  <Card key={idea.id}>
                    <CardHeader>
                      <div className="flex items-start justify-between gap-3">
                        <CardTitle>{idea.title}</CardTitle>
                        <ScoreBadge score={score.successProbability} suffix="%" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Badge variant="violet">{idea.category}</Badge>
                      <p className="mt-3 text-sm leading-6 text-muted-foreground">{idea.description}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {idea.prototypeReady ? <Badge variant="success">Prototype</Badge> : <Badge variant="warning">Needs prototype</Badge>}
                        {idea.mentorSupport ? <Badge variant="success">Mentor support</Badge> : <Badge variant="outline">Needs mentor</Badge>}
                      </div>
                      <div className="mt-4 flex items-center justify-between">
                        <p className="text-xs text-muted-foreground">By {idea.ownerName}</p>
                        <Button variant="outline" size="sm" onClick={() => upvote(idea.id)}><ThumbsUp className="h-4 w-4" /> {idea.upvotes}</Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          <div className="space-y-4">
            <Card>
              <CardHeader><CardTitle>Submit startup idea</CardTitle></CardHeader>
              <CardContent><IdeaForm onCreate={(idea) => setIdeas((current) => [idea, ...current])} /></CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>AI idea improvement suggestions</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {topScore.suggestions.map((suggestion) => (
                  <AIInsightCard key={suggestion} insight={{ id: suggestion, title: "Improve top idea", message: suggestion, category: "Startup scoring", impact: "Medium" }} />
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <InnovationChart />
          <Card>
            <CardHeader><CardTitle>Innovation leaderboard</CardTitle></CardHeader>
            <CardContent>
              <DataTable
                data={[...ideas].sort((a, b) => b.upvotes - a.upvotes).slice(0, 7)}
                columns={[
                  { header: "Idea", cell: (idea) => <div><p className="font-medium">{idea.title}</p><p className="text-xs text-muted-foreground">{idea.ownerName}</p></div> },
                  { header: "Category", cell: (idea) => <Badge variant="outline">{idea.category}</Badge> },
                  { header: "Upvotes", cell: (idea) => <Badge variant="success">{idea.upvotes}</Badge> },
                  { header: "AI success", cell: (idea) => <ScoreBadge score={scoreStartupIdea(idea).successProbability} suffix="%" /> }
                ]}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

export function TeamBuilderPage() {
  const [skill, setSkill] = useState("All Skills");
  const [department, setDepartment] = useState("All Departments");
  const [availability, setAvailability] = useState("All Availability");
  const [domain, setDomain] = useState("AI");
  const lead = students[0];
  const recommendations = recommendTeammates(lead, domain, students);
  const balancedTeam = buildBalancedTeam(lead, domain, students);

  const filtered = students.filter((student) => {
    const skillMatch = skill === "All Skills" || student.skills.includes(skill);
    const deptMatch = department === "All Departments" || student.department === department;
    const availabilityMatch = availability === "All Availability" || student.availability === availability;
    return skillMatch && deptMatch && availabilityMatch;
  });

  return (
    <AppShell>
      <div className="space-y-6">
        <PageHeader
          eyebrow="Team Formation System"
          title="AI teammate recommendation and balanced hackathon teams"
          description="Match students by skills, interests, department diversity, availability, and domain fit with clear reasoning."
        />
        <div className="grid gap-4 md:grid-cols-4">
          <StatCard title="Student profiles" value={students.length} icon={UsersRound} tone="cyan" />
          <StatCard title="Skill graph nodes" value={skillCatalog.length} icon={GitBranch} tone="indigo" />
          <StatCard title="Balanced team score" value={`${balancedTeam.compatibilityScore}%`} icon={Sparkles} tone="emerald" />
          <StatCard title="Recommended teammates" value={recommendations.length} icon={Trophy} tone="violet" />
        </div>

        <SearchFilterBar
          search=""
          onSearchChange={() => undefined}
          placeholder="Search students"
          filters={[
            { label: "Skill", value: skill, options: ["All Skills", ...skillCatalog], onChange: setSkill },
            { label: "Department", value: department, options: ["All Departments", ...Array.from(new Set(students.map((student) => student.department)))], onChange: setDepartment },
            { label: "Availability", value: availability, options: ["All Availability", "High", "Medium", "Low"], onChange: setAvailability }
          ]}
        />

        <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
          <Card>
            <CardHeader><CardTitle>Create team</CardTitle></CardHeader>
            <CardContent><TeamForm /></CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Recommended balanced team for hackathons</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="rounded-xl bg-muted/45 p-4">
                <p className="font-semibold">Lead: {balancedTeam.lead.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">Skill coverage: {balancedTeam.coverage.join(", ")}</p>
              </div>
              {balancedTeam.teammates.map((item) => (
                <div key={item.student.id} className="rounded-xl border border-border/70 bg-background/45 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold">{item.student.name}</p>
                      <p className="text-xs text-muted-foreground">{item.student.departmentCode} · {item.student.skills.join(", ")}</p>
                    </div>
                    <ScoreBadge score={item.compatibilityScore} suffix="%" />
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">Why recommended: {item.reasoning.join(" ")}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader><CardTitle>Student profile directory</CardTitle></CardHeader>
          <CardContent>
            <DataTable
              data={filtered.slice(0, 12)}
              columns={[
                { header: "Student", cell: (student) => <div><p className="font-medium">{student.name}</p><p className="text-xs text-muted-foreground">{student.rollNumber}</p></div> },
                { header: "Department", cell: (student) => <Badge variant="outline">{student.departmentCode}</Badge> },
                { header: "Availability", cell: (student) => <Badge variant={student.availability === "High" ? "success" : student.availability === "Medium" ? "warning" : "secondary"}>{student.availability}</Badge> },
                { header: "Skills", cell: (student) => <div className="flex flex-wrap gap-1">{student.skills.slice(0, 4).map((item) => <Badge key={item} variant="secondary">{item}</Badge>)}</div> }
              ]}
            />
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}

export function MentorsPage() {
  const [goal, setGoal] = useState("Build an AI startup MVP and validate it with campus users");
  const [category, setCategory] = useState("AI");
  const matches = matchMentors(students[0], goal, category, mentors);

  return (
    <AppShell>
      <div className="space-y-6">
        <PageHeader
          eyebrow="Mentor Matching"
          title="Mentor directory, requests, and AI match explanations"
          description="Students can request mentorship while the system ranks mentors by goals, skills, category, and expertise."
        />
        <div className="grid gap-4 md:grid-cols-4">
          <StatCard title="Mentors" value={mentors.length} icon={Handshake} tone="cyan" />
          <StatCard title="Open requests" value={mentorRequests.filter((request) => request.status === "Pending").length} icon={UsersRound} tone="amber" />
          <StatCard title="Avg rating" value="4.8" icon={Sparkles} tone="emerald" />
          <StatCard title="AI match score" value={`${matches[0].matchScore}%`} icon={Search} tone="violet" />
        </div>

        <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
          <Card>
            <CardHeader><CardTitle>Request mentorship</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <Select value={category} onChange={(event) => setCategory(event.target.value)}>
                {startupCategories.map((item) => <option key={item}>{item}</option>)}
              </Select>
              <Textarea value={goal} onChange={(event) => setGoal(event.target.value)} />
              <Button variant="premium" className="w-full"><Handshake className="h-4 w-4" /> Request best mentor</Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>AI mentor matches</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {matches.slice(0, 4).map((match) => (
                <div key={match.mentor.id} className="rounded-xl border border-border/70 bg-background/45 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold">{match.mentor.name}</p>
                      <p className="text-sm text-muted-foreground">{match.mentor.expertise.join(", ")}</p>
                    </div>
                    <ScoreBadge score={match.matchScore} suffix="%" />
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">Why this mentor: {match.explanation.join(" ")}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          {mentors.map((mentor) => (
            <Card key={mentor.id}>
              <CardHeader><CardTitle>{mentor.name}</CardTitle></CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{mentor.portfolio}</p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {mentor.expertise.map((item) => <Badge key={item} variant="secondary">{item}</Badge>)}
                </div>
                <p className="mt-3 text-xs text-muted-foreground">{mentor.availability}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

export function HackathonsPage() {
  const [githubUrl, setGithubUrl] = useState("https://github.com/demo/campusos-ai");
  const [demoUrl, setDemoUrl] = useState("https://campusos-ai.local");
  const [technical, setTechnical] = useState(88);
  const [innovation, setInnovation] = useState(90);
  const [ai, setAi] = useState(92);
  const [presentation, setPresentation] = useState(84);
  const [liveDemo, setLiveDemo] = useState(86);
  const estimatedScore = Math.round(technical * 0.25 + innovation * 0.2 + ai * 0.2 + presentation * 0.15 + liveDemo * 0.15 + 88 * 0.05);

  return (
    <AppShell>
      <div className="space-y-6">
        <PageHeader
          eyebrow="Hackathon Portal"
          title="Problem statements, team registration, submissions, and AI judging score"
          description="A full hackathon workflow with round progress, GitHub submission, and explainable demo scoring."
        />
        <div className="grid gap-4 md:grid-cols-4">
          <StatCard title="Active hackathons" value={hackathons.filter((hackathon) => hackathon.status === "Live").length} icon={Trophy} tone="violet" />
          <StatCard title="Registered teams" value={teams.length} icon={UsersRound} tone="cyan" />
          <StatCard title="Problem statements" value={hackathonProblemStatements.length} icon={Lightbulb} tone="amber" />
          <StatCard title="AI score estimate" value={estimatedScore} icon={Sparkles} tone="emerald" />
        </div>

        <ProgressStepper
          steps={[
            { title: "Idea Validation & Architecture Review", status: "complete", description: "Problem clarity, architecture, data model, and AI plan." },
            { title: "Prototype & Technical Evaluation", status: "current", description: "Working UI, APIs, seed data, and AI services." },
            { title: "Final Demo & Presentation", status: "upcoming", description: "Live flow, pitch, scalability, ethics, and future scope." }
          ]}
        />

        <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
          <Card>
            <CardHeader><CardTitle>Active hackathons and problem statements</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {hackathons.map((hackathon) => (
                <div key={hackathon.id} className="rounded-xl border border-border/70 bg-background/45 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-semibold">{hackathon.title}</p>
                      <p className="text-sm text-muted-foreground">{hackathon.theme} · {hackathon.startDate} to {hackathon.endDate}</p>
                    </div>
                    <Badge variant={hackathon.status === "Live" ? "success" : "info"}>{hackathon.status}</Badge>
                  </div>
                  <div className="mt-3 grid gap-2">
                    {hackathonProblemStatements.filter((item) => item.hackathonId === hackathon.id).map((problem) => (
                      <div key={problem.id} className="rounded-lg bg-muted/50 p-3 text-sm">
                        <p className="font-medium">{problem.title}</p>
                        <p className="text-xs text-muted-foreground">{problem.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Team registration and submission tracker</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <Input value="Neural Nexus" readOnly />
              <Input value={githubUrl} onChange={(event) => setGithubUrl(event.target.value)} placeholder="GitHub link" />
              <Input value={demoUrl} onChange={(event) => setDemoUrl(event.target.value)} placeholder="Demo URL" />
              <Button variant="premium" className="w-full">Submit project</Button>
              <div className="rounded-xl bg-muted/45 p-3 text-sm">
                Current submission: {hackathonSubmissions[0].githubUrl}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader><CardTitle>AI project scoring assistant</CardTitle></CardHeader>
          <CardContent className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="space-y-3">
              {[
                ["Technical Implementation", technical, setTechnical],
                ["Innovation", innovation, setInnovation],
                ["AI/ML Integration", ai, setAi],
                ["Presentation", presentation, setPresentation],
                ["Live Demo", liveDemo, setLiveDemo]
              ].map(([label, value, setter]) => (
                <label key={String(label)} className="block text-sm">
                  <span className="mb-2 flex justify-between"><span>{String(label)}</span><span>{Number(value)}</span></span>
                  <input className="w-full accent-cyan-500" type="range" min="40" max="100" value={Number(value)} onChange={(event) => (setter as (value: number) => void)(Number(event.target.value))} />
                </label>
              ))}
            </div>
            <div className="rounded-xl border border-border/70 bg-background/45 p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm text-muted-foreground">Estimated judging score</p>
                  <p className="text-5xl font-black">{estimatedScore}</p>
                </div>
                <ScoreBadge score={estimatedScore} />
              </div>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                Why this score? Technical implementation, innovation, AI integration, presentation, live demo confidence, and future scope are weighted using a
                transparent rubric. Strongest factor right now: AI/ML integration with explainable scoring across modules.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
