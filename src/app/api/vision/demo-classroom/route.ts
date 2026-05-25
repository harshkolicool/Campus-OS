import { NextResponse } from "next/server";
import { buildDemoClassroom } from "@/data/vision";
import type { VisionDemoClassroom } from "@/types/vision";

const VISION_SERVICE_URL = process.env.VISION_SERVICE_URL ?? "http://localhost:8001";

async function fetchWithTimeout(url: string, init?: RequestInit, timeoutMs = 1200) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetch(url, { ...init, signal: controller.signal, cache: "no-store" });
  } finally {
    clearTimeout(timer);
  }
}

export async function GET() {
  try {
    const response = await fetchWithTimeout(`${VISION_SERVICE_URL}/vision/demo-classroom`);
    if (!response.ok) throw new Error("Vision service unavailable");
    const data = (await response.json()) as VisionDemoClassroom;
    return NextResponse.json({ ...data, serviceStatus: "connected" });
  } catch {
    return NextResponse.json(buildDemoClassroom("offline"));
  }
}
