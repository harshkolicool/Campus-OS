import { NextResponse } from "next/server";
import { students } from "@/data/demoData";
import { buildBalancedTeam, recommendTeammates } from "@/services/ai/teammateRecommender";

export async function POST(request: Request) {
  const body = (await request.json()) as { studentId?: string; domain?: string; existingTeamSkills?: string[] };
  const student = students.find((item) => item.id === body.studentId) ?? students[0];
  const domain = body.domain ?? "AI";
  return NextResponse.json({
    recommendations: recommendTeammates(student, domain, students, body.existingTeamSkills),
    balancedTeam: buildBalancedTeam(student, domain, students)
  });
}
