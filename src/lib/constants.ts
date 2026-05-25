import type { Role } from "@/types";

export const roleHome: Record<Role, string> = {
  Student: "/dashboard",
  Faculty: "/dashboard",
  Admin: "/dashboard",
  Mentor: "/dashboard",
  "Placement Officer": "/dashboard"
};

export const navigationGroups = [
  {
    label: "Overview",
    items: [
      { title: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },
      { title: "Pitch", href: "/pitch", icon: "Presentation" }
    ]
  },
  {
    label: "Campus Operations",
    items: [
      { title: "Academics", href: "/academics", icon: "GraduationCap" },
      { title: "Attendance", href: "/attendance", icon: "ClipboardCheck" },
      { title: "Smart Classroom", href: "/smart-classroom", icon: "ScanFace" },
      { title: "Hostel & Transport", href: "/hostel-transport", icon: "Bus" },
      { title: "Placements", href: "/placements", icon: "BriefcaseBusiness" },
      { title: "Events & Clubs", href: "/events", icon: "CalendarDays" }
    ]
  },
  {
    label: "Innovation",
    items: [
      { title: "Startup Hub", href: "/innovation", icon: "Lightbulb" },
      { title: "Team Builder", href: "/team-builder", icon: "UsersRound" },
      { title: "Mentors", href: "/mentors", icon: "Handshake" },
      { title: "Hackathons", href: "/hackathons", icon: "Trophy" }
    ]
  },
  {
    label: "AI Intelligence",
    items: [
      { title: "Analytics", href: "/analytics", icon: "ChartNoAxesCombined" },
      { title: "AI Assistant", href: "/assistant", icon: "Bot" },
      { title: "Notifications", href: "/notifications", icon: "Bell" }
    ]
  }
];

export const demoPrompts = [
  "Find at-risk students",
  "Suggest best teammates for a hackathon",
  "Optimize tomorrow's timetable",
  "Analyze placement readiness",
  "Which students were distracted today?",
  "Show attendance confidence issues",
  "Find students needing manual review",
  "Generate classroom engagement report",
  "Suggest actions for low engagement",
  "Improve this startup idea",
  "Generate admin report"
];

export const startupCategories = [
  "AI",
  "FinTech",
  "Healthcare",
  "Education",
  "Sustainability",
  "Campus Life",
  "Social Impact",
  "Blockchain"
];
