export type VisionRiskLevel = "Low" | "Medium" | "High";

export type GazeStatus = "focused" | "distracted" | "unknown";

export type VisionAttendanceStatus = "Marked" | "Pending" | "Manual Review" | "Absent";

export type HeadPose = {
  yaw: number;
  pitch: number;
  roll: number;
};

export type FaceBox = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type VisionStudentRecord = {
  id: string;
  studentId: string;
  studentName: string;
  rollNumber: string;
  faceVerified: boolean;
  attendanceStatus: VisionAttendanceStatus;
  confidence: number;
  engagementScore: number;
  lookingAtBoard: boolean;
  lastWarning: string;
  riskLevel: VisionRiskLevel;
  gazeStatus: GazeStatus;
  distractedSeconds: number;
  visible: boolean;
  explanation: string[];
};

export type VisionFaceResult = {
  id: string;
  studentId?: string;
  studentName: string;
  rollNumber?: string;
  confidence: number;
  verified: boolean;
  boundingBox: FaceBox;
  lookingAtBoard: boolean;
  engagementScore: number;
  gazeStatus: GazeStatus;
  headPose: HeadPose;
  warning?: string;
  explanation: string;
};

export type VisionTimelinePoint = {
  minute: number;
  engagement: number;
  focused: number;
  distracted: number;
  warnings: number;
};

export type VisionAnalysisRequest = {
  frame?: string;
  classId: string;
  demoMode: boolean;
};

export type VisionAnalysisResponse = {
  serviceStatus: "connected" | "offline" | "demo-fallback";
  classId: string;
  timestamp: string;
  facesDetected: number;
  recognizedStudents: VisionFaceResult[];
  unknownFaces: VisionFaceResult[];
  attendanceCandidates: { studentId: string; studentName: string; confidence: number }[];
  engagementScore: number;
  lookingAtBoard: boolean;
  headPose: HeadPose;
  gazeStatus: GazeStatus;
  warnings: string[];
  explanation: string[];
};

export type VisionDemoClassroom = {
  serviceStatus: "connected" | "offline" | "demo-fallback";
  classId: string;
  className: string;
  faculty: string;
  subject: string;
  room: string;
  averageEngagement: number;
  attendanceConfidence: number;
  warningsCount: number;
  manualReviewCount: number;
  records: VisionStudentRecord[];
  timeline: VisionTimelinePoint[];
  heatmap: { zone: string; attention: number; students: number }[];
  recentResults: string[];
};

export type EnrollFaceRequest = {
  studentId: string;
  studentName: string;
  rollNumber: string;
  frame?: string;
};

export type EnrollFaceResponse = {
  status: "enrolled" | "demo-enrolled" | "needs-review";
  descriptorSaved: boolean;
  message: string;
};

export type MarkAttendanceRequest = {
  classId: string;
  recognizedStudentIds: string[];
  confidences: Record<string, number>;
};

export type MarkAttendanceResponse = {
  attendanceMarked: string[];
  rejectedLowConfidence: string[];
  manualReviewRequired: string[];
  message: string;
};
