import type { PlacementDrive } from "@/types";

export const placementDrives: PlacementDrive[] = [
  {
    id: "drive-1",
    company: "Tata Digital",
    role: "Frontend Engineer",
    package: "12 LPA",
    eligibilityCgpa: 7.2,
    requiredSkills: ["React", "Next.js", "GitHub"],
    date: "2026-05-30",
    status: "Live",
    applicants: 64,
    shortlisted: 23
  },
  {
    id: "drive-2",
    company: "Zoho",
    role: "Backend Engineer",
    package: "10 LPA",
    eligibilityCgpa: 7,
    requiredSkills: ["Node.js", "SQL", "Cloud Deployment"],
    date: "2026-06-03",
    status: "Upcoming",
    applicants: 48,
    shortlisted: 18
  },
  {
    id: "drive-3",
    company: "Razorpay",
    role: "Product Analyst",
    package: "14 LPA",
    eligibilityCgpa: 7.5,
    requiredSkills: ["Data Analysis", "SQL", "Product Design"],
    date: "2026-06-07",
    status: "Upcoming",
    applicants: 37,
    shortlisted: 12
  },
  {
    id: "drive-4",
    company: "Infosys",
    role: "AI Associate",
    package: "9 LPA",
    eligibilityCgpa: 6.8,
    requiredSkills: ["Python", "Machine Learning", "FastAPI"],
    date: "2026-06-11",
    status: "Upcoming",
    applicants: 79,
    shortlisted: 31
  }
];
