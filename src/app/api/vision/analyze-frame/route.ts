import { NextResponse } from "next/server";
import { buildDemoAnalysis } from "@/data/vision";
import type { VisionAnalysisRequest, VisionAnalysisResponse } from "@/types/vision";

const VISION_SERVICE_URL = process.env.VISION_SERVICE_URL ?? "http://localhost:8001";

async function fetchWithTimeout(url: string, init?: RequestInit, timeoutMs = 1800) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetch(url, { ...init, signal: controller.signal, cache: "no-store" });
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(request: Request) {
  const body = (await request.json()) as VisionAnalysisRequest;

  try {
    const response = await fetchWithTimeout(`${VISION_SERVICE_URL}/vision/analyze-frame`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    if (!response.ok) throw new Error("Vision service unavailable");
    const data = (await response.json()) as VisionAnalysisResponse;
    return NextResponse.json({ ...data, serviceStatus: "connected" });
  } catch {
    return NextResponse.json(buildDemoAnalysis("offline", Date.now() % 10));
  }
}
