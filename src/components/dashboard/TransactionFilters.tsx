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
import type { TransactionStatus, PaymentSource } from "@/types/transaction";

interface TransactionFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  status: TransactionStatus | "all";
  onStatusChange: (value: TransactionStatus | "all") => void;
  source: PaymentSource | "all";
  onSourceChange: (value: PaymentSource | "all") => void;
}

export function TransactionFilters({
  search,
  onSearchChange,
  status,
  onStatusChange,
  source,
  onSourceChange,
}: TransactionFiltersProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
        <Input
          placeholder="Rechercher une transaction..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="border-[#1e1e2e] bg-[#12121a] pl-9 text-slate-300 placeholder:text-slate-500 focus-visible:ring-[#6C5CE7]/50"
        />
      </div>

      <Select value={status} onValueChange={(v) => onStatusChange(v as TransactionStatus | "all")}>
        <SelectTrigger className="w-full sm:w-[160px] border-[#1e1e2e] bg-[#12121a] text-slate-300">
          <SelectValue placeholder="Statut" />
        </SelectTrigger>
        <SelectContent className="border-[#1e1e2e] bg-[#12121a] text-slate-300">
          <SelectItem value="all">Tous</SelectItem>
          <SelectItem value="completed">Complété</SelectItem>
          <SelectItem value="pending">En attente</SelectItem>
          <SelectItem value="failed">Échoué</SelectItem>
          <SelectItem value="refunded">Remboursé</SelectItem>
        </SelectContent>
      </Select>

      <Select value={source} onValueChange={(v) => onSourceChange(v as PaymentSource | "all")}>
        <SelectTrigger className="w-full sm:w-[160px] border-[#1e1e2e] bg-[#12121a] text-slate-300">
          <SelectValue placeholder="Source" />
        </SelectTrigger>
        <SelectContent className="border-[#1e1e2e] bg-[#12121a] text-slate-300">
          <SelectItem value="all">Tous</SelectItem>
          <SelectItem value="stripe">Stripe</SelectItem>
          <SelectItem value="paypal">PayPal</SelectItem>
          <SelectItem value="square">Square</SelectItem>
          <SelectItem value="gocardless">GoCardless</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
