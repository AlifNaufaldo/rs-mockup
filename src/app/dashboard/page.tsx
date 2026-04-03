"use client";

import { motion } from "framer-motion";
import { 
  DollarSign, 
  Users, 
  Activity, 
  Stethoscope,  
  ShieldCheck,
  TrendingUp,
  ArrowUpRight
} from "lucide-react";

const stats = [
  {
    title: "Total Pendapatan Bulanan",
    value: "Rp 1.450.000.000",
    increase: "+12.5%",
    icon: DollarSign,
    color: "text-emerald-600",
    bg: "bg-emerald-100",
    border: "border-emerald-200"
  },
  {
    title: "Total Pendapatan Harian",
    value: "Rp 45.200.000",
    increase: "+8.2%",
    icon: TrendingUp,
    color: "text-blue-600",
    bg: "bg-blue-100",
    border: "border-blue-200"
  },
];

const patientStats = [
  {
    title: "Masuk IGD",
    value: "142",
    desc: "Pasien darurat hari ini",
    icon: Activity,
    color: "text-red-600",
    bg: "bg-red-100",
  },
  {
    title: "Pergi Berobat",
    value: "324",
    desc: "Rawat jalan & umum",
    icon: Users,
    color: "text-indigo-600",
    bg: "bg-indigo-100",
  },
  {
    title: "Konsultasi Kesehatan",
    value: "89",
    desc: "Hanya konsultasi dokter",
    icon: Stethoscope,
    color: "text-purple-600",
    bg: "bg-purple-100",
  },
  {
    title: "Pasien BPJS",
    value: "415",
    desc: "Total terdaftar hari ini",
    icon: ShieldCheck,
    color: "text-teal-600",
    bg: "bg-teal-100",
  },
];

export default function DashboardPage() {
  return (
    <div className="p-8 max-w-7xl mx-auto w-full space-y-8">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Dashboard Admin</h1>
          <p className="text-slate-500 mt-1 text-sm">Ringkasan performa finansial dan metrik kunjungan rumah sakit.</p>
        </div>
        <div className="px-4 py-2 bg-white rounded-full border border-slate-200 shadow-sm text-sm font-medium text-slate-600 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          Live Update Terbaru
        </div>
      </motion.div>

      {/* Revenue Section */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="grid md:grid-cols-2 gap-4"
      >
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-slate-500 font-medium text-sm mb-1">{stat.title}</p>
                <h2 className="text-2xl font-bold text-slate-800 tracking-tight">{stat.value}</h2>
              </div>
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
            <div className="mt-6 flex items-center text-sm font-medium text-emerald-600 bg-emerald-50 w-max px-3 py-1 rounded-full">
              <ArrowUpRight className="w-4 h-4 mr-1" />
              {stat.increase} dari bulan lalu
            </div>
          </div>
        ))}
      </motion.div>

      {/* Patient Metrics */}
      <div className="space-y-4 pt-4">
        <h3 className="text-lg font-bold text-slate-800 px-1">Metrik Kunjungan Pasien</h3>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {patientStats.map((stat, i) => (
            <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
              <div className="flex items-center gap-3 mb-3">
                <div className={`p-2.5 rounded-xl ${stat.bg} ${stat.color} transition-transform group-hover:scale-105`}>
                  <stat.icon className="w-5 h-5" />
                </div>
                <h4 className="font-semibold text-slate-700 text-sm leading-tight">{stat.title}</h4>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-bold text-slate-900">{stat.value}</span>
                <span className="text-slate-500 text-xs font-medium">Orang</span>
              </div>
              <p className="text-slate-400 text-xs mt-1.5">{stat.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
