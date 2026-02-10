"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { KPICard } from "@/components/dashboard/KPICard";
import { RecentTransactionsTable } from "@/components/dashboard/RecentTransactionsTable";
import { kpis } from "@/data/kpi";
import { dashboardPageTransition } from "@/lib/animations";

const RevenueLineChart = dynamic(
  () =>
    import("@/components/dashboard/RevenueLineChart").then(
      (mod) => mod.RevenueLineChart
    ),
  { ssr: false }
);

const RevenueBySourceChart = dynamic(
  () =>
    import("@/components/dashboard/RevenueBySourceChart").then(
      (mod) => mod.RevenueBySourceChart
    ),
  { ssr: false }
);

export default function DashboardPage() {
  return (
    <motion.div
      variants={dashboardPageTransition}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="space-y-6"
    >
      <div>
        <h1 className="text-2xl font-bold text-[#f1f5f9]">Vue d&apos;ensemble</h1>
        <p className="mt-1 text-sm text-slate-400">
          Bienvenue sur votre tableau de bord PayFlow
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi, index) => (
          <KPICard key={kpi.label} kpi={kpi} index={index} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RevenueLineChart />
        </div>
        <div>
          <RevenueBySourceChart />
        </div>
      </div>

      <RecentTransactionsTable />
    </motion.div>
  );
}
