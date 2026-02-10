"use client";

import { motion } from "framer-motion";
import { integrations } from "@/data/integrations";

export function InfiniteCarousel() {
  const items = [...integrations, ...integrations];

  return (
    <div className="relative overflow-hidden py-8">
      {/* Left fade */}
      <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-[#f8fafc] to-transparent" />
      {/* Right fade */}
      <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-[#f8fafc] to-transparent" />

      <div className="animate-scroll-left flex w-max gap-8">
        {items.map((integration, i) => (
          <motion.div
            key={`${integration.name}-${i}`}
            whileHover={{ scale: 1.05 }}
            className="group flex h-20 w-44 flex-shrink-0 items-center justify-center gap-3 rounded-xl border border-slate-200/80 bg-white px-6 shadow-sm transition-all hover:border-violet-200 hover:shadow-md"
          >
            <div
              className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg text-lg font-bold text-white transition-all grayscale group-hover:grayscale-0"
              style={{ backgroundColor: integration.color }}
            >
              {integration.name.charAt(0)}
            </div>
            <span className="text-sm font-semibold text-slate-700 transition-colors group-hover:text-slate-900">
              {integration.name}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
