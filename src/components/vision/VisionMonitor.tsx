"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  BrainCircuit,
  Camera,
  CheckCircle2,
  Eye,
  FileCheck2,
  Info,
  ScanFace,
  ShieldCheck,
  UserCheck
} from "lucide-react";
import { ClassEngagementChart } from "@/components/vision/ClassEngagementChart";
import { EngagementCard } from "@/components/vision/EngagementCard";
import { FaceRecognitionTable } from "@/components/vision/FaceRecognitionTable";
import { PrivacyNotice } from "@/components/vision/PrivacyNotice";
import { WebcamPanel } from "@/components/vision/WebcamPanel";
import { PageHeader } from "@/components/shared/PageHeader";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Progress,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger
} from "@/components/ui";
import { buildDemoAnalysis, buildDemoClassroom, visionClassId, visionClassroomStudents } from "@/data/vision";
import { analyzeFrame, enrollFace, getDemoClassroom, markVisionAttendance } from "@/services/vision/visionClient";
import type { EnrollFaceResponse, VisionAnalysisResponse, VisionDemoClassroom, VisionStudentRecord } from "@/types/vision";

function serviceBadgeVariant(status: VisionAnalysisResponse["serviceStatus"]) {
  if (status === "connected") return "success";
  if (status === "offline") return "warning";
  return "violet";
}

function serviceLabel(status: VisionAnalysisResponse["serviceStatus"]) {
  if (status === "connected") return "OpenCV Service Connected";
  if (status === "offline") return "OpenCV Service Offline";
  return "Demo Fallback";
}

export function VisionMonitor() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [monitoringEnabled, setMonitoringEnabled] = useState(false);
  const [demoMode, setDemoMode] = useState(true);
  const [cameraError, setCameraError] = useState("");
  const [latestAnalysis, setLatestAnalysis] = useState<VisionAnalysisResponse>(buildDemoAnalysis("demo-fallback"));
  const [classroom, setClassroom] = useState<VisionDemoClassroom>(buildDemoClassroom("demo-fallback"));
  const [records, setRecords] = useState<VisionStudentRecord[]>(classroom.records);
  const [activeTab, setActiveTab] = useState("command");
  const [enrollOpen, setEnrollOpen] = useState(false);
  const [enrollName, setEnrollName] = useState(visionClassroomStudents[0].studentName);
  const [operationMessage, setOperationMessage] = useState("");
  const [enrollResult, setEnrollResult] = useState<EnrollFaceResponse | null>(null);

  useEffect(() => {
    getDemoClassroom().then((data) => {
      setClassroom(data);
      setRecords(data.records);
      setLatestAnalysis((current) => ({ ...current, serviceStatus: data.serviceStatus }));
    });
  }, []);

  const drawOverlay = useCallback((analysis?: VisionAnalysisResponse) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    context.clearRect(0, 0, canvas.width, canvas.height);
    if (!analysis) return;

    const faces = [...analysis.recognizedStudents, ...analysis.unknownFaces];
    faces.forEach((face) => {
      const x = face.boundingBox.x * canvas.width;
      const y = face.boundingBox.y * canvas.height;
      const width = face.boundingBox.width * canvas.width;
      const height = face.boundingBox.height * canvas.height;
      const color = face.verified ? "#10b981" : "#f59e0b";

      context.strokeStyle = color;
      context.lineWidth = 3;
      context.strokeRect(x, y, width, height);
      context.fillStyle = "rgba(15, 23, 42, 0.82)";
      context.fillRect(x, Math.max(0, y - 32), Math.min(280, width + 96), 28);
      context.fillStyle = "#ffffff";
      context.font = "600 16px Inter, system-ui, sans-serif";
      context.fillText(`${face.studentName} ${Math.round(face.confidence)}%`, x + 8, Math.max(18, y - 12));
      context.fillStyle = color;
      context.beginPath();
      context.arc(x + width - 10, y + 12, 5, 0, Math.PI * 2);
      context.fill();
    });
  }, []);

  useEffect(() => {
    drawOverlay(latestAnalysis);
  }, [drawOverlay, latestAnalysis]);

  const captureFrame = useCallback(() => {
    const video = videoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight) return undefined;

    const captureCanvas = document.createElement("canvas");
    captureCanvas.width = video.videoWidth;
    captureCanvas.height = video.videoHeight;
    const context = captureCanvas.getContext("2d");
    if (!context) return undefined;
    context.drawImage(video, 0, 0, captureCanvas.width, captureCanvas.height);
    return captureCanvas.toDataURL("image/jpeg", 0.74);
  }, []);

  const runAnalysis = useCallback(async () => {
    if (!monitoringEnabled) return;
    const frame = cameraActive ? captureFrame() : undefined;
    const response = await analyzeFrame({
      frame,
      classId: visionClassId,
      demoMode: demoMode || !frame
    });
    setLatestAnalysis(response);
  }, [cameraActive, captureFrame, demoMode, monitoringEnabled]);

  useEffect(() => {
    if (!monitoringEnabled) return undefined;
    runAnalysis();
    const timer = window.setInterval(runAnalysis, 2600);
    return () => window.clearInterval(timer);
  }, [monitoringEnabled, runAnalysis]);

  async function startCamera() {
    setCameraError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 1280, height: 720 }, audio: false });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setCameraActive(true);
      setDemoMode(false);
      setMonitoringEnabled(true);
    } catch {
      setCameraError("Camera permission was denied or unavailable. You can still use the synthetic classroom simulation.");
      setDemoMode(true);
      setMonitoringEnabled(false);
    }
  }

  function stopCamera() {
    const stream = videoRef.current?.srcObject as MediaStream | null;
    stream?.getTracks().forEach((track) => track.stop());
    if (videoRef.current) videoRef.current.srcObject = null;
    setCameraActive(false);
    setMonitoringEnabled(false);
    drawOverlay(undefined);
  }

  async function simulateClassroom() {
    setDemoMode(true);
    setMonitoringEnabled(true);
    const demo = await getDemoClassroom();
    const analysis = buildDemoAnalysis(demo.serviceStatus, Date.now() % 8);
    setClassroom(demo);
    setRecords(demo.records);
    setLatestAnalysis(analysis);
    setOperationMessage("Synthetic classroom session started. Judges can test without webcam access.");
  }

  async function confirmEnroll() {
    const selected = visionClassroomStudents.find((student) => student.studentName === enrollName) ?? visionClassroomStudents[0];
    const result = await enrollFace({
      studentId: selected.studentId,
      studentName: selected.studentName,
      rollNumber: selected.rollNumber,
      frame: captureFrame()
    });
    setEnrollResult(result);
    setOperationMessage(result.message);
    setEnrollOpen(false);
  }

  async function markAttendance() {
    const confidences = latestAnalysis.recognizedStudents.reduce<Record<string, number>>((acc, face) => {
      if (face.studentId) acc[face.studentId] = face.confidence;
      return acc;
    }, {});
    const result = await markVisionAttendance({
      classId: visionClassId,
      recognizedStudentIds: Object.keys(confidences),
      confidences
    });

    setRecords((current) =>
      current.map((record) => {
        if (result.attendanceMarked.includes(record.studentId)) {
          return { ...record, attendanceStatus: "Marked", faceVerified: true };
        }
        if (result.manualReviewRequired.includes(record.studentId)) {
          return { ...record, attendanceStatus: "Manual Review" };
        }
        return record;
      })
    );
    setOperationMessage(result.message);
  }

  function manualOverride(studentId: string) {
    setRecords((current) =>
      current.map((record) =>
        record.studentId === studentId
          ? {
              ...record,
              attendanceStatus: "Marked",
              lastWarning: "Manual override used by faculty after verification.",
              explanation: ["Manual override accepted after human review."]
            }
          : record
      )
    );
    setOperationMessage("Manual attendance override applied after faculty verification.");
  }

  const warnings = records.filter((record) => record.lastWarning !== "No alert");
  const markedCount = records.filter((record) => record.attendanceStatus === "Marked").length;
  const distractedCount = records.filter((record) => record.engagementScore < 60 || !record.lookingAtBoard).length;
  const averageEngagement = Math.round(records.reduce((sum, record) => sum + record.engagementScore, 0) / records.length);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="OpenCV Vision Layer"
        title="Smart Classroom Vision"
        description="AI-powered attendance and engagement monitoring using OpenCV."
      >
        <Button asChild variant="outline">
          <Link href="/attendance">
            <FileCheck2 className="h-4 w-4" />
            Attendance page
          </Link>
        </Button>
      </PageHeader>

      <div className="flex flex-wrap gap-2">
        <Badge variant="violet">Demo Mode</Badge>
        <Badge variant="warning">Consent Required</Badge>
        <Badge variant={serviceBadgeVariant(latestAnalysis.serviceStatus)}>{serviceLabel(latestAnalysis.serviceStatus)}</Badge>
        <Badge variant="success">Privacy First</Badge>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="w-full justify-start overflow-x-auto">
          <TabsTrigger value="command">Command Center</TabsTrigger>
          <TabsTrigger value="explainability">Explainability</TabsTrigger>
          <TabsTrigger value="ethics">Privacy</TabsTrigger>
        </TabsList>

        <TabsContent value="command" className="space-y-6">
          <div className="grid gap-4 xl:grid-cols-[1.25fr_0.75fr]">
            <WebcamPanel
              videoRef={videoRef}
              canvasRef={canvasRef}
              cameraActive={cameraActive}
              monitoringEnabled={monitoringEnabled}
              demoMode={demoMode}
              cameraError={cameraError}
              latestAnalysis={latestAnalysis}
              onStartCamera={startCamera}
              onStopCamera={stopCamera}
              onSimulateClassroom={simulateClassroom}
              onEnrollFace={() => setEnrollOpen(true)}
              onMarkAttendance={markAttendance}
              onMonitoringChange={setMonitoringEnabled}
            />

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
              <EngagementCard title="Engagement score" value={`${averageEngagement}%`} description="Weighted by board-facing gaze, visibility, and supportive alert frequency." icon={Activity} progress={averageEngagement} tone="cyan" />
              <EngagementCard title="Faces detected" value={latestAnalysis.facesDetected} description="Live OpenCV detections or synthetic demo detections when the service is offline." icon={ScanFace} progress={(latestAnalysis.facesDetected / 9) * 100} tone="violet" />
              <EngagementCard title="Attendance marked" value={markedCount} description="Accepted only above confidence threshold, with manual review for ambiguous cases." icon={UserCheck} progress={(markedCount / records.length) * 100} tone="emerald" />
              <EngagementCard title="Students distracted" value={distractedCount} description="Supportive engagement alerts, not punitive labels." icon={AlertTriangle} progress={(distractedCount / records.length) * 100} tone={distractedCount > 2 ? "amber" : "emerald"} />
            </div>
          </div>

          {operationMessage ? (
            <div className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 p-3 text-sm text-cyan-800 dark:text-cyan-200">{operationMessage}</div>
          ) : null}

          <div className="grid gap-4 lg:grid-cols-[1fr_0.72fr]">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="h-5 w-5 text-cyan-500" />
                  Teacher dashboard
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FaceRecognitionTable records={records} onManualOverride={manualOverride} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-amber-500" />
                  Engagement support alerts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {warnings.map((record) => (
                  <div key={record.id} className="rounded-lg border border-amber-500/25 bg-amber-500/10 p-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold">{record.studentName}</p>
                      <Badge variant={record.riskLevel === "High" ? "danger" : "warning"}>{record.riskLevel}</Badge>
                    </div>
                    <p className="mt-2 text-xs leading-5 text-muted-foreground">{record.lastWarning}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1fr_0.75fr]">
            <ClassEngagementChart data={classroom.timeline} />
            <Card>
              <CardHeader>
                <CardTitle>Attention timeline</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {classroom.timeline.filter((point) => point.minute % 5 === 0).map((point) => (
                  <div key={point.minute}>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span>{point.minute} min</span>
                      <span className="font-semibold">{point.engagement}%</span>
                    </div>
                    <Progress value={point.engagement} />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="explainability" className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BrainCircuit className="h-5 w-5 text-violet-500" />
                AI explainability
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              {latestAnalysis.explanation.map((item) => (
                <div key={item} className="rounded-lg border border-border/70 bg-background/45 p-3">{item}</div>
              ))}
              <div className="rounded-lg border border-border/70 bg-background/45 p-3">
                Support alerts are designed for teacher awareness and student support, not punishment.
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Decision thresholds</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 md:grid-cols-2">
              {[
                ["Attendance accepted", "Confidence at or above 85%"],
                ["Manual review", "Confidence below 80% or face visibility issue"],
                ["Medium warning", "Engagement score below 60"],
                ["High warning", "Engagement score below 40 or repeated missing face"]
              ].map(([title, detail]) => (
                <div key={title} className="rounded-lg border border-border/70 bg-background/45 p-4">
                  <CheckCircle2 className="mb-3 h-5 w-5 text-emerald-500" />
                  <p className="font-semibold">{title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{detail}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ethics" className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          <PrivacyNotice />
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-emerald-500" />
                Deployment checklist
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                "Written consent and institutional approval before any real deployment.",
                "Clear retention limits and opt-out alternatives for attendance.",
                "Manual attendance fallback for camera denial, visibility issues, or accessibility needs.",
                "Transparent explainability for every attendance and engagement decision."
              ].map((item) => (
                <div key={item} className="flex gap-3 rounded-lg border border-border/70 bg-background/45 p-3 text-sm text-muted-foreground">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500" />
                  {item}
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={enrollOpen} onOpenChange={setEnrollOpen}>
        <DialogContent onClose={() => setEnrollOpen(false)}>
          <DialogHeader>
            <DialogTitle>Enroll face descriptor</DialogTitle>
            <DialogDescription>Demo enrollment stores only a synthetic/mock descriptor. Raw camera images are not retained.</DialogDescription>
          </DialogHeader>
          <div className="mt-4 space-y-3">
            <label className="text-sm font-medium" htmlFor="enroll-student">Student name</label>
            <Input id="enroll-student" value={enrollName} onChange={(event) => setEnrollName(event.target.value)} list="vision-students" />
            <datalist id="vision-students">
              {visionClassroomStudents.map((student) => (
                <option key={student.studentId} value={student.studentName} />
              ))}
            </datalist>
            {enrollResult ? <p className="text-sm text-muted-foreground">{enrollResult.message}</p> : null}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEnrollOpen(false)}>Cancel</Button>
            <Button variant="premium" onClick={confirmEnroll}>Enroll descriptor</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
