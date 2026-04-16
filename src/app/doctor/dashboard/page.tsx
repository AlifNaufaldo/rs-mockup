"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Clock, Calendar, UserRound, ActivitySquare, Search, MoreVertical
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

type PatientStatus = "Menunggu" | "Sedang Diperiksa" | "Selesai";

interface VitalSigns {
  bloodPressure: string;
  heartRate: string;
  temperature: string;
  weight: string;
  height: string;
}

interface Session {
  id: number;
  time: string;
  patient: string;
  age: number;
  gender: string;
  diagnosis: string;
  status: PatientStatus;
  statusColor: string;
  vitals: VitalSigns;
  notes: string;
}

const initialSchedule: Session[] = [
  { 
    id: 1, 
    time: "09:00 WIB", 
    patient: "Budi Santoso", 
    age: 45, 
    gender: "Laki-laki",
    diagnosis: "Hipertensi & Kolesterol", 
    status: "Selesai", 
    statusColor: "bg-emerald-100 text-emerald-700 hover:bg-emerald-200",
    vitals: { bloodPressure: "140/90", heartRate: "82 bpm", temperature: "36.5°C", weight: "78 kg", height: "170 cm" },
    notes: "Pasien mengeluh pusing sejak 2 hari lalu. Riwayat hipertensi tidak terkontrol."
  },
  { 
    id: 2, 
    time: "10:30 WIB", 
    patient: "Ani Setiawati", 
    age: 32, 
    gender: "Perempuan",
    diagnosis: "Demam Berdarah (Suspect)", 
    status: "Sedang Diperiksa", 
    statusColor: "bg-blue-100 text-blue-700 animate-pulse hover:bg-blue-200",
    vitals: { bloodPressure: "110/70", heartRate: "95 bpm", temperature: "39.2°C", weight: "55 kg", height: "162 cm" },
    notes: "Demam tinggi mendadak hari ke-3, nyeri sendi, ada bintik merah di lengan."
  },
  { 
    id: 3, 
    time: "13:00 WIB", 
    patient: "Rudi Heryanto", 
    age: 50, 
    gender: "Laki-laki",
    diagnosis: "Diabetes Melitus Tipe 2", 
    status: "Menunggu", 
    statusColor: "bg-amber-100 text-amber-700 hover:bg-amber-200",
    vitals: { bloodPressure: "130/80", heartRate: "76 bpm", temperature: "36.7°C", weight: "85 kg", height: "165 cm" },
    notes: "Kontrol rutin DM tipe 2. Gula darah puasa pagi ini 180 mg/dL."
  },
  { 
    id: 4, 
    time: "14:15 WIB", 
    patient: "Siti Aminah", 
    age: 28, 
    gender: "Perempuan",
    diagnosis: "Migrain Kronis", 
    status: "Menunggu", 
    statusColor: "bg-slate-100 text-slate-700 hover:bg-slate-200",
    vitals: { bloodPressure: "120/80", heartRate: "72 bpm", temperature: "36.5°C", weight: "60 kg", height: "158 cm" },
    notes: "Sakit kepala sebelah kanan berdenyut, kadang disertai mual."
  },
];

const getStatusColor = (status: PatientStatus) => {
  switch (status) {
    case "Selesai": return "bg-emerald-100 text-emerald-700 hover:bg-emerald-200";
    case "Sedang Diperiksa": return "bg-blue-100 text-blue-700 animate-pulse hover:bg-blue-200";
    case "Menunggu": return "bg-amber-100 text-amber-700 hover:bg-amber-200";
    default: return "bg-slate-100 text-slate-700 hover:bg-slate-200";
  }
}

export default function DoctorDashboard() {
  const [schedule, setSchedule] = useState<Session[]>(initialSchedule);
  const [selectedPatient, setSelectedPatient] = useState<Session | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const currentDate = new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  const handleOpenDetails = (patient: Session) => {
    setSelectedPatient(patient);
    setIsModalOpen(true);
  };

  const handleStatusChange = (newStatus: PatientStatus) => {
    if (!selectedPatient) return;

    setSchedule(schedule.map(session => 
      session.id === selectedPatient.id 
        ? { ...session, status: newStatus, statusColor: getStatusColor(newStatus) } 
        : session
    ));
    
    // Update selected patient too to reflect changes immediately in UI
    setSelectedPatient({
      ...selectedPatient,
      status: newStatus,
      statusColor: getStatusColor(newStatus)
    });
  };

  const filteredSchedule = schedule.filter(session => 
    session.patient.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const completedCount = schedule.filter(s => s.status === "Selesai").length;

  return (
    <div className="p-8 max-w-7xl mx-auto w-full space-y-8">
      {/* Header Info */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 bg-slate-900 p-8 rounded-3xl text-white shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500 rounded-full blur-3xl opacity-20 pointer-events-none" />
        
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-xs font-medium backdrop-blur-md mb-2 border border-white/10">
            <Calendar className="w-3 h-3" /> {currentDate}
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">Selamat Datang, Dr. Andi</h1>
          <p className="text-slate-400">Jadwal praktik Anda hari ini: Spesialis Penyakit Dalam</p>
        </div>

        <div className="relative z-10 flex gap-4 text-center">
          <div className="bg-white/10 backdrop-blur-md border border-white/10 p-4 rounded-2xl min-w-[120px]">
            <p className="text-slate-400 text-sm mb-1">Total</p>
            <p className="text-3xl font-bold">{schedule.length}</p>
          </div>
          <div className="bg-emerald-500/20 backdrop-blur-md border border-emerald-500/30 p-4 rounded-2xl min-w-[120px]">
            <p className="text-emerald-400 text-sm mb-1">Selesai</p>
            <p className="text-3xl font-bold text-emerald-400">{completedCount}</p>
          </div>
        </div>
      </motion.div>

      {/* Main Schedule Board */}
      <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="text-xl font-bold text-slate-800">Daftar Pasien Hari Ini</h3>
          
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Cari nama pasien..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white w-full sm:w-64 transition-all"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow>
                <TableHead className="w-[120px]">Waktu</TableHead>
                <TableHead>Pasien</TableHead>
                <TableHead className="w-[30%] hidden md:table-cell">Keluhan / Diagnosa</TableHead>
                <TableHead className="w-[150px]">Status</TableHead>
                <TableHead className="w-[50px] text-right"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <AnimatePresence>
                {filteredSchedule.map((session, i) => (
                  <motion.tr 
                    key={session.id}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: i * 0.05 }}
                    className="group hover:bg-slate-50 border-b border-slate-100 transition-colors"
                  >
                    <TableCell className="font-semibold text-slate-700 align-middle">
                       <span className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-slate-400" />
                          {session.time}
                       </span>
                    </TableCell>
                    
                    <TableCell className="align-middle">
                      <p className="font-bold text-slate-900">{session.patient}</p>
                      <p className="text-xs text-slate-500">{session.age} Tahun • {session.gender}</p>
                    </TableCell>

                    <TableCell className="hidden md:table-cell align-middle">
                      <p className="font-medium text-slate-800 line-clamp-1">{session.diagnosis}</p>
                    </TableCell>

                    <TableCell className="align-middle">
                      <Badge className={`${session.statusColor} border-none font-bold uppercase tracking-wider transition-colors`}>
                        {session.status}
                      </Badge>
                    </TableCell>
                    
                    <TableCell className="text-right align-middle">
                      <button 
                        onClick={() => handleOpenDetails(session)}
                        className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-lg transition-colors"
                      >
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </TableCell>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </TableBody>
          </Table>
          
          {filteredSchedule.length === 0 && (
            <div className="p-8 text-center text-slate-500 border-t border-slate-100">
              Tidak ada pasien yang sesuai dengan pencarian.
            </div>
          )}
        </div>
      </div>

      {/* Patient Detail Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[450px]">
          {selectedPatient && (
            <>
              <DialogTitle className="text-xl font-bold">
                Detail Pasien
              </DialogTitle>
              <DialogDescription className="text-slate-500">
                Informasi rekam medis dan tanda vital.
              </DialogDescription>

              <div className="py-2 space-y-4">
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div><span className="font-semibold">Nama:</span> {selectedPatient.patient}</div>
                  <div><span className="font-semibold">Umur:</span> {selectedPatient.age} Tahun</div>
                  <div><span className="font-semibold">Gender:</span> {selectedPatient.gender}</div>
                  <div><span className="font-semibold">Jadwal:</span> {selectedPatient.time}</div>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <h4 className="font-semibold mb-2">Tanda Vital</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm text-slate-700">
                     <div><span className="font-medium text-slate-500">Tekanan Darah:</span> {selectedPatient.vitals.bloodPressure}</div>
                     <div><span className="font-medium text-slate-500">Detak Jantung:</span> {selectedPatient.vitals.heartRate}</div>
                     <div><span className="font-medium text-slate-500">Suhu:</span> {selectedPatient.vitals.temperature}</div>
                     <div><span className="font-medium text-slate-500">BB/TB:</span> {selectedPatient.vitals.weight} / {selectedPatient.vitals.height}</div>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <h4 className="font-semibold mb-2">Diagnosa & Keluhan</h4>
                  <p className="text-sm font-medium">{selectedPatient.diagnosis}</p>
                  <p className="text-sm text-slate-600 mt-1">{selectedPatient.notes}</p>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <h4 className="font-semibold mb-2">Riwayat Kunjungan Sebelumnya</h4>
                  <div className="space-y-2">
                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-sm">
                      <div className="flex justify-between font-medium text-slate-800 mb-1">
                        <span>12 Jan 2026 - Dr. Andi</span>
                        <span className="text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider">Selesai</span>
                      </div>
                      <p className="text-slate-600">Konsultasi umum lanjutan, resep obat pereda nyeri dan istirahat.</p>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-sm">
                      <div className="flex justify-between font-medium text-slate-800 mb-1">
                        <span>05 Nov 2025 - Dr. Sarah</span>
                        <span className="text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider">Selesai</span>
                      </div>
                      <p className="text-slate-600">Check-up akibat tekanan darah tinggi ringan, penyesuaian dosis Amlodipine.</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-4 space-y-3">
                  <Label htmlFor="status" className="font-semibold">Update Status</Label>
                  <Select 
                    value={selectedPatient.status} 
                    onValueChange={(val) => handleStatusChange(val as PatientStatus)}
                  >
                    <SelectTrigger id="status" className="w-full">
                      <SelectValue placeholder="Pilih status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Status Kunjungan</SelectLabel>
                        <SelectItem value="Menunggu">Menunggu</SelectItem>
                        <SelectItem value="Sedang Diperiksa">Sedang Diperiksa</SelectItem>
                        <SelectItem value="Selesai">Selesai</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex justify-end gap-2 pt-4">
                   <Button variant="outline" onClick={() => setIsModalOpen(false)}>Tutup</Button>
                   <Button onClick={() => setIsModalOpen(false)} className="bg-emerald-600 hover:bg-emerald-700">Simpan</Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

