"use client";

import type { RefObject } from "react";
import { Camera, CameraOff, CheckCircle2, Play, ScanFace, Sparkles, Square, UserPlus } from "lucide-react";
import { Badge, Button, Card, CardContent, CardHeader, CardTitle, Switch } from "@/components/ui";
import type { VisionAnalysisResponse } from "@/types/vision";

export function WebcamPanel({
  videoRef,
  canvasRef,
  cameraActive,
  monitoringEnabled,
  demoMode,
  cameraError,
  latestAnalysis,
  onStartCamera,
  onStopCamera,
  onSimulateClassroom,
  onEnrollFace,
  onMarkAttendance,
  onMonitoringChange
}: {
  videoRef: RefObject<HTMLVideoElement>;
  canvasRef: RefObject<HTMLCanvasElement>;
  cameraActive: boolean;
  monitoringEnabled: boolean;
  demoMode: boolean;
  cameraError?: string;
  latestAnalysis?: VisionAnalysisResponse;
  onStartCamera: () => void;
  onStopCamera: () => void;
  onSimulateClassroom: () => void;
  onEnrollFace: () => void;
  onMarkAttendance: () => void;
  onMonitoringChange: (enabled: boolean) => void;
}) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex flex-col gap-4 border-b border-border/70 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <CardTitle className="flex items-center gap-2">
            <Camera className="h-5 w-5 text-cyan-500" />
            Live classroom camera
          </CardTitle>
          <p className="mt-1 text-sm text-muted-foreground">Frames are sent only while vision monitoring is enabled.</p>
        </div>
        <div className="flex items-center gap-3 rounded-lg border border-border/70 bg-background/60 px-3 py-2">
          <span className="text-sm font-medium">Vision Monitoring Enabled</span>
          <Switch checked={monitoringEnabled} onCheckedChange={onMonitoringChange} />
        </div>
      </CardHeader>
      <CardContent className="space-y-4 p-4">
        <div className="relative aspect-video overflow-hidden rounded-xl border border-border/70 bg-slate-950">
          <video ref={videoRef} className="h-full w-full object-cover" muted playsInline />
          {!cameraActive ? (
            <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_25%,rgba(6,182,212,0.22),transparent_32%),linear-gradient(135deg,rgba(15,23,42,0.98),rgba(30,41,59,0.88))]">
              <div className="max-w-md px-6 text-center text-white">
                <ScanFace className="mx-auto mb-4 h-12 w-12 text-cyan-300" />
                <p className="text-lg font-semibold">Camera is idle</p>
                <p className="mt-2 text-sm text-slate-300">Start the webcam or run the synthetic classroom simulation for a judge-safe demo.</p>
              </div>
            </div>
          ) : null}
          <canvas ref={canvasRef} width={960} height={540} className="absolute inset-0 h-full w-full" />
          <div className="absolute left-3 top-3 flex flex-wrap gap-2">
            <Badge variant={cameraActive ? "success" : "secondary"}>{cameraActive ? "Camera Live" : "Camera Off"}</Badge>
            <Badge variant={monitoringEnabled ? "info" : "outline"}>{monitoringEnabled ? "Analyzing" : "Paused"}</Badge>
            {demoMode ? <Badge variant="violet">Simulation</Badge> : null}
          </div>
          {latestAnalysis ? (
            <div className="absolute bottom-3 left-3 right-3 grid gap-2 rounded-lg border border-white/15 bg-slate-950/70 p-3 text-white backdrop-blur md:grid-cols-3">
              <div>
                <p className="text-xs text-slate-300">Faces detected</p>
                <p className="text-lg font-bold">{latestAnalysis.facesDetected}</p>
              </div>
              <div>
                <p className="text-xs text-slate-300">Board status</p>
                <p className="text-lg font-bold">{latestAnalysis.lookingAtBoard ? "Watching board" : "Attention mixed"}</p>
              </div>
              <div>
                <p className="text-xs text-slate-300">Gaze</p>
                <p className="text-lg font-bold capitalize">{latestAnalysis.gazeStatus}</p>
              </div>
            </div>
          ) : null}
        </div>

        {cameraError ? (
          <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-700 dark:text-amber-200">{cameraError}</div>
        ) : null}

        <div className="flex flex-wrap gap-2">
          <Button variant="premium" onClick={onStartCamera} disabled={cameraActive}>
            <Play className="h-4 w-4" />
            Start camera
          </Button>
          <Button variant="outline" onClick={onStopCamera} disabled={!cameraActive}>
            <Square className="h-4 w-4" />
            Stop camera
          </Button>
          <Button variant="outline" onClick={onSimulateClassroom}>
            <Sparkles className="h-4 w-4" />
            Simulate classroom
          </Button>
          <Button variant="outline" onClick={onEnrollFace}>
            <UserPlus className="h-4 w-4" />
            Enroll face
          </Button>
          <Button variant="outline" onClick={onMarkAttendance}>
            <CheckCircle2 className="h-4 w-4" />
            Mark attendance
          </Button>
          <Button variant="ghost" onClick={onStopCamera}>
            <CameraOff className="h-4 w-4" />
            Stop monitoring
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
