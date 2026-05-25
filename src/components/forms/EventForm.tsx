"use client";

import { useState } from "react";
import { CalendarPlus } from "lucide-react";
import { Button, Input, Select } from "@/components/ui";
import type { CampusEvent } from "@/types";

export function EventForm({ onCreate }: { onCreate: (event: CampusEvent) => void }) {
  const [title, setTitle] = useState("");
  const [club, setClub] = useState("Campus Pulse Lab");
  const [capacity, setCapacity] = useState(120);

  return (
    <form
      className="grid gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        if (!title.trim()) return;
        onCreate({
          id: `event-${Date.now()}`,
          title,
          club,
          category: "Demo Event",
          date: "2026-06-08",
          location: "Innovation Studio",
          capacity,
          registeredCount: 0
        });
        setTitle("");
      }}
    >
      <Input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Event title" />
      <Select value={club} onChange={(event) => setClub(event.target.value)}>
        <option>Campus Pulse Lab</option>
        <option>Neural Founders Club</option>
        <option>Green Mobility Cell</option>
        <option>Design & Debate Studio</option>
      </Select>
      <Input type="number" value={capacity} onChange={(event) => setCapacity(Number(event.target.value))} min={20} max={500} />
      <Button type="submit" variant="premium">
        <CalendarPlus className="h-4 w-4" />
        Create event
      </Button>
    </form>
  );
}
