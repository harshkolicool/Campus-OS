import type { VisionAnalysisResponse, VisionDemoClassroom, VisionStudentRecord, VisionTimelinePoint } from "@/types/vision";

export const visionClassId = "cse-a-year-2";

export const visionClassroomStudents = [
  { studentId: "vision-student-1", studentName: "Aarav Sharma", rollNumber: "CSE22A001" },
  { studentId: "vision-student-2", studentName: "Meera Iyer", rollNumber: "CSE22A002" },
  { studentId: "vision-student-3", studentName: "Rohan Patel", rollNumber: "CSE22A003" },
  { studentId: "vision-student-4", studentName: "Sana Khan", rollNumber: "CSE22A004" },
  { studentId: "vision-student-5", studentName: "Vikram Rao", rollNumber: "CSE22A005" },
  { studentId: "vision-student-6", studentName: "Diya Shah", rollNumber: "CSE22A006" },
  { studentId: "vision-student-7", studentName: "Kabir Menon", rollNumber: "CSE22A007" },
  { studentId: "vision-student-8", studentName: "Ananya Reddy", rollNumber: "CSE22A008" },
  { studentId: "vision-student-9", studentName: "Vivaan Nair", rollNumber: "CSE22A009" },
  { studentId: "vision-student-10", studentName: "Priya Das", rollNumber: "CSE22A010" },
  { studentId: "vision-student-11", studentName: "Neil Fernandes", rollNumber: "CSE22A011" },
  { studentId: "vision-student-12", studentName: "Kavya Reddy", rollNumber: "CSE22A012" },
  { studentId: "vision-student-13", studentName: "Aditya Joshi", rollNumber: "CSE22A013" },
  { studentId: "vision-student-14", studentName: "Nisha Menon", rollNumber: "CSE22A014" },
  { studentId: "vision-student-15", studentName: "Yash Gupta", rollNumber: "CSE22A015" },
  { studentId: "vision-student-16", studentName: "Tara Sinha", rollNumber: "CSE22A016" },
  { studentId: "vision-student-17", studentName: "Dev Malhotra", rollNumber: "CSE22A017" },
  { studentId: "vision-student-18", studentName: "Aisha Qureshi", rollNumber: "CSE22A018" },
  { studentId: "vision-student-19", studentName: "Ishaan Kapoor", rollNumber: "CSE22A019" },
  { studentId: "vision-student-20", studentName: "Riya Sen", rollNumber: "CSE22A020" }
];

export const visionSessionRecords: VisionStudentRecord[] = [
  {
    id: "vision-row-1",
    studentId: "vision-student-1",
    studentName: "Aarav Sharma",
    rollNumber: "CSE22A001",
    faceVerified: true,
    attendanceStatus: "Marked",
    confidence: 96,
    engagementScore: 88,
    lookingAtBoard: true,
    lastWarning: "No alert",
    riskLevel: "Low",
    gazeStatus: "focused",
    distractedSeconds: 2,
    visible: true,
    explanation: [
      "Face verified because similarity score exceeded the 85% attendance threshold.",
      "Attendance accepted because face recognition confidence was above 85%."
    ]
  },
  {
    id: "vision-row-2",
    studentId: "vision-student-2",
    studentName: "Meera Iyer",
    rollNumber: "CSE22A002",
    faceVerified: true,
    attendanceStatus: "Marked",
    confidence: 94,
    engagementScore: 91,
    lookingAtBoard: true,
    lastWarning: "No alert",
    riskLevel: "Low",
    gazeStatus: "focused",
    distractedSeconds: 1,
    visible: true,
    explanation: [
      "Face verified because similarity score exceeded threshold.",
      "Engagement remained high because board-facing gaze was stable."
    ]
  },
  {
    id: "vision-row-3",
    studentId: "vision-student-3",
    studentName: "Rohan Patel",
    rollNumber: "CSE22A003",
    faceVerified: true,
    attendanceStatus: "Marked",
    confidence: 87,
    engagementScore: 52,
    lookingAtBoard: false,
    lastWarning: "Engagement support alert: student may be distracted for 12 seconds.",
    riskLevel: "Medium",
    gazeStatus: "distracted",
    distractedSeconds: 12,
    visible: true,
    explanation: [
      "Attendance accepted because face recognition confidence was above 85%.",
      "Engagement reduced because the student looked away for more than 10 seconds."
    ]
  },
  {
    id: "vision-row-4",
    studentId: "vision-student-4",
    studentName: "Sana Khan",
    rollNumber: "CSE22A004",
    faceVerified: true,
    attendanceStatus: "Marked",
    confidence: 91,
    engagementScore: 64,
    lookingAtBoard: false,
    lastWarning: "Engagement support alert: looking away frequently; teacher may check if support is needed.",
    riskLevel: "Medium",
    gazeStatus: "distracted",
    distractedSeconds: 11,
    visible: true,
    explanation: [
      "Face verified because similarity score exceeded threshold.",
      "Engagement reduced because board attention dipped below the class baseline."
    ]
  },
  {
    id: "vision-row-5",
    studentId: "unknown-face-1",
    studentName: "Unknown Face 1",
    rollNumber: "Manual review",
    faceVerified: false,
    attendanceStatus: "Manual Review",
    confidence: 42,
    engagementScore: 46,
    lookingAtBoard: false,
    lastWarning: "Face not recognized; attendance needs manual review.",
    riskLevel: "High",
    gazeStatus: "unknown",
    distractedSeconds: 0,
    visible: true,
    explanation: [
      "Manual review required because confidence was below threshold.",
      "No raw webcam frame is stored by the demo."
    ]
  },
  {
    id: "vision-row-6",
    studentId: "vision-student-5",
    studentName: "Vikram Rao",
    rollNumber: "CSE22A005",
    faceVerified: false,
    attendanceStatus: "Pending",
    confidence: 0,
    engagementScore: 38,
    lookingAtBoard: false,
    lastWarning: "Visibility issue: face not visible; attendance needs manual review.",
    riskLevel: "High",
    gazeStatus: "unknown",
    distractedSeconds: 18,
    visible: false,
    explanation: [
      "Manual review required because face was missing across repeated frames.",
      "Engagement support alert is non-punitive and meant to help the teacher check context."
    ]
  },
  {
    id: "vision-row-7",
    studentId: "vision-student-6",
    studentName: "Diya Shah",
    rollNumber: "CSE22A006",
    faceVerified: true,
    attendanceStatus: "Marked",
    confidence: 89,
    engagementScore: 82,
    lookingAtBoard: true,
    lastWarning: "No alert",
    riskLevel: "Low",
    gazeStatus: "focused",
    distractedSeconds: 4,
    visible: true,
    explanation: ["Attendance accepted because face recognition confidence was above 85%."]
  },
  {
    id: "vision-row-8",
    studentId: "vision-student-7",
    studentName: "Kabir Menon",
    rollNumber: "CSE22A007",
    faceVerified: true,
    attendanceStatus: "Marked",
    confidence: 83,
    engagementScore: 73,
    lookingAtBoard: true,
    lastWarning: "Manual confidence check suggested before final submission.",
    riskLevel: "Low",
    gazeStatus: "focused",
    distractedSeconds: 5,
    visible: true,
    explanation: [
      "Face verified for classroom context, but confidence is close to manual review band.",
      "Teacher can use manual override before locking attendance."
    ]
  },
  {
    id: "vision-row-9",
    studentId: "vision-student-8",
    studentName: "Ananya Reddy",
    rollNumber: "CSE22A008",
    faceVerified: true,
    attendanceStatus: "Marked",
    confidence: 92,
    engagementScore: 79,
    lookingAtBoard: true,
    lastWarning: "No alert",
    riskLevel: "Low",
    gazeStatus: "focused",
    distractedSeconds: 3,
    visible: true,
    explanation: ["Face verified because similarity score exceeded threshold."]
  }
];

export const visionTimeline: VisionTimelinePoint[] = Array.from({ length: 31 }, (_, minute) => {
  const engagement = Math.max(58, Math.min(94, 84 + Math.round(Math.sin(minute / 4) * 7) - (minute > 18 ? 6 : 0)));
  const distracted = minute > 20 ? 3 : minute > 10 ? 2 : 1;

  return {
    minute,
    engagement,
    focused: Math.max(5, Math.round((engagement / 100) * 8)),
    distracted,
    warnings: minute > 22 ? 3 : minute > 12 ? 2 : 1
  };
});

export const visionHeatmap = [
  { zone: "Front Left", attention: 91, students: 5 },
  { zone: "Front Right", attention: 86, students: 4 },
  { zone: "Middle Left", attention: 74, students: 5 },
  { zone: "Middle Right", attention: 69, students: 4 },
  { zone: "Back Row", attention: 56, students: 2 }
];

export function buildDemoClassroom(serviceStatus: VisionDemoClassroom["serviceStatus"] = "demo-fallback"): VisionDemoClassroom {
  return {
    serviceStatus,
    classId: visionClassId,
    className: "CSE-A Year 2",
    faculty: "Dr. Raghav Sharma",
    subject: "AI Systems",
    room: "B-201",
    averageEngagement: 74,
    attendanceConfidence: 88,
    warningsCount: visionSessionRecords.filter((record) => record.lastWarning !== "No alert").length,
    manualReviewCount: visionSessionRecords.filter((record) => record.attendanceStatus === "Manual Review" || record.attendanceStatus === "Pending").length,
    records: visionSessionRecords,
    timeline: visionTimeline,
    heatmap: visionHeatmap,
    recentResults: [
      "7 students marked present with confidence above 85%.",
      "2 students need manual attendance verification.",
      "2 engagement support alerts were generated for looking away over 10 seconds.",
      "No raw webcam video is stored by this demo."
    ]
  };
}

export function buildDemoAnalysis(serviceStatus: VisionAnalysisResponse["serviceStatus"] = "demo-fallback", frameIndex = 0): VisionAnalysisResponse {
  const visibleRecords = visionSessionRecords.filter((record) => record.visible).slice(0, 8);
  const focusedCount = visibleRecords.filter((record) => record.lookingAtBoard).length;
  const recognized = visibleRecords
    .filter((record) => record.faceVerified)
    .slice(0, 6)
    .map((record, index) => ({
      id: `face-${record.studentId}`,
      studentId: record.studentId,
      studentName: record.studentName,
      rollNumber: record.rollNumber,
      confidence: record.confidence,
      verified: record.faceVerified,
      boundingBox: {
        x: 0.08 + (index % 3) * 0.28,
        y: 0.16 + Math.floor(index / 3) * 0.28,
        width: 0.16,
        height: 0.24
      },
      lookingAtBoard: record.lookingAtBoard,
      engagementScore: Math.max(30, Math.min(98, record.engagementScore + ((frameIndex + index) % 3) - 1)),
      gazeStatus: record.gazeStatus,
      headPose: {
        yaw: record.lookingAtBoard ? 3 + index : 22 + index * 2,
        pitch: record.lookingAtBoard ? 2 : -7,
        roll: index % 2 === 0 ? 1 : -2
      },
      warning: record.lastWarning === "No alert" ? undefined : record.lastWarning,
      explanation: record.explanation[0]
    }));

  const unknownFaces = visibleRecords
    .filter((record) => !record.faceVerified)
    .slice(0, 1)
    .map((record) => ({
      id: "face-unknown-1",
      studentName: record.studentName,
      confidence: record.confidence,
      verified: false,
      boundingBox: { x: 0.76, y: 0.22, width: 0.15, height: 0.23 },
      lookingAtBoard: false,
      engagementScore: record.engagementScore,
      gazeStatus: record.gazeStatus,
      headPose: { yaw: 31, pitch: -4, roll: 3 },
      warning: record.lastWarning,
      explanation: "Manual review required because confidence was below threshold."
    }));

  const warnings = visionSessionRecords
    .filter((record) => record.lastWarning !== "No alert")
    .map((record) => record.lastWarning)
    .slice(0, 4);

  return {
    serviceStatus,
    classId: visionClassId,
    timestamp: new Date().toISOString(),
    facesDetected: recognized.length + unknownFaces.length,
    recognizedStudents: recognized,
    unknownFaces,
    attendanceCandidates: recognized
      .filter((face) => face.confidence >= 85)
      .map((face) => ({ studentId: face.studentId ?? "", studentName: face.studentName, confidence: face.confidence })),
    engagementScore: Math.round(visibleRecords.reduce((sum, record) => sum + record.engagementScore, 0) / visibleRecords.length),
    lookingAtBoard: focusedCount >= visibleRecords.length / 2,
    headPose: { yaw: frameIndex % 2 === 0 ? 6 : 14, pitch: 1, roll: -1 },
    gazeStatus: focusedCount >= visibleRecords.length / 2 ? "focused" : "distracted",
    warnings,
    explanation: [
      "Face verified because similarity score exceeded threshold.",
      "Engagement reduced when a student looked away for more than 10 seconds.",
      "Manual review required when confidence was below 80%.",
      "Attendance accepted when face recognition confidence was above 85%."
    ]
  };
}
