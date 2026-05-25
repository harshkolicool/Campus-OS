"use client";

import { Search } from "lucide-react";
import { Input, Select } from "@/components/ui";

type SearchFilterBarProps = {
  search: string;
  onSearchChange: (value: string) => void;
  filters?: {
    label: string;
    value: string;
    options: string[];
    onChange: (value: string) => void;
  }[];
  placeholder?: string;
};

export function SearchFilterBar({ search, onSearchChange, filters = [], placeholder = "Search" }: SearchFilterBarProps) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-border/70 bg-card/70 p-3 shadow-soft backdrop-blur-xl lg:flex-row">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input value={search} onChange={(event) => onSearchChange(event.target.value)} placeholder={placeholder} className="pl-9" />
      </div>
      {filters.map((filter) => (
        <Select key={filter.label} value={filter.value} onChange={(event) => filter.onChange(event.target.value)} className="lg:w-52">
          {filter.options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </Select>
      ))}
    </div>
  );
}
