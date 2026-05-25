import { analyticsSeries, departments, hostelRooms, placementDrives, startupIdeas, students, transportRoutes } from "@/data/demoData";
import type { AIInsight } from "@/types";
import { clamp } from "@/lib/utils";

export function calculateCampusHealthScore() {
  const attendance = students.reduce((sum, student) => sum + student.attendancePercentage, 0) / students.length;
  const placements = placementDrives.reduce((sum, drive) => sum + (drive.shortlisted / drive.applicants) * 100, 0) / placementDrives.length;
  const engagement = departments.reduce((sum, department) => sum + department.innovation, 0) / departments.length;
  const hostel =
    hostelRooms.reduce((sum, room) => sum + (room.status === "Maintenance" ? 55 : (room.occupied / room.capacity) * 90), 0) / hostelRooms.length;
  const transport = transportRoutes.reduce((sum, route) => sum + route.efficiency, 0) / transportRoutes.length;
  const innovation = clamp(startupIdeas.length * 8 + startupIdeas.filter((idea) => idea.prototypeReady).length * 6, 0, 100);

  return Math.round(attendance * 0.22 + placements * 0.16 + engagement * 0.18 + hostel * 0.14 + transport * 0.14 + innovation * 0.16);
}

export function generateSmartAlerts() {
  return [
    "CSE Year 2 attendance dropped by 12% this week",
    "Bus Route B is over capacity by 7 seats during morning peak",
    "5 students are placement-ready for React developer roles",
    "3 startup teams need mentors in AI/ML before final demo",
    "Kalpana Hostel has a maintenance ticket breaching SLA in 18 hours"
  ];
}

export function generateAdminInsights(): AIInsight[] {
  return [
    {
      id: "admin-insight-1",
      title: "Attendance + engagement intervention",
      message: "Students under 70% attendance also average 22% lower engagement. Combine faculty calls with club participation nudges.",
      category: "Academics",
      impact: "High"
    },
    {
      id: "admin-insight-2",
      title: "Route B action needed",
      message: "Transport efficiency recovers if 10 students are shifted to the Hostel Loop shuttle at 8:30 AM.",
      category: "Transport",
      impact: "Medium"
    },
    {
      id: "admin-insight-3",
      title: "Placement readiness cluster",
      message: "React and Data Analysis clusters can be mapped directly to two upcoming company drives.",
      category: "Placements",
      impact: "High"
    },
    {
      id: "admin-insight-4",
      title: "Innovation mentor bottleneck",
      message: "AI ideas have the highest upvotes but a mentor demand gap. Open two extra mentor slots this week.",
      category: "Innovation",
      impact: "Medium"
    },
    {
      id: "admin-insight-5",
      title: "Department performance gap",
      message: "Mechanical has the largest improvement opportunity across attendance and event engagement.",
      category: "Departments",
      impact: "Medium"
    }
  ];
}

export function getDashboardMetrics() {
  const campusHealth = calculateCampusHealthScore();
  const averageAttendance = Math.round(students.reduce((sum, student) => sum + student.attendancePercentage, 0) / students.length);
  const placementRate = Math.round((analyticsSeries.placements.at(-1)?.value ?? 0) / (analyticsSeries.placements[0].value || 1) * 100);
  const hostelOccupancy = Math.round(
    (hostelRooms.reduce((sum, room) => sum + room.occupied, 0) / hostelRooms.reduce((sum, room) => sum + room.capacity, 0)) * 100
  );
  const transportEfficiency = Math.round(transportRoutes.reduce((sum, route) => sum + route.efficiency, 0) / transportRoutes.length);

  return {
    campusHealth,
    averageAttendance,
    placementRate,
    hostelOccupancy,
    transportEfficiency,
    innovationIdeas: startupIdeas.length,
    activeHackathons: 1
  };
}
