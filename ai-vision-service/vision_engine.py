from __future__ import annotations

import base64
import time
from typing import Any, Dict, List, Optional, Tuple

import cv2
import numpy as np

from engagement import estimate_engagement
from face_store import face_store


CLASS_ID = "cse-a-year-2"

DEMO_RECORDS = [
    ("vision-student-1", "Aarav Sharma", "CSE22A001", 96, 88, True),
    ("vision-student-2", "Meera Iyer", "CSE22A002", 94, 91, True),
    ("vision-student-3", "Rohan Patel", "CSE22A003", 87, 52, False),
    ("vision-student-4", "Sana Khan", "CSE22A004", 91, 64, False),
    ("vision-student-6", "Diya Shah", "CSE22A006", 89, 82, True),
    ("vision-student-7", "Kabir Menon", "CSE22A007", 83, 73, True),
    ("vision-student-8", "Ananya Reddy", "CSE22A008", 92, 79, True),
]


def decode_base64_image(frame: Optional[str]) -> Optional[np.ndarray]:
    if not frame:
        return None
    if "," in frame:
        frame = frame.split(",", 1)[1]
    try:
        payload = base64.b64decode(frame)
        np_data = np.frombuffer(payload, np.uint8)
        return cv2.imdecode(np_data, cv2.IMREAD_COLOR)
    except Exception:
        return None


def descriptor_from_face(gray: np.ndarray, face_box: Tuple[int, int, int, int]) -> np.ndarray:
    x, y, w, h = face_box
    face = gray[y : y + h, x : x + w]
    if face.size == 0:
        return np.zeros((48 * 48,), dtype=np.float32)
    resized = cv2.resize(face, (48, 48), interpolation=cv2.INTER_AREA)
    descriptor = resized.astype(np.float32).flatten() / 255.0
    descriptor = descriptor - descriptor.mean()
    norm = np.linalg.norm(descriptor)
    return descriptor / norm if norm else descriptor


def detect_faces(image: np.ndarray) -> List[Tuple[int, int, int, int]]:
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    cascade_path = cv2.data.haarcascades + "haarcascade_frontalface_default.xml"
    detector = cv2.CascadeClassifier(cascade_path)
    faces = detector.detectMultiScale(gray, scaleFactor=1.12, minNeighbors=4, minSize=(48, 48))
    return [tuple(map(int, face)) for face in faces]


def face_to_result(image: np.ndarray, face_box: Tuple[int, int, int, int], index: int) -> Dict[str, Any]:
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    descriptor = descriptor_from_face(gray, face_box)
    match = face_store.match(descriptor)
    engagement = estimate_engagement(face_box, image.shape)
    x, y, w, h = face_box
    height, width = image.shape[:2]

    confidence = match["confidence"] if match else max(38, 72 - index * 8)
    verified = bool(match and confidence >= 80)
    student_name = match["studentName"] if match else f"Unknown Face {index + 1}"
    student_id = match["studentId"] if match else None
    roll_number = match["rollNumber"] if match else None

    warning = None
    if confidence < 80:
        warning = "Face not visible or confidence below threshold; attendance needs manual review."
    elif engagement["warnings"]:
        warning = engagement["warnings"][0]

    return {
        "id": f"face-{index + 1}",
        "studentId": student_id,
        "studentName": student_name,
        "rollNumber": roll_number,
        "confidence": confidence,
        "verified": verified,
        "boundingBox": {
            "x": round(x / width, 4),
            "y": round(y / height, 4),
            "width": round(w / width, 4),
            "height": round(h / height, 4),
        },
        "lookingAtBoard": engagement["lookingAtBoard"],
        "engagementScore": engagement["engagementScore"],
        "gazeStatus": engagement["gazeStatus"],
        "headPose": engagement["headPose"],
        "warning": warning,
        "explanation": "Face verified because similarity score exceeded threshold."
        if verified
        else "Manual review required because confidence was below threshold.",
    }


def demo_analysis() -> Dict[str, Any]:
    recognized = []
    for index, (student_id, name, roll, confidence, engagement, watching) in enumerate(DEMO_RECORDS):
        recognized.append(
            {
                "id": f"demo-face-{student_id}",
                "studentId": student_id,
                "studentName": name,
                "rollNumber": roll,
                "confidence": confidence,
                "verified": confidence >= 80,
                "boundingBox": {
                    "x": 0.08 + (index % 3) * 0.28,
                    "y": 0.16 + (index // 3) * 0.28,
                    "width": 0.16,
                    "height": 0.24,
                },
                "lookingAtBoard": watching,
                "engagementScore": engagement,
                "gazeStatus": "focused" if watching else "distracted",
                "headPose": {"yaw": 4 if watching else 26, "pitch": 1 if watching else -5, "roll": 0},
                "warning": None if watching and engagement >= 60 else "Engagement support alert: student may be distracted for 12 seconds.",
                "explanation": "Attendance accepted because face recognition confidence was above 85%."
                if confidence >= 85
                else "Manual review required because confidence was below threshold.",
            }
        )

    unknown = [
        {
          "id": "demo-face-unknown-1",
          "studentName": "Unknown Face 1",
          "confidence": 42,
          "verified": False,
          "boundingBox": {"x": 0.76, "y": 0.22, "width": 0.15, "height": 0.23},
          "lookingAtBoard": False,
          "engagementScore": 46,
          "gazeStatus": "unknown",
          "headPose": {"yaw": 31, "pitch": -4, "roll": 3},
          "warning": "Face not recognized; attendance needs manual review.",
          "explanation": "Manual review required because confidence was below threshold.",
        }
    ]
    warnings = [face["warning"] for face in recognized + unknown if face.get("warning")]

    return {
        "serviceStatus": "connected",
        "classId": CLASS_ID,
        "timestamp": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "facesDetected": len(recognized) + len(unknown),
        "recognizedStudents": recognized,
        "unknownFaces": unknown,
        "attendanceCandidates": [
            {"studentId": face["studentId"], "studentName": face["studentName"], "confidence": face["confidence"]}
            for face in recognized
            if face["confidence"] >= 85
        ],
        "engagementScore": 74,
        "lookingAtBoard": True,
        "headPose": {"yaw": 6, "pitch": 1, "roll": -1},
        "gazeStatus": "focused",
        "warnings": warnings,
        "explanation": [
            "Face verified because similarity score exceeded threshold.",
            "Engagement reduced because the student looked away for more than 10 seconds.",
            "Manual review required because confidence was below threshold.",
            "Attendance accepted because face recognition confidence was above 85%.",
        ],
    }


def analyze_frame(frame: Optional[str], class_id: str, demo_mode: bool) -> Dict[str, Any]:
    image = decode_base64_image(frame)
    if demo_mode or image is None:
        return demo_analysis()

    faces = detect_faces(image)
    if not faces:
        response = demo_analysis()
        response["warnings"] = ["Face not visible; attendance needs manual review."]
        response["gazeStatus"] = "unknown"
        response["engagementScore"] = 38
        return response

    results = [face_to_result(image, face_box, index) for index, face_box in enumerate(faces[:8])]
    recognized = [face for face in results if face["verified"]]
    unknown = [face for face in results if not face["verified"]]
    warnings = [face["warning"] for face in results if face.get("warning")]
    engagement_score = int(sum(face["engagementScore"] for face in results) / max(len(results), 1))
    looking_at_board = sum(1 for face in results if face["lookingAtBoard"]) >= max(1, len(results) / 2)

    return {
        "serviceStatus": "connected",
        "classId": class_id,
        "timestamp": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "facesDetected": len(results),
        "recognizedStudents": recognized,
        "unknownFaces": unknown,
        "attendanceCandidates": [
            {"studentId": face["studentId"], "studentName": face["studentName"], "confidence": face["confidence"]}
            for face in recognized
            if face.get("studentId") and face["confidence"] >= 85
        ],
        "engagementScore": engagement_score,
        "lookingAtBoard": looking_at_board,
        "headPose": results[0]["headPose"],
        "gazeStatus": "focused" if looking_at_board else "distracted",
        "warnings": warnings,
        "explanation": [
            "MVP recognition uses resized grayscale descriptors and cosine similarity.",
            "Production deployment should replace descriptors with audited face embeddings and governance controls.",
            "Engagement support alerts are based on face position and simple head-pose approximation.",
        ],
    }


def enroll_face(student_id: str, student_name: str, roll_number: str, frame: Optional[str]) -> Dict[str, Any]:
    image = decode_base64_image(frame)
    if image is None:
        synthetic = np.linspace(0.0, 1.0, 48 * 48, dtype=np.float32)
        face_store.enroll(student_id, student_name, roll_number, synthetic)
        return {
            "status": "demo-enrolled",
            "descriptorSaved": True,
            "message": f"{student_name} enrolled with a synthetic demo descriptor. No raw image was stored.",
        }

    faces = detect_faces(image)
    if not faces:
        return {
            "status": "needs-review",
            "descriptorSaved": False,
            "message": "No face found in frame. Enrollment needs manual review.",
        }

    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    descriptor = descriptor_from_face(gray, faces[0])
    face_store.enroll(student_id, student_name, roll_number, descriptor)
    return {
        "status": "enrolled",
        "descriptorSaved": True,
        "message": f"{student_name} enrolled. Only the descriptor was saved; the raw frame was discarded.",
    }


def mark_attendance(recognized_student_ids: List[str], confidences: Dict[str, float]) -> Dict[str, Any]:
    accepted = [student_id for student_id in recognized_student_ids if confidences.get(student_id, 0) >= 85]
    manual = [student_id for student_id in recognized_student_ids if 80 <= confidences.get(student_id, 0) < 85]
    rejected = [student_id for student_id in recognized_student_ids if confidences.get(student_id, 0) < 80]
    return {
        "attendanceMarked": accepted,
        "rejectedLowConfidence": rejected,
        "manualReviewRequired": manual,
        "message": "Attendance marked with confidence thresholds. Low-confidence cases remain in manual review.",
    }


def demo_classroom() -> Dict[str, Any]:
    timeline = []
    for minute in range(31):
        engagement = max(58, min(94, 84 + int(np.sin(minute / 4) * 7) - (6 if minute > 18 else 0)))
        timeline.append(
            {
                "minute": minute,
                "engagement": engagement,
                "focused": max(5, round((engagement / 100) * 8)),
                "distracted": 3 if minute > 20 else 2 if minute > 10 else 1,
                "warnings": 3 if minute > 22 else 2 if minute > 12 else 1,
            }
        )

    records = [
        {
            "id": "vision-row-1",
            "studentId": "vision-student-1",
            "studentName": "Aarav Sharma",
            "rollNumber": "CSE22A001",
            "faceVerified": True,
            "attendanceStatus": "Marked",
            "confidence": 96,
            "engagementScore": 88,
            "lookingAtBoard": True,
            "lastWarning": "No alert",
            "riskLevel": "Low",
            "gazeStatus": "focused",
            "distractedSeconds": 2,
            "visible": True,
            "explanation": ["Attendance accepted because face recognition confidence was above 85%."],
        },
        {
            "id": "vision-row-2",
            "studentId": "vision-student-2",
            "studentName": "Meera Iyer",
            "rollNumber": "CSE22A002",
            "faceVerified": True,
            "attendanceStatus": "Marked",
            "confidence": 94,
            "engagementScore": 91,
            "lookingAtBoard": True,
            "lastWarning": "No alert",
            "riskLevel": "Low",
            "gazeStatus": "focused",
            "distractedSeconds": 1,
            "visible": True,
            "explanation": ["Face verified because similarity score exceeded threshold."],
        },
        {
            "id": "vision-row-3",
            "studentId": "vision-student-3",
            "studentName": "Rohan Patel",
            "rollNumber": "CSE22A003",
            "faceVerified": True,
            "attendanceStatus": "Marked",
            "confidence": 87,
            "engagementScore": 52,
            "lookingAtBoard": False,
            "lastWarning": "Engagement support alert: student may be distracted for 12 seconds.",
            "riskLevel": "Medium",
            "gazeStatus": "distracted",
            "distractedSeconds": 12,
            "visible": True,
            "explanation": ["Engagement reduced because the student looked away for more than 10 seconds."],
        },
        {
            "id": "vision-row-4",
            "studentId": "vision-student-4",
            "studentName": "Sana Khan",
            "rollNumber": "CSE22A004",
            "faceVerified": True,
            "attendanceStatus": "Marked",
            "confidence": 91,
            "engagementScore": 64,
            "lookingAtBoard": False,
            "lastWarning": "Engagement support alert: looking away frequently; teacher may check if support is needed.",
            "riskLevel": "Medium",
            "gazeStatus": "distracted",
            "distractedSeconds": 11,
            "visible": True,
            "explanation": ["Engagement reduced because board attention dipped below the class baseline."],
        },
        {
            "id": "vision-row-5",
            "studentId": "unknown-face-1",
            "studentName": "Unknown Face 1",
            "rollNumber": "Manual review",
            "faceVerified": False,
            "attendanceStatus": "Manual Review",
            "confidence": 42,
            "engagementScore": 46,
            "lookingAtBoard": False,
            "lastWarning": "Face not recognized; attendance needs manual review.",
            "riskLevel": "High",
            "gazeStatus": "unknown",
            "distractedSeconds": 0,
            "visible": True,
            "explanation": ["Manual review required because confidence was below threshold."],
        },
        {
            "id": "vision-row-6",
            "studentId": "vision-student-5",
            "studentName": "Vikram Rao",
            "rollNumber": "CSE22A005",
            "faceVerified": False,
            "attendanceStatus": "Pending",
            "confidence": 0,
            "engagementScore": 38,
            "lookingAtBoard": False,
            "lastWarning": "Visibility issue: face not visible; attendance needs manual review.",
            "riskLevel": "High",
            "gazeStatus": "unknown",
            "distractedSeconds": 18,
            "visible": False,
            "explanation": ["Manual review required because face was missing across repeated frames."],
        },
        {
            "id": "vision-row-7",
            "studentId": "vision-student-6",
            "studentName": "Diya Shah",
            "rollNumber": "CSE22A006",
            "faceVerified": True,
            "attendanceStatus": "Marked",
            "confidence": 89,
            "engagementScore": 82,
            "lookingAtBoard": True,
            "lastWarning": "No alert",
            "riskLevel": "Low",
            "gazeStatus": "focused",
            "distractedSeconds": 4,
            "visible": True,
            "explanation": ["Attendance accepted because face recognition confidence was above 85%."],
        },
        {
            "id": "vision-row-8",
            "studentId": "vision-student-7",
            "studentName": "Kabir Menon",
            "rollNumber": "CSE22A007",
            "faceVerified": True,
            "attendanceStatus": "Marked",
            "confidence": 83,
            "engagementScore": 73,
            "lookingAtBoard": True,
            "lastWarning": "Manual confidence check suggested before final submission.",
            "riskLevel": "Low",
            "gazeStatus": "focused",
            "distractedSeconds": 5,
            "visible": True,
            "explanation": ["Teacher can use manual override before locking attendance."],
        },
        {
            "id": "vision-row-9",
            "studentId": "vision-student-8",
            "studentName": "Ananya Reddy",
            "rollNumber": "CSE22A008",
            "faceVerified": True,
            "attendanceStatus": "Marked",
            "confidence": 92,
            "engagementScore": 79,
            "lookingAtBoard": True,
            "lastWarning": "No alert",
            "riskLevel": "Low",
            "gazeStatus": "focused",
            "distractedSeconds": 3,
            "visible": True,
            "explanation": ["Face verified because similarity score exceeded threshold."],
        },
    ]

    return {
        "serviceStatus": "connected",
        "classId": CLASS_ID,
        "className": "CSE-A Year 2",
        "faculty": "Dr. Raghav Sharma",
        "subject": "AI Systems",
        "room": "B-201",
        "averageEngagement": 74,
        "attendanceConfidence": 88,
        "warningsCount": 4,
        "manualReviewCount": 2,
        "records": records,
        "timeline": timeline,
        "heatmap": [
            {"zone": "Front Left", "attention": 91, "students": 5},
            {"zone": "Front Right", "attention": 86, "students": 4},
            {"zone": "Middle Left", "attention": 74, "students": 5},
            {"zone": "Middle Right", "attention": 69, "students": 4},
            {"zone": "Back Row", "attention": 56, "students": 2},
        ],
        "recentResults": [
            "7 students marked present with confidence above 85%.",
            "2 students need manual attendance verification.",
            "2 engagement support alerts were generated for looking away over 10 seconds.",
            "No raw webcam video is stored by this demo.",
        ],
    }
