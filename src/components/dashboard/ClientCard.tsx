"use client";

import { motion } from "framer-motion";
import { Calendar, CreditCard } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SourceIndicator } from "./SourceIndicator";
import { formatCurrency } from "@/lib/formatCurrency";
import { fadeInUp } from "@/lib/animations";
import type { Client } from "@/types/client";

interface ClientCardProps {
  client: Client;
  index: number;
}

export function ClientCard({ client, index }: ClientCardProps) {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      animate="visible"
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -4 }}
    >
      <Card className="border-[#1e1e2e] bg-[#12121a] shadow-none h-full transition-colors hover:border-[#6C5CE7]/30">
        <CardContent className="p-5">
          <div className="flex items-start justify-between">
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-sm font-semibold text-[#f1f5f9]">
                {client.name}
              </h3>
              <p className="mt-0.5 text-xs text-slate-400">{client.contact}</p>
            </div>
            <Badge variant="outline" className="shrink-0 border-[#1e1e2e] text-slate-400 text-[10px]">
              {client.sector}
            </Badge>
          </div>

          <div className="mt-4 text-2xl font-bold text-[#f1f5f9]">
            {formatCurrency(client.totalRevenue)}
          </div>

          <div className="mt-3 flex items-center gap-4 text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <CreditCard className="h-3 w-3" />
              {client.totalTransactions} transactions
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {new Date(client.lastActivity).toLocaleDateString("fr-FR", {
                day: "numeric",
                month: "short",
              })}
            </span>
          </div>

          <div className="mt-3 pt-3 border-t border-[#1e1e2e]">
            <SourceIndicator source={client.mainSource} />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
