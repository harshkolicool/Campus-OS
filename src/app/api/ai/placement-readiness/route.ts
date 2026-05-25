import { NextResponse } from "next/server";
import { students } from "@/data/demoData";
import { calculatePlacementReadiness } from "@/services/ai/placementReadiness";

export async function POST(request: Request) {
  const body = (await request.json()) as { studentId?: string };
  const student = students.find((item) => item.id === body.studentId) ?? students[0];
  return NextResponse.json({ readiness: calculatePlacementReadiness(student) });
}
