"use client";

import Link from "next/link";
import { Activity, UserRound, Stethoscope, LayoutDashboard, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const roles = [
  {
    id: "admin",
    name: "Administrator",
    description: "Manage hospital metrics, revenue, and daily admissions.",
    icon: LayoutDashboard,
    href: "/dashboard",
    color: "bg-purple-100 text-purple-600",
    border: "hover:border-purple-300",
    shadow: "hover:shadow-purple-100",
  },
  {
    id: "patient",
    name: "Pasien",
    description: "Daftar periksa, booking kamar, farmasi, dan pembayaran.",
    icon: UserRound,
    href: "/patient/register",
    color: "bg-blue-100 text-blue-600",
    border: "hover:border-blue-300",
    shadow: "hover:shadow-blue-100",
  },
  {
    id: "doctor",
    name: "Dokter",
    description: "Lihat jadwal pasien, diagnosa, dan waktu periksa hari ini.",
    icon: Stethoscope,
    href: "/doctor/dashboard",
    color: "bg-emerald-100 text-emerald-600",
    border: "hover:border-emerald-300",
    shadow: "hover:shadow-emerald-100",
  },
];

export default function LandingPage() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 bg-gradient-to-br from-slate-50 to-blue-50/50">
      <div className="w-full max-w-4xl text-center space-y-12">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 border border-blue-200 text-blue-700 font-medium text-sm mb-4 group cursor-default">
            <Activity className="w-4 h-4 animate-pulse" />
            <span className="tracking-wide">SISTEM INFORMASI RUMAH SAKIT</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900">
            Pilih Role Pengguna
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
            Selamat datang di simulasi platform manajemen rumah sakit. Pilihlah role di bawah ini untuk memulai.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid md:grid-cols-3 gap-6"
        >
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <Link key={role.id} href={role.href} className="group block">
                <div className={`glass h-full p-8 rounded-3xl border-2 border-transparent transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-xl ${role.border} ${role.shadow} text-left flex flex-col`}>
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${role.color}`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800 mb-3 group-hover:text-slate-900">
                    {role.name}
                  </h3>
                  <p className="text-slate-500 font-medium leading-relaxed mb-8 flex-1">
                    {role.description}
                  </p>
                  <div className="flex items-center text-sm font-bold text-slate-400 group-hover:text-slate-800 transition-colors mt-auto">
                    Masuk sebagai {role.name}
                    <ChevronRight className="w-4 h-4 ml-1 opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
                  </div>
                </div>
              </Link>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
