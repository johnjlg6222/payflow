"use client";

import { Badge } from "@/components/ui/badge";
import type { TransactionStatus } from "@/types/transaction";

const statusConfig: Record<TransactionStatus, { label: string; className: string }> = {
  completed: { label: "Complété", className: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20" },
  pending: { label: "En attente", className: "bg-yellow-500/15 text-yellow-400 border-yellow-500/20" },
  failed: { label: "Échoué", className: "bg-red-500/15 text-red-400 border-red-500/20" },
  refunded: { label: "Remboursé", className: "bg-blue-500/15 text-blue-400 border-blue-500/20" },
};

export function StatusBadge({ status }: { status: TransactionStatus }) {
  const config = statusConfig[status];
  return (
    <Badge variant="outline" className={config.className}>
      {config.label}
    </Badge>
  );
}
