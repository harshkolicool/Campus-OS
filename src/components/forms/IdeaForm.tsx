"use client";

import { useState } from "react";
import { Lightbulb } from "lucide-react";
import { Button, Input, Select, Textarea } from "@/components/ui";
import { startupCategories } from "@/lib/constants";
import type { StartupIdea } from "@/types";

export function IdeaForm({ onCreate }: { onCreate: (idea: StartupIdea) => void }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("AI");
  const [description, setDescription] = useState("");

  return (
    <form
      className="grid gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        if (!title.trim() || !description.trim()) return;
        onCreate({
          id: `idea-${Date.now()}`,
          title,
          category,
          description,
          ownerId: "student-1",
          ownerName: "Demo Student",
          upvotes: 1,
          prototypeReady: false,
          mentorSupport: false,
          teamSize: 1,
          skillDiversity: 42,
          createdAt: "2026-05-25"
        });
        setTitle("");
        setDescription("");
      }}
    >
      <Input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Startup idea title" />
      <Select value={category} onChange={(event) => setCategory(event.target.value)}>
        {startupCategories.map((item) => (
          <option key={item}>{item}</option>
        ))}
      </Select>
      <Textarea value={description} onChange={(event) => setDescription(event.target.value)} placeholder="What problem does this solve and who benefits?" />
      <Button type="submit" variant="premium">
        <Lightbulb className="h-4 w-4" />
        Submit idea
      </Button>
    </form>
  );
}
