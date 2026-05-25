import type {
  EnrollFaceRequest,
  EnrollFaceResponse,
  MarkAttendanceRequest,
  MarkAttendanceResponse,
  VisionAnalysisRequest,
  VisionAnalysisResponse,
  VisionDemoClassroom
} from "@/types/vision";
import { buildDemoAnalysis, buildDemoClassroom } from "@/data/vision";

async function parseJson<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error(`Vision request failed with ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export async function getDemoClassroom(): Promise<VisionDemoClassroom> {
  try {
    const response = await fetch("/api/vision/demo-classroom", { cache: "no-store" });
    return await parseJson<VisionDemoClassroom>(response);
  } catch {
    return buildDemoClassroom("demo-fallback");
  }
}

export async function analyzeFrame(payload: VisionAnalysisRequest): Promise<VisionAnalysisResponse> {
  try {
    const response = await fetch("/api/vision/analyze-frame", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    return await parseJson<VisionAnalysisResponse>(response);
  } catch {
    return buildDemoAnalysis("demo-fallback");
  }
}

export async function enrollFace(payload: EnrollFaceRequest): Promise<EnrollFaceResponse> {
  try {
    const response = await fetch("/api/vision/enroll-face", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    return await parseJson<EnrollFaceResponse>(response);
  } catch {
    return {
      status: "demo-enrolled",
      descriptorSaved: true,
      message: "Demo descriptor saved. Raw webcam images are not stored."
    };
  }
}

export async function markVisionAttendance(payload: MarkAttendanceRequest): Promise<MarkAttendanceResponse> {
  try {
    const response = await fetch("/api/vision/mark-attendance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    return await parseJson<MarkAttendanceResponse>(response);
  } catch {
    const accepted = Object.entries(payload.confidences)
      .filter(([, confidence]) => confidence >= 85)
      .map(([studentId]) => studentId);
    const manual = Object.entries(payload.confidences)
      .filter(([, confidence]) => confidence >= 80 && confidence < 85)
      .map(([studentId]) => studentId);
    const rejected = Object.entries(payload.confidences)
      .filter(([, confidence]) => confidence < 80)
      .map(([studentId]) => studentId);

    return {
      attendanceMarked: accepted,
      rejectedLowConfidence: rejected,
      manualReviewRequired: manual,
      message: "Demo attendance processed with confidence thresholds."
    };
  }
}
