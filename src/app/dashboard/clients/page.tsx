"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { ClientFilters, type ClientSortOption } from "@/components/dashboard/ClientFilters";
import { ClientList } from "@/components/dashboard/ClientList";
import { clients } from "@/data/clients";
import { dashboardPageTransition } from "@/lib/animations";

export default function ClientsPage() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<ClientSortOption>("revenue");

  const filtered = useMemo(() => {
    let result = clients;

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.contact.toLowerCase().includes(q) ||
          c.sector.toLowerCase().includes(q)
      );
    }

    switch (sort) {
      case "revenue":
        result = [...result].sort((a, b) => b.totalRevenue - a.totalRevenue);
        break;
      case "name":
        result = [...result].sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "activity":
        result = [...result].sort(
          (a, b) =>
            new Date(b.lastActivity).getTime() -
            new Date(a.lastActivity).getTime()
        );
        break;
    }

    return result;
  }, [search, sort]);

  return (
    <motion.div
      variants={dashboardPageTransition}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="space-y-6"
    >
      <div>
        <h1 className="text-2xl font-bold text-[#f1f5f9]">Clients</h1>
        <p className="mt-1 text-sm text-slate-400">
          Consultez et gérez votre portefeuille clients
        </p>
      </div>

      <ClientFilters
        search={search}
        onSearchChange={setSearch}
        sort={sort}
        onSortChange={setSort}
      />

      <ClientList clients={filtered} />
    </motion.div>
  );
}
