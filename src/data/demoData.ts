import type {
  AIInsight,
  AttendanceRecord,
  DemoUser,
  FacultyMember,
  HostelRoom,
  Mentor,
  MentorRequest,
  NotificationItem,
  TimetableSlot,
  TransportRoute
} from "@/types";
import { departments } from "./departments";
import { clubs, events } from "./events";
import { hackathonProblemStatements, hackathonSubmissions, hackathons, teams } from "./hackathons";
import { startupIdeas } from "./innovation";
import { placementDrives } from "./placements";
import { students } from "./students";

export const skillCatalog = [
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "FastAPI",
  "Machine Learning",
  "UI/UX",
  "Cybersecurity",
  "Blockchain",
  "Data Analysis",
  "Public Speaking",
  "Product Design",
  "Cloud Deployment",
  "SQL",
  "GitHub"
];

export const facultyMembers: FacultyMember[] = [
  {
    id: "faculty-1",
    userId: "user-faculty-1",
    name: "Dr. Raghav Sharma",
    email: "faculty1@campusos.ai",
    department: "Computer Science",
    designation: "Associate Professor",
    subjects: ["Data Structures", "AI Systems"],
    classes: ["CSE Year 2", "CSE Year 3"]
  },
  {
    id: "faculty-2",
    userId: "user-faculty-2",
    name: "Prof. Isha Kulkarni",
    email: "faculty2@campusos.ai",
    department: "Artificial Intelligence & Data Science",
    designation: "Assistant Professor",
    subjects: ["Machine Learning", "Data Mining"],
    classes: ["AIDS Year 2", "AIDS Year 4"]
  },
  {
    id: "faculty-3",
    userId: "user-faculty-3",
    name: "Dr. Manav Bose",
    email: "faculty3@campusos.ai",
    department: "Electronics",
    designation: "Associate Professor",
    subjects: ["Embedded Design", "IoT Systems"],
    classes: ["ECE Year 3"]
  },
  {
    id: "faculty-4",
    userId: "user-faculty-4",
    name: "Prof. Zoya Ali",
    email: "faculty4@campusos.ai",
    department: "Information Technology",
    designation: "Assistant Professor",
    subjects: ["Cloud Computing", "Web Engineering"],
    classes: ["IT Year 2", "IT Year 3"]
  },
  {
    id: "faculty-5",
    userId: "user-faculty-5",
    name: "Dr. Tarun Pillai",
    email: "faculty5@campusos.ai",
    department: "Mechanical",
    designation: "Professor",
    subjects: ["Operations Research", "Smart Mobility"],
    classes: ["MECH Year 4"]
  }
];

export const mentors: Mentor[] = [
  {
    id: "mentor-1",
    userId: "user-mentor-1",
    name: "Maya Narang",
    email: "mentor1@campusos.ai",
    expertise: ["AI", "Product Strategy", "Fundraising"],
    availability: "Tue, Thu evenings",
    rating: 4.8,
    portfolio: "Built two AI SaaS startups and mentored 35 student teams."
  },
  {
    id: "mentor-2",
    userId: "user-mentor-2",
    name: "Vikram Sethi",
    email: "mentor2@campusos.ai",
    expertise: ["FinTech", "Cybersecurity", "Compliance"],
    availability: "Weekend office hours",
    rating: 4.7,
    portfolio: "Payments architect with product security and enterprise sales experience."
  },
  {
    id: "mentor-3",
    userId: "user-mentor-3",
    name: "Anika Rao",
    email: "mentor3@campusos.ai",
    expertise: ["Sustainability", "IoT", "Operations"],
    availability: "Mon and Wed afternoons",
    rating: 4.9,
    portfolio: "Urban mobility researcher and climate-tech advisor."
  },
  {
    id: "mentor-4",
    userId: "user-mentor-4",
    name: "Omar Siddiqui",
    email: "mentor4@campusos.ai",
    expertise: ["Education", "UX Research", "Go-to-market"],
    availability: "Friday mornings",
    rating: 4.6,
    portfolio: "EdTech founder focused on student-centered learning products."
  }
];

export const demoUsers: DemoUser[] = [
  {
    id: "user-admin-1",
    name: "Dr. Kavita Raman",
    email: "admin@campusos.ai",
    role: "Admin",
    department: "Computer Science"
  },
  ...facultyMembers.map((faculty) => ({
    id: faculty.userId,
    name: faculty.name,
    email: faculty.email,
    role: "Faculty" as const,
    department: faculty.department
  })),
  ...students.map((student) => ({
    id: student.userId,
    name: student.name,
    email: student.email,
    role: "Student" as const,
    department: student.department
  })),
  ...mentors.map((mentor) => ({
    id: mentor.userId,
    name: mentor.name,
    email: mentor.email,
    role: "Mentor" as const
  })),
  {
    id: "user-placement-1",
    name: "Nitin Placement",
    email: "placement1@campusos.ai",
    role: "Placement Officer",
    department: "Training & Placement"
  },
  {
    id: "user-placement-2",
    name: "Shruti Careers",
    email: "placement2@campusos.ai",
    role: "Placement Officer",
    department: "Training & Placement"
  }
];

export const attendanceRecords: AttendanceRecord[] = students.slice(0, 14).flatMap((student, studentIndex) =>
  ["AI Systems", "Database Engineering", "Product Analytics"].map((subject, subjectIndex) => ({
    id: `att-${studentIndex}-${subjectIndex}`,
    studentId: student.id,
    subject,
    date: `2026-05-${String(18 + subjectIndex).padStart(2, "0")}`,
    status: (studentIndex + subjectIndex) % 6 === 0 ? "Absent" : (studentIndex + subjectIndex) % 9 === 0 ? "Late" : "Present"
  }))
);

export const timetableSlots: TimetableSlot[] = [
  { id: "slot-1", day: "Monday", time: "09:00 - 10:00", subject: "AI Systems", faculty: "Dr. Raghav Sharma", room: "B-201", department: "CSE Year 3" },
  { id: "slot-2", day: "Monday", time: "10:15 - 11:15", subject: "Machine Learning", faculty: "Prof. Isha Kulkarni", room: "AI Lab 2", department: "AIDS Year 2" },
  { id: "slot-3", day: "Tuesday", time: "11:30 - 12:30", subject: "Cloud Computing", faculty: "Prof. Zoya Ali", room: "C-104", department: "IT Year 3" },
  { id: "slot-4", day: "Wednesday", time: "14:00 - 15:00", subject: "Smart Mobility", faculty: "Dr. Tarun Pillai", room: "M-301", department: "MECH Year 4" },
  { id: "slot-5", day: "Thursday", time: "13:00 - 14:00", subject: "Embedded Design", faculty: "Dr. Manav Bose", room: "E-208", department: "ECE Year 3" }
];

export const hostelRooms: HostelRoom[] = [
  { id: "room-1", hostelName: "Aryabhatta", roomNumber: "A-204", capacity: 4, occupied: 4, status: "Full" },
  { id: "room-2", hostelName: "Aryabhatta", roomNumber: "A-212", capacity: 4, occupied: 3, status: "Available" },
  { id: "room-3", hostelName: "Kalpana", roomNumber: "K-118", capacity: 3, occupied: 2, status: "Maintenance", issue: "Water purifier ticket open" },
  { id: "room-4", hostelName: "Raman", roomNumber: "R-305", capacity: 2, occupied: 2, status: "Full" },
  { id: "room-5", hostelName: "Kalpana", roomNumber: "K-221", capacity: 3, occupied: 1, status: "Available" }
];

export const transportRoutes: TransportRoute[] = [
  { id: "route-1", routeName: "Route A - North Gate", vehicleNumber: "BUS-101", capacity: 52, occupancy: 41, efficiency: 91, eta: "7 min" },
  { id: "route-2", routeName: "Route B - Tech Park", vehicleNumber: "BUS-207", capacity: 48, occupancy: 55, efficiency: 73, eta: "14 min" },
  { id: "route-3", routeName: "Route C - Metro Link", vehicleNumber: "BUS-314", capacity: 60, occupancy: 44, efficiency: 88, eta: "9 min" },
  { id: "route-4", routeName: "Route D - Hostel Loop", vehicleNumber: "BUS-419", capacity: 36, occupancy: 29, efficiency: 84, eta: "5 min" }
];

export const mentorRequests: MentorRequest[] = [
  { id: "request-1", studentId: "student-1", mentorId: "mentor-1", status: "Accepted", goal: "Turn AI attendance detector into a pilot-ready product" },
  { id: "request-2", studentId: "student-3", mentorId: "mentor-3", status: "Pending", goal: "Validate route optimization with transport cell" },
  { id: "request-3", studentId: "student-6", mentorId: "mentor-4", status: "Completed", goal: "Improve onboarding for placement prep coach" }
];

export const notifications: NotificationItem[] = [
  {
    id: "notif-1",
    title: "CSE Year 2 attendance dropped by 12%",
    message: "AI detected a weekly attendance dip in Data Structures and recommends a faculty outreach sprint.",
    category: "Attendance",
    priority: "High",
    read: false,
    createdAt: "2026-05-25 09:10"
  },
  {
    id: "notif-2",
    title: "Bus Route B is over capacity",
    message: "Route B is at 115% occupancy. Suggested action: add a short-loop shuttle during 8:30 AM peak.",
    category: "Transport",
    priority: "Critical",
    read: false,
    createdAt: "2026-05-25 08:40"
  },
  {
    id: "notif-3",
    title: "5 students are React-role ready",
    message: "Placement AI found students with React, Next.js, GitHub, and readiness score above 82.",
    category: "Placement",
    priority: "Medium",
    read: false,
    createdAt: "2026-05-24 17:20"
  },
  {
    id: "notif-4",
    title: "3 startup teams need AI/ML mentors",
    message: "Mentor matching recommends Maya Narang for two teams and Omar Siddiqui for one EdTech idea.",
    category: "Innovation",
    priority: "High",
    read: true,
    createdAt: "2026-05-24 15:00"
  },
  {
    id: "notif-5",
    title: "Hackathon final round starts tomorrow",
    message: "Teams must submit GitHub links before the Prototype & Technical Evaluation checkpoint.",
    category: "Hackathon",
    priority: "Medium",
    read: true,
    createdAt: "2026-05-24 11:15"
  }
];

export const aiInsights: AIInsight[] = [
  {
    id: "insight-1",
    title: "Campus Health Score: 84",
    message: "Strong innovation activity and placement readiness offset attendance risk in Year 2 cohorts.",
    category: "Administration",
    impact: "High"
  },
  {
    id: "insight-2",
    title: "Mentor supply gap",
    message: "AI/ML ideas have 1.8x more mentor demand than available slots this week.",
    category: "Innovation",
    impact: "Medium"
  },
  {
    id: "insight-3",
    title: "Placement role cluster",
    message: "React + SQL + GitHub learners can be fast-tracked for four upcoming drives.",
    category: "Placements",
    impact: "High"
  },
  {
    id: "insight-4",
    title: "Transport intervention",
    message: "Route B can recover 12 efficiency points by shifting 10 riders to the Hostel Loop shuttle.",
    category: "Operations",
    impact: "Medium"
  },
  {
    id: "insight-5",
    title: "Faculty engagement window",
    message: "Students below 70% attendance also show 22% lower event engagement; target both together.",
    category: "Academics",
    impact: "High"
  }
];

export const analyticsSeries = {
  attendance: [
    { month: "Jan", value: 79 },
    { month: "Feb", value: 82 },
    { month: "Mar", value: 76 },
    { month: "Apr", value: 84 },
    { month: "May", value: 81 }
  ],
  placements: [
    { stage: "Eligible", value: 148 },
    { stage: "Applied", value: 112 },
    { stage: "Shortlisted", value: 61 },
    { stage: "Interviewed", value: 38 },
    { stage: "Placed", value: 24 }
  ],
  innovation: [
    { name: "AI", ideas: 18, teams: 7 },
    { name: "FinTech", ideas: 8, teams: 3 },
    { name: "Healthcare", ideas: 11, teams: 4 },
    { name: "Education", ideas: 14, teams: 5 },
    { name: "Sustainability", ideas: 9, teams: 4 }
  ],
  campusHealth: [
    { metric: "Attendance", value: 81 },
    { metric: "Placements", value: 78 },
    { metric: "Engagement", value: 86 },
    { metric: "Hostel", value: 83 },
    { metric: "Transport", value: 80 },
    { metric: "Innovation", value: 92 }
  ],
  departmentPerformance: departments.map((dept) => ({
    department: dept.code,
    performance: dept.performance,
    attendance: dept.attendance,
    innovation: dept.innovation
  }))
};

export {
  clubs,
  departments,
  events,
  hackathonProblemStatements,
  hackathonSubmissions,
  hackathons,
  placementDrives,
  startupIdeas,
  students,
  teams
};
