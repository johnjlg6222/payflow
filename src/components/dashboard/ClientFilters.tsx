"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export type ClientSortOption = "revenue" | "name" | "activity";

interface ClientFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  sort: ClientSortOption;
  onSortChange: (value: ClientSortOption) => void;
}

export function ClientFilters({
  search,
  onSearchChange,
  sort,
  onSortChange,
}: ClientFiltersProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
        <Input
          placeholder="Rechercher un client..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="border-[#1e1e2e] bg-[#12121a] pl-9 text-slate-300 placeholder:text-slate-500 focus-visible:ring-[#6C5CE7]/50"
        />
      </div>

      <Select value={sort} onValueChange={(v) => onSortChange(v as ClientSortOption)}>
        <SelectTrigger className="w-full sm:w-[200px] border-[#1e1e2e] bg-[#12121a] text-slate-300">
          <SelectValue placeholder="Trier par" />
        </SelectTrigger>
        <SelectContent className="border-[#1e1e2e] bg-[#12121a] text-slate-300">
          <SelectItem value="revenue">Par CA</SelectItem>
          <SelectItem value="name">Par nom</SelectItem>
          <SelectItem value="activity">Par activité récente</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
