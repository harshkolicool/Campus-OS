import type { PerformancePrediction, Student } from "@/types";
import { clamp } from "@/lib/utils";

export type PerformanceInput = Pick<
  Student,
  "attendancePercentage" | "assignmentScore" | "internalMarks" | "engagementScore"
>;

export function predictPerformance(input: PerformanceInput): PerformancePrediction {
  const predictedScore = Math.round(
    clamp(
      input.attendancePercentage * 0.3 +
        input.assignmentScore * 0.25 +
        input.internalMarks * 0.3 +
        input.engagementScore * 0.15
    )
  );

  const riskLevel = predictedScore < 65 || input.attendancePercentage < 70 ? "High" : predictedScore < 78 ? "Medium" : "Low";
  const explanation = [
    `Attendance contributes 30% and is currently ${Math.round(input.attendancePercentage)}%.`,
    `Assignments and internals together contribute 55%; combined academic strength is ${Math.round((input.assignmentScore + input.internalMarks) / 2)}%.`,
    `Engagement contributes 15% because event and classroom participation are leading indicators.`,
    riskLevel === "High"
      ? "Risk is high because one or more early-warning signals are below the intervention threshold."
      : riskLevel === "Medium"
        ? "Risk is medium; the student is stable but should receive targeted nudges."
        : "Risk is low because attendance, marks, and engagement are consistently strong."
  ];

  return { riskLevel, predictedScore, explanation };
}

export function getAtRiskStudents(students: Student[]) {
  return students
    .map((student) => ({ student, prediction: predictPerformance(student) }))
    .filter((row) => row.prediction.riskLevel !== "Low")
    .sort((a, b) => a.prediction.predictedScore - b.prediction.predictedScore);
}
