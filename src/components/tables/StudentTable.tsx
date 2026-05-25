import { Badge, Progress } from "@/components/ui";
import { DataTable } from "./DataTable";
import { ScoreBadge } from "@/components/shared/ScoreBadge";
import type { Student } from "@/types";

export function StudentTable({ students }: { students: Student[] }) {
  return (
    <DataTable
      data={students}
      columns={[
        {
          header: "Student",
          cell: (student) => (
            <div>
              <p className="font-medium">{student.name}</p>
              <p className="text-xs text-muted-foreground">{student.rollNumber}</p>
            </div>
          )
        },
        { header: "Department", cell: (student) => <Badge variant="outline">{student.departmentCode}</Badge> },
        { header: "CGPA", cell: (student) => <ScoreBadge score={Math.round(student.cgpa * 10)} suffix="" /> },
        {
          header: "Attendance",
          cell: (student) => (
            <div className="min-w-32">
              <div className="mb-1 text-xs text-muted-foreground">{student.attendancePercentage}%</div>
              <Progress value={student.attendancePercentage} />
            </div>
          )
        },
        { header: "Skills", cell: (student) => <div className="flex flex-wrap gap-1">{student.skills.slice(0, 3).map((skill) => <Badge key={skill} variant="secondary">{skill}</Badge>)}</div> }
      ]}
    />
  );
}
