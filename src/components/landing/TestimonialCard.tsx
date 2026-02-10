"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { scaleIn } from "@/lib/animations";

interface TestimonialCardProps {
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export function TestimonialCard({ name, role, content, avatar }: TestimonialCardProps) {
  return (
    <motion.div
      variants={scaleIn}
      className="group relative rounded-2xl border border-slate-200/80 bg-white p-8 shadow-sm transition-all hover:shadow-lg"
    >
      {/* Stars */}
      <div className="mb-4 flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
        ))}
      </div>

      {/* Quote */}
      <p className="mb-6 text-sm leading-relaxed text-slate-600">
        &ldquo;{content}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-sm font-bold text-white">
          {avatar}
        </div>
        <div>
          <div className="text-sm font-semibold text-slate-900">{name}</div>
          <div className="text-xs text-slate-500">{role}</div>
        </div>
      </div>

      {/* Decorative quote mark */}
      <div className="pointer-events-none absolute right-6 top-6 text-6xl font-serif leading-none text-violet-100">
        &ldquo;
      </div>
    </motion.div>
  );
}
