"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DollarSign,
  Users,
  Activity,
  Stethoscope,
  ShieldCheck,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  Wallet,
  ActivitySquare,
  Search,
  Filter,
  MoreVertical,
  ActivityIcon
} from "lucide-react";

const financialStats = [
  {
    title: "Total Pendapatan (Bulan Ini)",
    value: "Rp 1.450.000.000",
    increase: "+12.5%",
    trendText: "dari bulan lalu",
    icon: TrendingUp,
    color: "text-emerald-600",
    bg: "bg-emerald-100",
    trendColor: "text-emerald-600 bg-emerald-50",
    isPositive: true,
    breakdown: [
      { name: "Rawat Jalan & Konsultasi", amount: "Rp 450M", percent: 31 },
      { name: "Farmasi & Apotek", amount: "Rp 400M", percent: 28 },
      { name: "Rawat Inap & Tindakan", amount: "Rp 600M", percent: 41 },
    ]
  },
  {
    title: "Total Pengeluaran (Bulan Ini)",
    value: "Rp 850.500.000",
    increase: "+4.2%",
    trendText: "dari bulan lalu",
    icon: TrendingDown,
    color: "text-rose-600",
    bg: "bg-rose-100",
    trendColor: "text-rose-600 bg-rose-50",
    isPositive: false,
    breakdown: [
      { name: "Gaji & Insentif Nakes", amount: "Rp 450M", percent: 53 },
      { name: "Belanja Obat & Alkes", amount: "Rp 250M", percent: 29 },
      { name: "Operasional & Fasilitas", amount: "Rp 150.5M", percent: 18 },
    ]
  },
];

const patientStats = [
  { title: "Masuk IGD", value: "142", desc: "Darurat", icon: Activity, color: "text-red-600", bg: "bg-red-100" },
  { title: "Rawat Jalan", value: "324", desc: "Berobat", icon: Users, color: "text-indigo-600", bg: "bg-indigo-100" },
  { title: "Konsultasi", value: "89", desc: "Dokter", icon: Stethoscope, color: "text-purple-600", bg: "bg-purple-100" },
  { title: "Pasien BPJS", value: "415", desc: "Terdaftar", icon: ShieldCheck, color: "text-teal-600", bg: "bg-teal-100" },
];

const globalPatientHistory = [
  { id: "RM-10291", date: "Hari ini, 09:15", patient: "Budi Santoso", doctor: "Dr. Andi (Penyakit Dalam)", diagnosis: "Hipertensi", status: "Rawat Jalan" },
  { id: "RM-10292", date: "Hari ini, 10:45", patient: "Siti Aminah", doctor: "Dr. Sarah (Kandungan)", diagnosis: "Kehamilan Trimester 1", status: "Konsultasi" },
  { id: "RM-10293", date: "Kemarin, 14:20", patient: "Rudi Heryanto", doctor: "Dr. Budi (Bedah)", diagnosis: "Apendisitis Akut", status: "Rawat Inap (IGD)" },
  { id: "RM-10294", date: "Kemarin, 08:30", patient: "Ani Setiawati", doctor: "Dr. Clara (Anak)", diagnosis: "Demam Berdarah", status: "Rawat Inap" },
  { id: "RM-10295", date: "14 Apr 2026", patient: "Joko Widodo", doctor: "Dr. Tono (Gigi)", diagnosis: "Karies Gigi", status: "Rawat Jalan" },
];

export default function DashboardPage() {
  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto w-full space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Dashboard Manajemen</h1>
          <p className="text-slate-500 mt-1 text-sm">Ringkasan operasional dan laporan keuangan rumah sakit.</p>
        </div>
        <div className="px-4 py-2 bg-white rounded-full border border-slate-200 shadow-sm text-sm font-medium text-slate-600 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          Data Live: {new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WIB
        </div>
      </motion.div>

      {/* Financial Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}
        className="grid lg:grid-cols-2 gap-6"
      >
        {financialStats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col h-full">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-slate-500 font-semibold text-sm mb-1">{stat.title}</p>
                <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">{stat.value}</h2>
              </div>
              <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color}`}>
                <stat.icon className="w-7 h-7" />
              </div>
            </div>

            <div className={`flex items-center text-sm font-semibold w-max px-3 py-1.5 rounded-full mb-6 ${stat.trendColor}`}>
              <ArrowUpRight className={`w-4 h-4 mr-1 ${!stat.isPositive && "rotate-180"}`} />
              {stat.increase} {stat.trendText}
            </div>

            <div className="mt-auto space-y-4 pt-4 border-t border-slate-100">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Rincian</h4>
              {stat.breakdown.map((item, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-slate-600">{item.name}</span>
                    <span className="font-bold text-slate-800">{item.amount}</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${stat.isPositive ? 'bg-emerald-500' : 'bg-rose-500'}`}
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </motion.div>

      {/* Patient Metrics Section */}
      <div>
        <h3 className="text-lg font-bold text-slate-800 mb-4 px-1">Kunjungan Hari Ini</h3>
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {patientStats.map((stat, i) => (
            <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-3">
                <div className={`p-2.5 rounded-xl w-max ${stat.bg} ${stat.color} transition-transform group-hover:scale-110`}>
                  <stat.icon className="w-5 h-5" />
                </div>
                <h4 className="font-semibold text-slate-600 text-sm leading-tight">{stat.title}</h4>
              </div>
              <div className="flex items-baseline gap-1.5 mt-2">
                <span className="text-2xl font-bold text-slate-900">{stat.value}</span>
                <span className="text-slate-400 text-xs font-medium">Pasien</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Global Patient History Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden"
      >
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <ActivitySquare className="w-5 h-5 text-blue-600" />
              Riwayat Pasien Rumah Sakit
            </h3>
            <p className="text-sm text-slate-500 mt-1">Daftar sentralisasi rekam medis dan histori kunjungan.</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type="text" placeholder="Cari nama / RM..." className="pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-48 transition-all" />
            </div>
            <button className="p-2 border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-colors">
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
              <tr>
                <th className="px-6 py-4">No. RM & Waktu</th>
                <th className="px-6 py-4">Nama Pasien</th>
                <th className="px-6 py-4">Dokter & Poli</th>
                <th className="px-6 py-4">Diagnosa / Keluhan</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {globalPatientHistory.map((item, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 align-top">
                    <p className="font-bold text-slate-800">{item.id}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{item.date}</p>
                  </td>
                  <td className="px-6 py-4 align-top font-semibold text-slate-700">
                    {item.patient}
                  </td>
                  <td className="px-6 py-4 align-top">
                    <p className="text-slate-700 font-medium">{item.doctor}</p>
                  </td>
                  <td className="px-6 py-4 align-top text-slate-600">
                    {item.diagnosis}
                  </td>
                  <td className="px-6 py-4 align-top">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold \${item.status.includes('Inap') ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
