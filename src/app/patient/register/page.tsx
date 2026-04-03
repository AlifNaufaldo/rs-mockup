"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BedDouble, Stethoscope, Calculator, CheckCircle2 } from "lucide-react";

const doctors = [
  { id: "dr-andi", name: "Dr. Andi", spec: "Dokter Umum", price: 150000 },
  { id: "dr-siti", name: "Dr. Siti", spec: "Spesialis Penyakit Dalam", price: 300000 },
  { id: "dr-budi", name: "Dr. Budi", spec: "Spesialis Jantung", price: 500000 },
];

const rooms = [
  { id: "rawat-jalan", name: "Rawat Jalan", desc: "Hanya kunjungan dokter, tidak menginap", price: 0 },
  { id: "kelas-3", name: "Kamar Kelas III", desc: "6 Bed per kamar, Kipas Angin", price: 150000 },
  { id: "kelas-1", name: "Kamar Kelas I", desc: "2 Bed per kamar, AC, TV", price: 500000 },
  { id: "vip", name: "Kamar VIP", desc: "1 Bed Private, AC, TV, Sofa, Kulkas", price: 1200000 },
];

export default function RegisterPage() {
  const [selectedDoctor, setSelectedDoctor] = useState(doctors[0]);
  const [selectedRoom, setSelectedRoom] = useState(rooms[0]);
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);

  const isMenginap = selectedRoom.price > 0;
  const totalEstimasi = selectedDoctor.price + selectedRoom.price;

  if (isFormSubmitted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center text-center h-full py-20 space-y-4"
      >
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h2 className="text-3xl font-bold text-slate-800">Pendaftaran Berhasil!</h2>
        <p className="text-slate-500 max-w-md">Nomor antrian Anda adalah <strong>A-012</strong>. Silakan menuju ruang tunggu dokter atau kamar inap yang dipilih.</p>
        <button 
          onClick={() => setIsFormSubmitted(false)}
          className="mt-8 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-full transition-colors"
        >
          Daftar Pasien Lain
        </button>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6 relative">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Registrasi & Booking</h2>
        <p className="text-slate-500 text-sm mt-1">Pilih dokter tujuan dan preferensi kamar Anda jika memerlukan rawat inap.</p>
      </div>

      <div className="grid lg:grid-cols-[1fr_360px] gap-8 items-start">
        {/* Left Col: Selections */}
        <div className="space-y-6">
          {/* Doctor Selection */}
          <section className="space-y-3">
            <h3 className="text-base font-semibold flex items-center gap-2 text-slate-700">
              <div className="p-1.5 bg-blue-50 text-blue-600 rounded-md"><Stethoscope className="w-4 h-4"/></div>
              Pilih Dokter Periksa
            </h3>
            <div className="grid gap-3">
              {doctors.map(doc => (
                <button
                  key={doc.id}
                  onClick={() => setSelectedDoctor(doc)}
                  className={`flex flex-col text-left p-3.5 rounded-xl border transition-all ${
                    selectedDoctor.id === doc.id 
                      ? "border-blue-500 bg-blue-50/30 ring-1 ring-blue-500" 
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <span className="font-semibold text-slate-800 text-base">{doc.name}</span>
                  <div className="flex justify-between items-center mt-0.5">
                    <span className="text-slate-500 text-sm">{doc.spec}</span>
                    <span className="font-semibold text-blue-600 text-sm">Rp {doc.price.toLocaleString("id-ID")}</span>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Room Selection */}
          <section className="space-y-3">
            <h3 className="text-base font-semibold flex items-center gap-2 text-slate-700">
              <div className="p-1.5 bg-indigo-50 text-indigo-600 rounded-md"><BedDouble className="w-4 h-4"/></div>
              Pilih Ruang Inap <span className="text-xs font-normal text-slate-400 ml-1">(Opsional)</span>
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {rooms.map(room => (
                <button
                  key={room.id}
                  onClick={() => setSelectedRoom(room)}
                  className={`flex flex-col text-left p-3.5 rounded-xl border transition-all ${
                    selectedRoom.id === room.id 
                      ? "border-indigo-500 bg-indigo-50/30 ring-1 ring-indigo-500" 
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <span className="font-semibold text-slate-800 text-sm">{room.name}</span>
                  <span className="text-slate-400 text-[11px] mt-0.5 mb-2 leading-snug">{room.desc}</span>
                  <span className="mt-auto font-medium text-indigo-600 text-sm">
                    {room.price === 0 ? "Gratis" : `Rp ${room.price.toLocaleString("id-ID")} /mlm`}
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* Right Col: Simulation Sticky Widget */}
        <div>
          <div className="sticky top-24 bg-slate-900 rounded-2xl p-6 text-white shadow-xl overflow-hidden border border-slate-800">
            {/* Background design */}
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-blue-500 rounded-full blur-3xl opacity-10 pointer-events-none" />
            
            <h3 className="text-base font-medium flex items-center gap-2 mb-6 text-slate-200">
              <Calculator className="w-4 h-4 text-blue-400" />
              Simulasi Total Biaya
            </h3>

            <div className="space-y-5">
              <div className="flex justify-between border-b border-slate-800 pb-3">
                <div className="space-y-0.5">
                  <p className="text-slate-400 text-xs">Biaya Konsultasi Dokter</p>
                  <p className="font-medium text-sm text-slate-200">{selectedDoctor.name}</p>
                </div>
                <p className="font-semibold text-sm">Rp {selectedDoctor.price.toLocaleString("id-ID")}</p>
              </div>

              <div className="flex justify-between border-b border-slate-800 pb-3">
                <div className="space-y-0.5">
                  <p className="text-slate-400 text-xs">Biaya Menginap per Malam</p>
                  <p className="font-medium text-sm text-slate-200">{selectedRoom.name}</p>
                </div>
                <p className="font-semibold text-sm">Rp {selectedRoom.price.toLocaleString("id-ID")}</p>
              </div>

              <AnimatePresence>
                {isMenginap && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }} 
                    animate={{ opacity: 1, height: "auto" }} 
                    exit={{ opacity: 0, height: 0 }}
                    className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg text-blue-300 text-xs"
                  >
                    💡 Simulasi harga ini adalah asumsi dasar (1 malam) di luar obat/tindakan medis tambahan.
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="pt-2 flex justify-between items-end">
                <p className="text-slate-400 text-sm">Estimasi Dasar</p>
                <motion.div 
                  key={totalEstimasi}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-2xl font-bold text-white tracking-tight"
                >
                  Rp {totalEstimasi.toLocaleString("id-ID")}
                </motion.div>
              </div>
            </div>

            <button 
              onClick={() => setIsFormSubmitted(true)}
              className="mt-6 w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-colors shadow-lg shadow-blue-900 active:scale-[0.98]"
            >
              Konfirmasi Pendaftaran
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
