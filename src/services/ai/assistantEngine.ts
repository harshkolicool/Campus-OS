import { aiInsights, notifications, placementDrives, startupIdeas, students, timetableSlots } from "@/data/demoData";
import { buildDemoClassroom } from "@/data/vision";
import { getAtRiskStudents } from "./performancePredictor";
import { calculatePlacementReadiness } from "./placementReadiness";
import { scoreStartupIdea } from "./startupScorer";
import { buildBalancedTeam } from "./teammateRecommender";
import { optimizeTimetable } from "./timetableOptimizer";
import { askOpenAI } from "./openaiClient";

export async function generateAssistantResponse(prompt: string, useExternalModel = false) {
  if (useExternalModel) {
    const external = await askOpenAI(prompt);
    if (external) return external;
  }

  const normalized = prompt.toLowerCase();
  const vision = buildDemoClassroom();

  if (normalized.includes("distracted") || normalized.includes("low engagement")) {
    const distracted = vision.records.filter((record) => record.engagementScore < 60 || !record.lookingAtBoard);
    return [
      "Classroom engagement support scan:",
      ...distracted.map(
        (record) =>
          `- ${record.studentName} (${record.rollNumber}): engagement ${record.engagementScore}/100, board status ${record.lookingAtBoard ? "watching" : "not watching"}. ${record.lastWarning}`
      ),
      "Suggested actions: pause for a quick concept check, invite questions, offer manual attendance review for visibility issues, and keep alerts supportive rather than punitive."
    ].join("\n");
  }

  if (normalized.includes("attendance confidence") || normalized.includes("confidence issues") || normalized.includes("manual review")) {
    const review = vision.records.filter((record) => record.confidence < 85 || record.attendanceStatus === "Manual Review" || record.attendanceStatus === "Pending");
    return [
      "Vision attendance confidence issues:",
      ...review.map(
        (record) =>
          `- ${record.studentName} (${record.rollNumber}): ${record.confidence}% confidence, status ${record.attendanceStatus}. ${record.explanation[0]}`
      ),
      "Manual override is available for consent limits, camera denial, low confidence, or accessibility needs."
    ].join("\n");
  }

  if (normalized.includes("classroom engagement report") || normalized.includes("engagement report")) {
    return [
      `Classroom engagement report for ${vision.className} (${vision.subject}):`,
      `- Average engagement: ${vision.averageEngagement}%`,
      `- Vision attendance confidence: ${vision.attendanceConfidence}%`,
      `- Support alerts: ${vision.warningsCount}`,
      `- Manual review required: ${vision.manualReviewCount}`,
      ...vision.recentResults.map((result) => `- ${result}`),
      "Privacy note: demo data is synthetic and real deployment requires consent, transparency, retention limits, and opt-out alternatives."
    ].join("\n");
  }

  if (normalized.includes("at-risk") || normalized.includes("risk")) {
    const rows = getAtRiskStudents(students).slice(0, 5);
    return [
      "At-risk student scan complete:",
      ...rows.map(
        ({ student, prediction }, index) =>
          `${index + 1}. ${student.name} (${student.departmentCode} Year ${student.year}) is ${prediction.riskLevel} risk with predicted score ${prediction.predictedScore}. Main drivers: attendance ${student.attendancePercentage}%, internals ${student.internalMarks}%.`
      ),
      "Recommended action: pair faculty outreach with attendance nudges and one project-based engagement task."
    ].join("\n");
  }

  if (normalized.includes("teammate") || normalized.includes("team")) {
    const team = buildBalancedTeam(students[0], "AI", students);
    return [
      `Recommended hackathon team for ${team.lead.name}:`,
      ...team.teammates.map((item) => `- ${item.student.name}: ${item.compatibilityScore}% compatibility. ${item.reasoning[0]} ${item.reasoning[1]}`),
      `Balanced team score: ${team.compatibilityScore}. Skill coverage: ${team.coverage.join(", ")}.`
    ].join("\n");
  }

  if (normalized.includes("timetable")) {
    const result = optimizeTimetable(timetableSlots);
    return [
      "Timetable optimization suggestions:",
      ...result.suggestions.map((item) => `- ${item.title}: ${item.reason} (${item.impact})`),
      result.conflictWarnings.length ? `Conflict warnings: ${result.conflictWarnings.join("; ")}` : "No hard room or faculty conflicts detected in the current demo schedule."
    ].join("\n");
  }

  if (normalized.includes("placement") || normalized.includes("readiness")) {
    const ready = students
      .map((student) => ({ student, readiness: calculatePlacementReadiness(student) }))
      .sort((a, b) => b.readiness.score - a.readiness.score)
      .slice(0, 5);
    return [
      "Placement readiness scan:",
      ...ready.map((row) => `- ${row.student.name}: ${row.readiness.score}/100, best-fit roles ${row.readiness.recommendedRoles.join(", ")}.`),
      `Upcoming role focus: ${placementDrives[0].company} ${placementDrives[0].role} needs ${placementDrives[0].requiredSkills.join(", ")}.`
    ].join("\n");
  }

  if (normalized.includes("startup") || normalized.includes("idea") || normalized.includes("improve")) {
    const idea = startupIdeas[0];
    const score = scoreStartupIdea(idea);
    return [
      `${idea.title} has a ${score.successProbability}% startup success probability in the MVP model.`,
      "Why: " + score.explanation.join(" "),
      "Improvements:",
      ...score.suggestions.map((suggestion) => `- ${suggestion}`)
    ].join("\n");
  }

  if (normalized.includes("admin") || normalized.includes("report")) {
    return [
      "Admin report generated:",
      ...aiInsights.map((insight) => `- ${insight.title}: ${insight.message}`),
      "Smart alerts:",
      ...notifications.filter((notification) => !notification.read).map((notification) => `- [${notification.priority}] ${notification.title}`)
    ].join("\n");
  }

  return [
    "CampusOS AI is online. I can analyze attendance risk, placements, team formation, startup ideas, timetable optimization, notifications, and campus health.",
    "Try: Find at-risk students, suggest best teammates, analyze placement readiness, improve this startup idea, or generate admin report."
  ].join("\n");
}
