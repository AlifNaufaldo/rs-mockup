"use client";

import { motion } from "framer-motion";
import { Clock, Calendar, FileText, Pill, Stethoscope, ChevronRight, Activity } from "lucide-react";

const visitHistory = [
  {
    id: "VR-2026-04-10",
    date: "10 April 2026",
    time: "14:30 WIB",
    doctor: "Dr. Andi",
    specialty: "Spesialis Penyakit Dalam",
    diagnosis: "Hipertensi & Kolesterol",
    symptoms: "Pusing sebelah kepala selama 2 hari, tengkuk terasa berat.",
    medicines: ["Amlodipine 5mg", "Simvastatin 10mg"],
    status: "Selesai",
    location: "Klinik Rawat Jalan Lt. 2",
  },
  {
    id: "VR-2025-11-05",
    date: "05 November 2025",
    time: "09:15 WIB",
    doctor: "Dr. Sarah",
    specialty: "Dokter Umum",
    diagnosis: "ISPA (Infeksi Saluran Pernapasan Akut)",
    symptoms: "Batuk pilek disertai demam ringan, radang tenggorokan.",
    medicines: ["Paracetamol 500mg", "OBH Combi", "Sanmol"],
    status: "Selesai",
    location: "Klinik Umum Lt. 1",
  },
  {
    id: "VR-2024-05-20",
    date: "20 Mei 2024",
    time: "10:00 WIB",
    doctor: "Dr. Budi",
    specialty: "Spesialis Bedah Umum",
    diagnosis: "Apendisitis Ringan",
    symptoms: "Nyeri perut kanan bawah kronis.",
    medicines: ["Cefadroxil 500mg", "Asam Mefenamat 500mg"],
    status: "Rujukan & Selesai",
    location: "Klinik Bedah Lt. 3",
  }
];

export default function PatientHistoryPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-extrabold text-slate-900">Riwayat Medis & Kunjungan</h2>
        <p className="text-slate-500 mt-2">Daftar rekam jejak konsultasi dan pengobatan Anda sebelumnya.</p>
      </div>

      <div className="space-y-6">
        {visitHistory.map((visit, idx) => (
          <motion.div 
            key={visit.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white border text-left border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
            
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl shrink-0">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-800">{visit.date}</h3>
                  <div className="flex items-center gap-2 mt-1 text-sm text-slate-500 font-medium">
                    <Clock className="w-4 h-4" /> {visit.time}
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300 mx-1"></span>
                    <Stethoscope className="w-4 h-4" /> {visit.doctor} ({visit.specialty})
                  </div>
                </div>
              </div>
              
              <div className="px-3 py-1 bg-emerald-50 text-emerald-700 font-bold text-xs rounded-full border border-emerald-100 self-start md:self-auto">
                {visit.status}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 bg-slate-50/50 p-5 rounded-2xl border border-slate-100">
              <div className="space-y-3">
                <div>
                  <div className="flex items-center gap-1.5 text-sm font-bold text-slate-700 mb-1">
                    <Activity className="w-4 h-4 text-blue-500" /> Diagnosa
                  </div>
                  <p className="text-slate-900 font-medium">{visit.diagnosis}</p>
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">Keluhan:</div>
                  <p className="text-sm text-slate-600 leading-relaxed">{visit.symptoms}</p>
                </div>
              </div>

              <div className="space-y-3">
                 <div>
                  <div className="flex items-center gap-1.5 text-sm font-bold text-slate-700 mb-2">
                    <Pill className="w-4 h-4 text-rose-500" /> Resep Obat
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {visit.medicines.map((med, i) => (
                      <span key={i} className="px-3 py-1 bg-white border border-slate-200 text-slate-600 text-xs font-semibold rounded-lg shadow-sm">
                        {med}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="pt-2">
                  <div className="text-xs font-bold text-slate-400 tracking-wide mb-1">Lokasi Periksa:</div>
                  <p className="text-sm font-medium text-slate-700">{visit.location}</p>
                </div>
              </div>
            </div>


          </motion.div>
        ))}
      </div>
    </div>
  );
}
