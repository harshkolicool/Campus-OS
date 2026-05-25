import { NextResponse } from "next/server";
import { mentors, students } from "@/data/demoData";
import { matchMentors } from "@/services/ai/mentorMatcher";

export async function POST(request: Request) {
  const body = (await request.json()) as { studentId?: string; goal?: string; category?: string };
  const student = students.find((item) => item.id === body.studentId) ?? students[0];
  return NextResponse.json({
    matches: matchMentors(student, body.goal ?? "Build an AI startup MVP", body.category ?? "AI", mentors)
  });
}
