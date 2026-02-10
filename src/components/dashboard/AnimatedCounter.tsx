"use client";

import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";
import { formatCurrency, formatNumber } from "@/lib/formatCurrency";

interface AnimatedCounterProps {
  value: number;
  format: "currency" | "number" | "percent";
  prefix?: string;
  suffix?: string;
  duration?: number;
}

export function AnimatedCounter({
  value,
  format,
  prefix,
  suffix,
  duration = 2000,
}: AnimatedCounterProps) {
  const decimals = format === "percent" ? 1 : 0;
  const { count, ref } = useAnimatedCounter(value, duration, decimals);

  let formatted: string;
  if (format === "currency") {
    formatted = formatCurrency(count);
  } else if (format === "number") {
    formatted = formatNumber(count);
  } else {
    formatted = `${count.toFixed(1)}`;
  }

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
