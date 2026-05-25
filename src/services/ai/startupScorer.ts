import type { StartupIdea, StartupScore } from "@/types";
import { clamp } from "@/lib/utils";

export function scoreStartupIdea(idea: StartupIdea): StartupScore {
  const categoryMomentum = ["AI", "Education", "Sustainability", "Healthcare"].includes(idea.category) ? 12 : 8;
  const teamScore = clamp(idea.teamSize * 8, 0, 32);
  const diversityScore = idea.skillDiversity * 0.22;
  const mentorScore = idea.mentorSupport ? 14 : 0;
  const prototypeScore = idea.prototypeReady ? 18 : 6;
  const tractionScore = clamp(idea.upvotes * 0.12, 0, 14);
  const successProbability = Math.round(clamp(categoryMomentum + teamScore + diversityScore + mentorScore + prototypeScore + tractionScore));

  const suggestions = [
    !idea.prototypeReady ? "Build a clickable or API-backed prototype before judging." : "Add telemetry to prove prototype usage during the demo.",
    !idea.mentorSupport ? "Request a domain mentor to validate assumptions and sharpen the pitch." : "Use mentor feedback as validation evidence in the final deck.",
    idea.skillDiversity < 75 ? "Add complementary design, data, or cloud deployment skills." : "Document team skill coverage in the submission.",
    idea.upvotes < 70 ? "Run a campus survey or club demo to increase validation traction." : "Convert high upvotes into testimonials for the pitch."
  ];

  const explanation = [
    `Team size contributes ${Math.round(teamScore)} points.`,
    `Skill diversity contributes ${Math.round(diversityScore)} points from a ${idea.skillDiversity}% diversity score.`,
    `Prototype readiness contributes ${prototypeScore} points.`,
    `Mentor support contributes ${mentorScore} points.`
  ];

  return { successProbability, suggestions, explanation };
}
