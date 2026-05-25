"use client";

import { CheckCircle2, Eye, EyeOff, RotateCcw } from "lucide-react";
import { Badge, Button, Progress, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui";
import type { VisionStudentRecord } from "@/types/vision";

function riskVariant(risk: VisionStudentRecord["riskLevel"]) {
  if (risk === "High") return "danger";
  if (risk === "Medium") return "warning";
  return "success";
}

export function FaceRecognitionTable({
  records,
  onManualOverride
}: {
  records: VisionStudentRecord[];
  onManualOverride: (studentId: string) => void;
}) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Student</TableHead>
          <TableHead>Face verified</TableHead>
          <TableHead>Attendance</TableHead>
          <TableHead>Engagement</TableHead>
          <TableHead>Board</TableHead>
          <TableHead>Last warning</TableHead>
          <TableHead>Risk</TableHead>
          <TableHead>Override</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {records.map((record) => (
          <TableRow key={record.id}>
            <TableCell>
              <div>
                <p className="font-semibold">{record.studentName}</p>
                <p className="text-xs text-muted-foreground">{record.rollNumber}</p>
              </div>
            </TableCell>
            <TableCell>
              <Badge variant={record.faceVerified ? "success" : "warning"}>{record.faceVerified ? `${record.confidence}%` : "Review"}</Badge>
            </TableCell>
            <TableCell>
              <Badge variant={record.attendanceStatus === "Marked" ? "success" : record.attendanceStatus === "Manual Review" ? "warning" : "outline"}>
                {record.attendanceStatus}
              </Badge>
            </TableCell>
            <TableCell className="min-w-36">
              <div className="flex items-center gap-2">
                <Progress value={record.engagementScore} className="h-2" />
                <span className="w-9 text-right text-xs font-semibold">{record.engagementScore}</span>
              </div>
            </TableCell>
            <TableCell>
              <span className="inline-flex items-center gap-1 text-sm">
                {record.lookingAtBoard ? <Eye className="h-4 w-4 text-emerald-500" /> : <EyeOff className="h-4 w-4 text-amber-500" />}
                {record.lookingAtBoard ? "Watching" : "Away"}
              </span>
            </TableCell>
            <TableCell className="max-w-64 text-xs text-muted-foreground">{record.lastWarning}</TableCell>
            <TableCell>
              <Badge variant={riskVariant(record.riskLevel)}>{record.riskLevel}</Badge>
            </TableCell>
            <TableCell>
              <Button variant="ghost" size="sm" onClick={() => onManualOverride(record.studentId)}>
                {record.attendanceStatus === "Marked" ? <CheckCircle2 className="h-4 w-4" /> : <RotateCcw className="h-4 w-4" />}
                Mark
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
