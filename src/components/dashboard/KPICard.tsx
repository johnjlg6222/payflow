"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { AnimatedCounter } from "./AnimatedCounter";
import { fadeInUp } from "@/lib/animations";
import type { KPI } from "@/types/revenue";

interface KPICardProps {
  kpi: KPI;
  index: number;
}

export function KPICard({ kpi, index }: KPICardProps) {
  const isPositive = kpi.label === "Churn Rate" ? kpi.change < 0 : kpi.change > 0;

  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      animate="visible"
      transition={{ delay: index * 0.1 }}
    >
      <Card className="border-[#1e1e2e] bg-[#12121a] shadow-none">
        <CardContent className="p-6">
          <p className="text-sm font-medium text-slate-400">{kpi.label}</p>
          <div className="mt-2 text-3xl font-bold text-[#f1f5f9]">
            <AnimatedCounter
              value={kpi.value}
              format={kpi.format}
              prefix={kpi.prefix}
              suffix={kpi.suffix}
            />
          </div>
          <div className="mt-2 flex items-center gap-1.5">
            {isPositive ? (
              <TrendingUp className="h-4 w-4 text-emerald-400" />
            ) : (
              <TrendingDown className="h-4 w-4 text-red-400" />
            )}
            <span
              className={`text-sm font-medium ${
                isPositive ? "text-emerald-400" : "text-red-400"
              }`}
            >
              {kpi.change > 0 ? "+" : ""}
              {kpi.change}%
            </span>
            <span className="text-xs text-slate-500">{kpi.changeLabel}</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
