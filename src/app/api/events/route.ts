import { NextResponse } from "next/server";
import { events } from "@/data/demoData";

export async function GET() {
  return NextResponse.json({ events });
}

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({
    event: {
      id: `event-${Date.now()}`,
      registeredCount: 0,
      date: "2026-06-08",
      location: "Innovation Studio",
      ...body
    }
  });
}
