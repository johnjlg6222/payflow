"use client";

import { motion } from "framer-motion";
import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";
import { fadeInUp } from "@/lib/animations";

interface MetricsCounterProps {
  label: string;
  value: number;
  suffix: string;
}

export function MetricsCounter({ label, value, suffix }: MetricsCounterProps) {
  const { count, ref } = useAnimatedCounter(value, 2000, 0);

  const formatted = count.toLocaleString("fr-FR");

  return (
    <motion.div variants={fadeInUp} className="text-center">
      <span
        ref={ref}
        className="block text-3xl font-extrabold text-violet-600 sm:text-4xl"
      >
        {suffix.startsWith("+") ? "+" : ""}
        {formatted}
        {suffix.replace("+", "")}
      </span>
      <span className="mt-1 block text-sm text-slate-500">{label}</span>
    </motion.div>
  );
}
