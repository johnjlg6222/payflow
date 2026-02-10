"use client";

import { ClientCard } from "./ClientCard";
import type { Client } from "@/types/client";

interface ClientListProps {
  clients: Client[];
}

export function ClientList({ clients }: ClientListProps) {
  if (clients.length === 0) {
    return (
      <div className="flex items-center justify-center rounded-lg border border-[#1e1e2e] bg-[#12121a] py-12">
        <p className="text-slate-400">Aucun client trouvé</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {clients.map((client, index) => (
        <ClientCard key={client.id} client={client} index={index} />
      ))}
    </div>
  );
}
