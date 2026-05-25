import type { PlacementReadiness, Student } from "@/types";
import { clamp } from "@/lib/utils";

const roleSkills: Record<string, string[]> = {
  "Frontend Engineer": ["React", "Next.js", "UI/UX", "GitHub"],
  "Backend Engineer": ["Node.js", "SQL", "Cloud Deployment", "GitHub"],
  "AI Associate": ["Python", "Machine Learning", "FastAPI", "Data Analysis"],
  "Product Analyst": ["Data Analysis", "SQL", "Product Design", "Public Speaking"],
  "Security Analyst": ["Cybersecurity", "SQL", "Cloud Deployment", "GitHub"]
};

export function calculatePlacementReadiness(student: Student): PlacementReadiness {
  const score = Math.round(
    clamp(
      student.cgpa * 8 +
        student.projects * 5 +
        student.mockInterviewScore * 0.22 +
        student.resumeCompleteness * 0.22 +
        Math.min(student.skills.length * 4, 18)
    )
  );

  const recommendedRoles = Object.entries(roleSkills)
    .map(([role, required]) => ({
      role,
      overlap: required.filter((skill) => student.skills.includes(skill)).length
    }))
    .sort((a, b) => b.overlap - a.overlap)
    .slice(0, 3)
    .map((item) => item.role);

  const topRoleSkills = roleSkills[recommendedRoles[0]] ?? [];
  const missingSkills = topRoleSkills.filter((skill) => !student.skills.includes(skill));
  const explanation = [
    `CGPA contributes ${Math.round(student.cgpa * 8)} points.`,
    `Projects contribute ${student.projects * 5} points.`,
    `Resume completeness and mock interview together contribute ${Math.round(student.resumeCompleteness * 0.22 + student.mockInterviewScore * 0.22)} points.`,
    `${student.skills.length} verified skill(s) improve role matching confidence.`
  ];

  return { score, recommendedRoles, missingSkills, explanation };
}
