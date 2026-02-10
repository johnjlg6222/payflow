"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-center gap-1">
      <Button
        variant="ghost"
        size="sm"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="text-slate-400 hover:text-white hover:bg-[#1e1e2e]"
      >
        <ChevronLeft className="h-4 w-4" />
        <span className="sr-only">Précédent</span>
      </Button>

      <AnimatePresence mode="wait">
        {pages.map((page) => (
          <motion.button
            key={page}
            onClick={() => onPageChange(page)}
            className={`relative h-8 w-8 rounded-md text-sm font-medium transition-colors ${
              currentPage === page
                ? "text-white"
                : "text-slate-400 hover:text-white hover:bg-[#1e1e2e]"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {currentPage === page && (
              <motion.div
                layoutId="active-page"
                className="absolute inset-0 rounded-md bg-[#6C5CE7]"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative z-10">{page}</span>
          </motion.button>
        ))}
      </AnimatePresence>

      <Button
        variant="ghost"
        size="sm"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="text-slate-400 hover:text-white hover:bg-[#1e1e2e]"
      >
        <ChevronRight className="h-4 w-4" />
        <span className="sr-only">Suivant</span>
      </Button>
    </div>
  );
}
