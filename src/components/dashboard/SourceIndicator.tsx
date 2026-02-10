"use client";

import type { PaymentSource } from "@/types/transaction";

const sourceConfig: Record<PaymentSource, { label: string; color: string }> = {
  stripe: { label: "Stripe", color: "bg-violet-500" },
  paypal: { label: "PayPal", color: "bg-blue-400" },
  square: { label: "Square", color: "bg-blue-500" },
  gocardless: { label: "GoCardless", color: "bg-gray-400" },
};

export function SourceIndicator({ source }: { source: PaymentSource }) {
  const config = sourceConfig[source];
  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-slate-300">
      <span className={`inline-block h-2 w-2 rounded-full ${config.color}`} />
      {config.label}
    </span>
  );
}
