"use client";

import { motion } from "framer-motion";
import { LayoutDashboard, Activity, BellRing, FileBarChart, type LucideIcon } from "lucide-react";
import { GlowEffect } from "@/components/shared/GlowEffect";
import { fadeInUp } from "@/lib/animations";

const iconMap: Record<string, LucideIcon> = {
  "layout-dashboard": LayoutDashboard,
  activity: Activity,
  "bell-ring": BellRing,
  "file-bar-chart": FileBarChart,
};

interface FeatureCardProps {
  title: string;
  description: string;
  icon: string;
}

export function FeatureCard({ title, description, icon }: FeatureCardProps) {
  const Icon = iconMap[icon] || LayoutDashboard;

  return (
    <motion.div variants={fadeInUp}>
      <GlowEffect className="h-full rounded-2xl">
        <motion.div
          whileHover={{ y: -8 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="group relative h-full rounded-2xl border border-slate-200/80 bg-white p-8 shadow-sm transition-shadow hover:shadow-lg"
        >
          <motion.div
            whileHover={{ rotate: 5, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="mb-5 inline-flex rounded-xl bg-violet-100 p-3"
          >
            <Icon className="size-6 text-violet-600" />
          </motion.div>

          <h3 className="mb-3 text-lg font-semibold text-slate-900">
            {title}
          </h3>
          <p className="text-sm leading-relaxed text-slate-600">
            {description}
          </p>
        </motion.div>
      </GlowEffect>
    </motion.div>
  );
}
