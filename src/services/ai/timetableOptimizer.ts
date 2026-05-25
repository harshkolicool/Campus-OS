import type { TimetableSlot } from "@/types";

export function optimizeTimetable(slots: TimetableSlot[]) {
  const conflicts = slots.filter((slot, index) =>
    slots.some(
      (other, otherIndex) =>
        otherIndex !== index && other.day === slot.day && other.time === slot.time && (other.room === slot.room || other.faculty === slot.faculty)
    )
  );

  const suggestions = [
    {
      title: "Shift AI Systems lab to 10:15 AM",
      reason: "Faculty availability remains open and it reduces back-to-back high-load classes.",
      impact: "+8 engagement score"
    },
    {
      title: "Move Smart Mobility to Mobility Lab block",
      reason: "Room utilization improves because practical sessions are co-located with lab equipment.",
      impact: "+11 room efficiency"
    },
    {
      title: "Reserve Friday 3 PM for mentor office hours",
      reason: "No major lecture conflict and startup teams have high availability then.",
      impact: "+6 innovation engagement"
    }
  ];

  return {
    conflictWarnings: conflicts.map((slot) => `${slot.day} ${slot.time}: ${slot.subject} conflicts in ${slot.room} or faculty schedule.`),
    suggestions
  };
}
