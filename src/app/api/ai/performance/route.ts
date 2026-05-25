import { NextResponse } from "next/server";
import { predictPerformance } from "@/services/ai/performancePredictor";

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({ prediction: predictPerformance(body) });
}
