import type { CampusEvent, Club } from "@/types";

export const clubs: Club[] = [
  {
    id: "club-1",
    name: "Campus Pulse Lab",
    category: "Technology",
    lead: "Dr. Raghav Sharma",
    description: "Builds smart campus prototypes with student squads.",
    members: 142,
    engagement: 88
  },
  {
    id: "club-2",
    name: "Neural Founders Club",
    category: "Innovation",
    lead: "Prof. Isha Kulkarni",
    description: "Startup discovery, founder circles, and demo nights.",
    members: 118,
    engagement: 92
  },
  {
    id: "club-3",
    name: "Green Mobility Cell",
    category: "Sustainability",
    lead: "Dr. Tarun Pillai",
    description: "Campus transport, energy, and sustainability projects.",
    members: 86,
    engagement: 79
  },
  {
    id: "club-4",
    name: "Design & Debate Studio",
    category: "Communication",
    lead: "Prof. Zoya Ali",
    description: "Pitch craft, storytelling, UX, and public speaking.",
    members: 104,
    engagement: 83
  }
];

export const events: CampusEvent[] = [
  {
    id: "event-1",
    title: "Smart Campus Build Night",
    club: "Campus Pulse Lab",
    category: "Workshop",
    date: "2026-05-27",
    location: "Innovation Studio",
    capacity: 160,
    registeredCount: 122
  },
  {
    id: "event-2",
    title: "Founder Friday: Zero to MVP",
    club: "Neural Founders Club",
    category: "Startup",
    date: "2026-05-29",
    location: "Incubation Hall",
    capacity: 120,
    registeredCount: 94
  },
  {
    id: "event-3",
    title: "Green Transit Sprint",
    club: "Green Mobility Cell",
    category: "Hack Sprint",
    date: "2026-06-02",
    location: "Mobility Lab",
    capacity: 90,
    registeredCount: 71
  },
  {
    id: "event-4",
    title: "Pitch Arena",
    club: "Design & Debate Studio",
    category: "Competition",
    date: "2026-06-05",
    location: "Auditorium A",
    capacity: 250,
    registeredCount: 203
  }
];
