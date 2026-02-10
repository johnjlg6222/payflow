"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { TransactionFilters } from "@/components/dashboard/TransactionFilters";
import { TransactionsTable } from "@/components/dashboard/TransactionsTable";
import { Pagination } from "@/components/dashboard/Pagination";
import { transactions } from "@/data/transactions";
import { dashboardPageTransition } from "@/lib/animations";
import type { TransactionStatus, PaymentSource } from "@/types/transaction";

const ITEMS_PER_PAGE = 10;

export default function TransactionsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<TransactionStatus | "all">("all");
  const [source, setSource] = useState<PaymentSource | "all">("all");
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = useMemo(() => {
    let result = transactions;

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (tx) =>
          tx.client.toLowerCase().includes(q) ||
          tx.description.toLowerCase().includes(q) ||
          tx.id.toLowerCase().includes(q)
      );
    }

    if (status !== "all") {
      result = result.filter((tx) => tx.status === status);
    }

    if (source !== "all") {
      result = result.filter((tx) => tx.source === source);
    }

    return result;
  }, [search, status, source]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const paginated = filtered.slice(
    (safeCurrentPage - 1) * ITEMS_PER_PAGE,
    safeCurrentPage * ITEMS_PER_PAGE
  );

  const handleFilterChange = () => {
    setCurrentPage(1);
  };

  return (
    <motion.div
      variants={dashboardPageTransition}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="space-y-6"
    >
      <div>
        <h1 className="text-2xl font-bold text-[#f1f5f9]">Transactions</h1>
        <p className="mt-1 text-sm text-slate-400">
          Gérez et suivez toutes vos transactions de paiement
        </p>
      </div>

      <TransactionFilters
        search={search}
        onSearchChange={(v) => {
          setSearch(v);
          handleFilterChange();
        }}
        status={status}
        onStatusChange={(v) => {
          setStatus(v);
          handleFilterChange();
        }}
        source={source}
        onSourceChange={(v) => {
          setSource(v);
          handleFilterChange();
        }}
      />

      <TransactionsTable transactions={paginated} />

      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">
          {filtered.length} transaction{filtered.length > 1 ? "s" : ""} trouvée{filtered.length > 1 ? "s" : ""}
        </p>
        <Pagination
          currentPage={safeCurrentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </motion.div>
  );
}
