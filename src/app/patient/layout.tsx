"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserPlus, Pill, ReceiptText, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { name: "Pendaftaran & Booking", href: "/patient/register", icon: UserPlus },
  { name: "Apotek & Resep", href: "/patient/pharmacy", icon: Pill },
  { name: "Pembayaran & BPJS", href: "/patient/checkout", icon: ReceiptText },
  { name: "Riwayat Medis", href: "/patient/history", icon: Clock },
];

export default function PatientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex-1 flex flex-col p-4 md:p-6 lg:p-8 max-w-5xl mx-auto w-full relative">
      <div className="mb-6 p-1 bg-slate-100 rounded-xl flex flex-wrap gap-1 shadow-sm border border-slate-200 max-w-max mx-auto md:mx-0">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href;
          const Icon = tab.icon;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm transition-all duration-200",
                isActive 
                  ? "bg-white text-blue-600 shadow-sm border border-slate-200/50" 
                  : "text-slate-500 hover:text-slate-700 hover:bg-slate-200/50"
              )}
            >
              <Icon className="w-4 h-4" />
              {tab.name}
            </Link>
          );
        })}
      </div>
      
      {/* Content Area */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm min-h-[500px]">
        {children}
      </div>
    </div>
  );
}
