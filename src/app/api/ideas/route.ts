import { NextResponse } from "next/server";
import { startupIdeas } from "@/data/demoData";

export async function GET() {
  return NextResponse.json({ ideas: startupIdeas });
}

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({
    idea: {
      id: `idea-${Date.now()}`,
      upvotes: 1,
      prototypeReady: false,
      mentorSupport: false,
      createdAt: "2026-05-25",
      ...body
    }
  });
}
