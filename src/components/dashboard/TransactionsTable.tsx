"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpDown } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "./StatusBadge";
import { SourceIndicator } from "./SourceIndicator";
import { formatCurrency } from "@/lib/formatCurrency";
import { fastStagger } from "@/lib/animations";
import type { Transaction } from "@/types/transaction";

type SortKey = "client" | "amount" | "date" | "status";
type SortDir = "asc" | "desc";

interface TransactionsTableProps {
  transactions: Transaction[];
}

export function TransactionsTable({ transactions }: TransactionsTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>("date");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  const sorted = [...transactions].sort((a, b) => {
    const dir = sortDir === "asc" ? 1 : -1;
    switch (sortKey) {
      case "client":
        return dir * a.client.localeCompare(b.client);
      case "amount":
        return dir * (a.amount - b.amount);
      case "date":
        return dir * (new Date(a.date).getTime() - new Date(b.date).getTime());
      case "status":
        return dir * a.status.localeCompare(b.status);
      default:
        return 0;
    }
  });

  const SortButton = ({ label, sortKeyName }: { label: string; sortKeyName: SortKey }) => (
    <button
      onClick={() => handleSort(sortKeyName)}
      className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
    >
      {label}
      <ArrowUpDown className="h-3 w-3" />
    </button>
  );

  return (
    <Card className="border-[#1e1e2e] bg-[#12121a] shadow-none">
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="border-[#1e1e2e] hover:bg-transparent">
              <TableHead>
                <SortButton label="Client" sortKeyName="client" />
              </TableHead>
              <TableHead>
                <SortButton label="Montant" sortKeyName="amount" />
              </TableHead>
              <TableHead>
                <SortButton label="Statut" sortKeyName="status" />
              </TableHead>
              <TableHead className="hidden md:table-cell text-slate-400">Source</TableHead>
              <TableHead className="text-right">
                <SortButton label="Date" sortKeyName="date" />
              </TableHead>
            </TableRow>
          </TableHeader>
          <motion.tbody
            variants={fastStagger}
            initial="hidden"
            animate="visible"
          >
            {sorted.map((tx) => (
              <motion.tr
                key={tx.id}
                variants={{
                  hidden: { opacity: 0, x: -10 },
                  visible: { opacity: 1, x: 0 },
                }}
                className="border-[#1e1e2e] hover:bg-[#1e1e2e]/30 transition-colors"
              >
                <TableCell>
                  <div>
                    <p className="font-medium text-[#f1f5f9]">{tx.client}</p>
                    <p className="text-xs text-slate-500">{tx.description}</p>
                  </div>
                </TableCell>
                <TableCell className="text-slate-300 font-medium">
                  {formatCurrency(tx.amount)}
                </TableCell>
                <TableCell>
                  <StatusBadge status={tx.status} />
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  <SourceIndicator source={tx.source} />
                </TableCell>
                <TableCell className="text-right text-slate-400">
                  {new Date(tx.date).toLocaleDateString("fr-FR", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </TableCell>
              </motion.tr>
            ))}
          </motion.tbody>
        </Table>
      </CardContent>
    </Card>
  );
}
