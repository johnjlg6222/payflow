"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Lock, Server } from "lucide-react";
import { fadeInUp } from "@/lib/animations";

const badges = [
  { icon: ShieldCheck, label: "SOC 2 Type II" },
  { icon: Lock, label: "RGPD Conforme" },
  { icon: Server, label: "SSL / TLS" },
];

export function SecurityBadges() {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="flex flex-wrap items-center justify-center gap-6"
    >
      {badges.map(({ icon: Icon, label }) => (
        <div
          key={label}
          className="flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/50 px-4 py-2 text-sm text-slate-400"
        >
          <Icon className="size-4 text-emerald-400" />
          <span>{label}</span>
        </div>
      ))}
    </motion.div>
  );
}
