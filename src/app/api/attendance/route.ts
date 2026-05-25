import { NextResponse } from "next/server";
import { attendanceRecords, students } from "@/data/demoData";

export async function GET() {
  return NextResponse.json({ attendanceRecords, students });
}

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({
    message: "Demo attendance marked successfully",
    record: {
      id: `att-${Date.now()}`,
      date: "2026-05-25",
      status: "Present",
      ...body
    }
  });
}
