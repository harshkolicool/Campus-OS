import { NextResponse } from "next/server";
import { startupIdeas } from "@/data/demoData";
import { scoreStartupIdea } from "@/services/ai/startupScorer";
import type { StartupIdea } from "@/types";

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<StartupIdea> & { ideaId?: string };
  const idea = body.ideaId ? startupIdeas.find((item) => item.id === body.ideaId) : undefined;
  const input = idea ?? ({ ...startupIdeas[0], ...body } as StartupIdea);
  return NextResponse.json({ score: scoreStartupIdea(input) });
}
