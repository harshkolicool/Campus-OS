"use client";

import { useMemo, useState } from "react";
import { UsersRound } from "lucide-react";
import { Button, Input, Select } from "@/components/ui";
import { students } from "@/data/demoData";
import { buildBalancedTeam } from "@/services/ai/teammateRecommender";

export function TeamForm() {
  const [domain, setDomain] = useState("AI");
  const [teamName, setTeamName] = useState("Neural Nexus");
  const team = useMemo(() => buildBalancedTeam(students[0], domain, students), [domain]);

  return (
    <div className="grid gap-4">
      <div className="grid gap-3">
        <Input value={teamName} onChange={(event) => setTeamName(event.target.value)} placeholder="Team name" />
        <Select value={domain} onChange={(event) => setDomain(event.target.value)}>
          <option>AI</option>
          <option>FinTech</option>
          <option>Healthcare</option>
          <option>Education</option>
          <option>Sustainability</option>
          <option>Campus Life</option>
        </Select>
        <Button variant="premium">
          <UsersRound className="h-4 w-4" />
          Generate balanced team
        </Button>
      </div>
      <div className="rounded-xl border border-border/70 bg-background/50 p-4">
        <p className="text-sm font-semibold">{teamName} compatibility: {team.compatibilityScore}%</p>
        <p className="mt-1 text-xs text-muted-foreground">Coverage: {team.coverage.join(", ")}</p>
        <div className="mt-3 grid gap-2">
          {team.teammates.map((item) => (
            <div key={item.student.id} className="rounded-lg bg-muted/55 p-3 text-sm">
              <span className="font-medium">{item.student.name}</span>
              <span className="text-muted-foreground"> · {item.compatibilityScore}% · {item.reasoning[1]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
