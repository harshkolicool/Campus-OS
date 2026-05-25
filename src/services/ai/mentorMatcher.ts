import type { Mentor, MentorMatch, Student } from "@/types";
import { clamp } from "@/lib/utils";

export function matchMentors(student: Student, goal: string, category: string, mentors: Mentor[]): MentorMatch[] {
  const goalWords = goal.toLowerCase().split(/\W+/).filter(Boolean);
  return mentors
    .map((mentor) => {
      const expertiseText = mentor.expertise.join(" ").toLowerCase();
      const categoryMatch = mentor.expertise.some((expertise) => expertise.toLowerCase().includes(category.toLowerCase())) ? 30 : 0;
      const skillMatch = student.skills.filter((skill) => expertiseText.includes(skill.toLowerCase())).length * 10;
      const goalMatch = goalWords.filter((word) => expertiseText.includes(word)).length * 6;
      const ratingBoost = mentor.rating * 8;
      const matchScore = Math.round(clamp(categoryMatch + skillMatch + goalMatch + ratingBoost));

      return {
        mentor,
        matchScore,
        explanation: [
          categoryMatch ? `Direct expertise match for ${category}.` : `Adjacent expertise can still support ${category}.`,
          `${skillMatch / 10} student skill(s) overlap with mentor expertise.`,
          `Goal text matched ${Math.round(goalMatch / 6)} mentor keyword(s).`,
          `Mentor rating adds confidence (${mentor.rating.toFixed(1)}/5).`
        ]
      };
    })
    .sort((a, b) => b.matchScore - a.matchScore);
}
