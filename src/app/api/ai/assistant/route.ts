import { NextResponse } from "next/server";
import { generateAssistantResponse } from "@/services/ai/assistantEngine";

export async function POST(request: Request) {
  const body = (await request.json()) as { prompt?: string; useExternalModel?: boolean };
  const response = await generateAssistantResponse(body.prompt ?? "", body.useExternalModel);
  return NextResponse.json({ response });
}
