import type { Hackathon, HackathonProblemStatement, HackathonSubmission, Team } from "@/types";

export const hackathons: Hackathon[] = [
  {
    id: "hack-1",
    title: "National Smart Campus Innovation Challenge",
    theme: "AI for connected campuses",
    startDate: "2026-05-25",
    endDate: "2026-05-27",
    status: "Live"
  },
  {
    id: "hack-2",
    title: "Sustainable Mobility Sprint",
    theme: "Transport, energy, and campus carbon optimization",
    startDate: "2026-06-12",
    endDate: "2026-06-14",
    status: "Upcoming"
  }
];

export const hackathonProblemStatements: HackathonProblemStatement[] = [
  {
    id: "ps-1",
    hackathonId: "hack-1",
    title: "Unified National Smart Campus Operating System",
    description: "One operating layer for academics, logistics, alerts, dashboards, and role-aware decision-making.",
    domain: "Campus Operations"
  },
  {
    id: "ps-2",
    hackathonId: "hack-1",
    title: "AI-Powered Student Collaboration, Startup & Innovation Ecosystem",
    description: "AI matching for teams, mentors, startup ideas, hackathons, and employability pathways.",
    domain: "Innovation"
  },
  {
    id: "ps-3",
    hackathonId: "hack-2",
    title: "Route Demand Optimizer",
    description: "Predict peak bus demand and optimize route allocation with explainable suggestions.",
    domain: "Sustainability"
  }
];

export const teams: Team[] = [
  {
    id: "team-1",
    name: "Neural Nexus",
    domain: "AI",
    hackathonId: "hack-1",
    compatibilityScore: 91,
    members: [
      { studentId: "student-1", role: "Team Lead" },
      { studentId: "student-2", role: "ML Engineer" },
      { studentId: "student-8", role: "Product Designer" },
      { studentId: "student-11", role: "Full-stack Engineer" }
    ]
  },
  {
    id: "team-2",
    name: "Campus Circuit",
    domain: "Sustainability",
    hackathonId: "hack-2",
    compatibilityScore: 86,
    members: [
      { studentId: "student-3", role: "Data Analyst" },
      { studentId: "student-5", role: "IoT Lead" },
      { studentId: "student-14", role: "Operations" }
    ]
  }
];

export const hackathonSubmissions: HackathonSubmission[] = [
  {
    id: "sub-1",
    hackathonId: "hack-1",
    teamId: "team-1",
    githubUrl: "https://github.com/demo/campusos-ai",
    demoUrl: "https://campusos-ai.local",
    score: 88
  }
];
