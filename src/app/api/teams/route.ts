import { NextResponse } from "next/server";
import { students, teams } from "@/data/demoData";
import { buildBalancedTeam } from "@/services/ai/teammateRecommender";

export async function GET() {
  return NextResponse.json({ teams });
}

export async function POST(request: Request) {
  const body = (await request.json()) as { name?: string; domain?: string; leadStudentId?: string };
  const lead = students.find((student) => student.id === body.leadStudentId) ?? students[0];
  const balanced = buildBalancedTeam(lead, body.domain ?? "AI", students);
  return NextResponse.json({
    team: {
      id: `team-${Date.now()}`,
      name: body.name ?? "Generated Team",
      domain: body.domain ?? "AI",
      compatibilityScore: balanced.compatibilityScore,
      members: [
        { studentId: lead.id, role: "Lead" },
        ...balanced.teammates.map((item) => ({ studentId: item.student.id, role: "Recommended" }))
      ]
    },
    explanation: balanced.teammates.map((item) => ({ student: item.student.name, reasoning: item.reasoning }))
  });
}
