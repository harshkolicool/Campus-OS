import { NextResponse } from "next/server";
import type { MarkAttendanceRequest, MarkAttendanceResponse } from "@/types/vision";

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

function localMarkAttendance(body: MarkAttendanceRequest): MarkAttendanceResponse {
  const attendanceMarked = Object.entries(body.confidences)
    .filter(([, confidence]) => confidence >= 85)
    .map(([studentId]) => studentId);
  const manualReviewRequired = Object.entries(body.confidences)
    .filter(([, confidence]) => confidence >= 80 && confidence < 85)
    .map(([studentId]) => studentId);
  const rejectedLowConfidence = Object.entries(body.confidences)
    .filter(([, confidence]) => confidence < 80)
    .map(([studentId]) => studentId);

  return {
    attendanceMarked,
    rejectedLowConfidence,
    manualReviewRequired,
    message: "Attendance processed with privacy-first confidence thresholds. Manual override remains available."
  };
}

export async function POST(request: Request) {
  const body = (await request.json()) as MarkAttendanceRequest;

  try {
    const response = await fetchWithTimeout(`${VISION_SERVICE_URL}/vision/mark-attendance`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    if (!response.ok) throw new Error("Vision service unavailable");
    const data = (await response.json()) as MarkAttendanceResponse;
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(localMarkAttendance(body));
  }
}
