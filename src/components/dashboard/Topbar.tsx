"use client";

import { usePathname } from "next/navigation";
import { Menu, Search, Bell } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";

const breadcrumbMap: Record<string, string> = {
  "/dashboard": "Vue d'ensemble",
  "/dashboard/transactions": "Transactions",
  "/dashboard/clients": "Clients",
};

interface TopbarProps {
  onMenuClick: () => void;
}

export function Topbar({ onMenuClick }: TopbarProps) {
  const pathname = usePathname();
  const currentPage = breadcrumbMap[pathname] || "Dashboard";

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-[#1e1e2e] bg-[#0a0a0f]/80 px-4 backdrop-blur-md sm:px-6">
      <button
        onClick={onMenuClick}
        className="rounded-md p-2 text-slate-400 hover:text-white lg:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="flex items-center gap-2 text-sm">
        <span className="text-slate-500">Dashboard</span>
        <span className="text-slate-600">/</span>
        <span className="font-medium text-[#f1f5f9]">{currentPage}</span>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <Input
            placeholder="Rechercher..."
            className="w-64 border-[#1e1e2e] bg-[#12121a] pl-9 text-slate-300 placeholder:text-slate-500 focus-visible:ring-[#6C5CE7]/50"
          />
        </div>

        <button className="relative rounded-md p-2 text-slate-400 hover:text-white transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#6C5CE7] text-[10px] font-bold text-white">
            3
          </span>
        </button>

        <Avatar size="default">
          <AvatarFallback className="bg-[#6C5CE7] text-white text-xs font-semibold">
            JD
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
