import type { Student, TeammateRecommendation } from "@/types";
import { clamp } from "@/lib/utils";

const domainSkillMap: Record<string, string[]> = {
  AI: ["Python", "Machine Learning", "FastAPI", "Data Analysis"],
  FinTech: ["Cybersecurity", "Blockchain", "SQL", "Node.js"],
  Healthcare: ["Machine Learning", "Product Design", "UI/UX", "Data Analysis"],
  Education: ["Product Design", "UI/UX", "React", "Public Speaking"],
  Sustainability: ["Data Analysis", "Python", "Cloud Deployment", "Product Design"],
  "Campus Life": ["React", "Next.js", "Node.js", "UI/UX"],
  "Social Impact": ["Public Speaking", "Product Design", "Data Analysis", "React"]
};

export function recommendTeammates(
  student: Student,
  desiredDomain: string,
  pool: Student[],
  existingTeamSkills: string[] = student.skills
): TeammateRecommendation[] {
  const domainSkills = domainSkillMap[desiredDomain] ?? domainSkillMap.AI;
  const existing = new Set(existingTeamSkills);

  return pool
    .filter((candidate) => candidate.id !== student.id)
    .map((candidate) => {
      const candidateSkills = new Set(candidate.skills);
      const domainOverlap = domainSkills.filter((skill) => candidateSkills.has(skill)).length;
      const complementary = candidate.skills.filter((skill) => !existing.has(skill)).length;
      const sharedInterest = candidate.interests.includes(desiredDomain) ? 16 : 0;
      const availabilityBoost = candidate.availability === "High" ? 14 : candidate.availability === "Medium" ? 8 : 0;
      const diversityBoost = candidate.department !== student.department ? 8 : 2;
      const projectBoost = Math.min(candidate.projects * 3, 12);
      const compatibilityScore = Math.round(
        clamp(domainOverlap * 13 + complementary * 9 + sharedInterest + availabilityBoost + diversityBoost + projectBoost)
      );

      const reasoning = [
        `${domainOverlap} skill(s) match the ${desiredDomain} domain.`,
        `${complementary} complementary skill(s) add coverage beyond the current team.`,
        `${candidate.availability} availability makes collaboration ${candidate.availability === "Low" ? "possible but constrained" : "practical for a sprint"}.`,
        candidate.department !== student.department
          ? `Different department adds useful cross-functional perspective.`
          : `Same department improves execution speed and coordination.`
      ];

      return { student: candidate, compatibilityScore, reasoning };
    })
    .sort((a, b) => b.compatibilityScore - a.compatibilityScore)
    .slice(0, 6);
}

export function buildBalancedTeam(student: Student, desiredDomain: string, pool: Student[]) {
  const recommendations = recommendTeammates(student, desiredDomain, pool);
  const selected: TeammateRecommendation[] = [];
  const skills = new Set(student.skills);

  for (const recommendation of recommendations) {
    const addsNewSkill = recommendation.student.skills.some((skill) => !skills.has(skill));
    if (addsNewSkill || selected.length < 2) {
      selected.push(recommendation);
      recommendation.student.skills.forEach((skill) => skills.add(skill));
    }
    if (selected.length === 3) break;
  }

  const compatibilityScore = Math.round((selected.reduce((sum, item) => sum + item.compatibilityScore, 0) / Math.max(selected.length, 1)) * 0.95);
  return {
    lead: student,
    teammates: selected,
    compatibilityScore,
    coverage: Array.from(skills).slice(0, 10)
  };
}
