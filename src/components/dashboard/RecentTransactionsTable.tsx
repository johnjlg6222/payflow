"use client";

import { motion } from "framer-motion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "./StatusBadge";
import { SourceIndicator } from "./SourceIndicator";
import { transactions } from "@/data/transactions";
import { formatCurrency } from "@/lib/formatCurrency";
import { fadeInUp, fastStagger } from "@/lib/animations";

const recentTransactions = [...transactions]
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  .slice(0, 5);

export function RecentTransactionsTable() {
  return (
    <motion.div variants={fadeInUp} initial="hidden" animate="visible">
      <Card className="border-[#1e1e2e] bg-[#12121a] shadow-none">
        <CardHeader>
          <CardTitle className="text-[#f1f5f9]">Transactions récentes</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-[#1e1e2e] hover:bg-transparent">
                <TableHead className="text-slate-400">Client</TableHead>
                <TableHead className="text-slate-400">Montant</TableHead>
                <TableHead className="text-slate-400">Statut</TableHead>
                <TableHead className="text-slate-400 hidden sm:table-cell">Source</TableHead>
                <TableHead className="text-slate-400 text-right">Date</TableHead>
              </TableRow>
            </TableHeader>
            <motion.tbody
              variants={fastStagger}
              initial="hidden"
              animate="visible"
            >
              {recentTransactions.map((tx) => (
                <motion.tr
                  key={tx.id}
                  variants={{
                    hidden: { opacity: 0, x: -10 },
                    visible: { opacity: 1, x: 0 },
                  }}
                  className="border-[#1e1e2e] hover:bg-[#1e1e2e]/30 transition-colors"
                >
                  <TableCell className="font-medium text-[#f1f5f9]">
                    {tx.client}
                  </TableCell>
                  <TableCell className="text-slate-300">
                    {formatCurrency(tx.amount)}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={tx.status} />
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <SourceIndicator source={tx.source} />
                  </TableCell>
                  <TableCell className="text-right text-slate-400">
                    {new Date(tx.date).toLocaleDateString("fr-FR", {
                      day: "numeric",
                      month: "short",
                    })}
                  </TableCell>
                </motion.tr>
              ))}
            </motion.tbody>
          </Table>
        </CardContent>
      </Card>
    </motion.div>
  );
}
