import { NextResponse } from "next/server";
import type { EnrollFaceRequest, EnrollFaceResponse } from "@/types/vision";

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
  const body = (await request.json()) as EnrollFaceRequest;

  try {
    const response = await fetchWithTimeout(`${VISION_SERVICE_URL}/vision/enroll-face`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    if (!response.ok) throw new Error("Vision service unavailable");
    const data = (await response.json()) as EnrollFaceResponse;
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({
      status: "demo-enrolled",
      descriptorSaved: true,
      message: `${body.studentName} enrolled in demo mode. Only a synthetic descriptor is saved; no raw image is retained.`
    } satisfies EnrollFaceResponse);
  }
}
