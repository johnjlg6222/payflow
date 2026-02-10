"use client";

import { motion } from "framer-motion";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";

interface PricingToggleProps {
  isYearly: boolean;
  onToggle: (value: boolean) => void;
}

export function PricingToggle({ isYearly, onToggle }: PricingToggleProps) {
  return (
    <div className="flex items-center justify-center gap-3">
      <span
        className={`text-sm font-medium transition-colors ${
          !isYearly ? "text-slate-900" : "text-slate-400"
        }`}
      >
        Mensuel
      </span>
      <Switch checked={isYearly} onCheckedChange={onToggle} />
      <span
        className={`text-sm font-medium transition-colors ${
          isYearly ? "text-slate-900" : "text-slate-400"
        }`}
      >
        Annuel
      </span>
      {isYearly && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: -10 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
        >
          <Badge className="bg-emerald-100 text-emerald-700 border-0">
            Economisez 20%
          </Badge>
        </motion.div>
      )}
    </div>
  );
}
