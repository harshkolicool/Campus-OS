from __future__ import annotations

from typing import Dict, List, Optional

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from vision_engine import analyze_frame, demo_classroom, enroll_face, mark_attendance


app = FastAPI(
    title="CampusOS AI Vision Service",
    description="OpenCV-powered classroom attendance and engagement service for the CampusOS AI hackathon MVP.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class AnalyzeFrameRequest(BaseModel):
    frame: Optional[str] = None
    classId: str
    demoMode: bool = True


class EnrollFaceRequest(BaseModel):
    studentId: str
    studentName: str
    rollNumber: str
    frame: Optional[str] = None


class MarkAttendanceRequest(BaseModel):
    classId: str
    recognizedStudentIds: List[str]
    confidences: Dict[str, float]


@app.get("/health")
def health() -> Dict[str, str]:
    return {
        "status": "ok",
        "service": "campusos-ai-vision",
        "mode": "opencv-demo",
    }


@app.post("/vision/analyze-frame")
def analyze_frame_endpoint(payload: AnalyzeFrameRequest):
    return analyze_frame(payload.frame, payload.classId, payload.demoMode)


@app.post("/vision/enroll-face")
def enroll_face_endpoint(payload: EnrollFaceRequest):
    return enroll_face(payload.studentId, payload.studentName, payload.rollNumber, payload.frame)


@app.post("/vision/mark-attendance")
def mark_attendance_endpoint(payload: MarkAttendanceRequest):
    return mark_attendance(payload.recognizedStudentIds, payload.confidences)


@app.get("/vision/demo-classroom")
def demo_classroom_endpoint():
    return demo_classroom()
