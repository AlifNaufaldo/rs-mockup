"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  CreditCard, 
  Wallet, 
  Banknote, 
  ShieldCheck, 
  FileText, 
  CheckCircle2,
  AlertCircle
} from "lucide-react";

export default function CheckoutPage() {
  const [paymentMethod, setPaymentMethod] = useState<"umum" | "bpjs">("umum");
  const [bpjsNumber, setBpjsNumber] = useState("");
  const [isPaid, setIsPaid] = useState(false);

  // Mocked prices
  const bills = [
    { name: "Konsultasi Dr. Andi (Umum)", price: 150000 },
    { name: "Kamar Rawat Inap Kelas III (1 Malam)", price: 150000 },
    { name: "Resep Obat (Amoxicillin, Paracetamol)", price: 50000 },
    { name: "Biaya Administrasi Rumah Sakit", price: 25000 },
  ];
  const subtotal = bills.reduce((acc, b) => acc + b.price, 0);

  const isBpjsValid = bpjsNumber.length >= 6;
  const isBPJSCovered = paymentMethod === "bpjs" && isBpjsValid;
  const finalTotal = isBPJSCovered ? 0 : subtotal;

  if (isPaid) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center text-center h-full py-20 space-y-4"
      >
        <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6 ring-8 ring-emerald-50">
          <CheckCircle2 className="w-12 h-12" />
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900">Pembayaran Selesai!</h2>
        <p className="text-slate-500 max-w-sm">
          {paymentMethod === "bpjs" 
            ? "Biaya Anda telah dicover seluruhnya oleh BPJS Kesehatan. Semoga lekas sembuh." 
            : "Terima kasih, tagihan Anda telah dilunasi di kasir. Bon digital telah dikirim ke nomor Anda."}
        </p>
        <button 
          onClick={() => setIsPaid(false)}
          className="mt-8 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-full transition-colors"
        >
          Lihat Riwayat Tagihan Lain
        </button>
      </motion.div>
    );
  }

  return (
    <div className="grid lg:grid-cols-5 gap-12">
      {/* Left: Invoice Detail */}
      <div className="lg:col-span-3 space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Checkout & Tagihan</h2>
          <p className="text-slate-500 text-sm mt-1">Detail rincian biaya pengobatan Anda hari ini.</p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 md:p-6 space-y-5 shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
            <div className="w-10 h-10 bg-slate-200 rounded-xl flex items-center justify-center">
              <FileText className="w-5 h-5 text-slate-600" />
            </div>
            <div>
              <p className="font-bold text-slate-800">Invoice #INV-20260403-1</p>
              <p className="text-slate-500 text-sm">3 Apr 2026, 14:30 WIB</p>
            </div>
          </div>

          <div className="space-y-4">
            {bills.map((b, i) => (
              <div key={i} className="flex justify-between items-start text-slate-700">
                <span className="flex-1 pr-4">{b.name}</span>
                <span className="font-medium whitespace-nowrap">Rp {b.price.toLocaleString("id-ID")}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-dashed border-slate-300 pt-4 flex justify-between items-end">
            <span className="text-slate-500 font-medium tracking-wide text-sm uppercase">Subtotal Tagihan</span>
            <span className="text-xl font-bold text-slate-800">Rp {subtotal.toLocaleString("id-ID")}</span>
          </div>
        </div>
      </div>

      {/* Right: Payment Method & Action */}
      <div className="lg:col-span-2 space-y-5 lg:mt-14">
        <div className="bg-slate-900 p-6 rounded-2xl text-white shadow-xl border border-slate-800 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-emerald-500" />
          
          <h3 className="text-base font-medium text-slate-200 mb-5">Metode Pembayaran</h3>
          
          <div className="grid grid-cols-2 gap-3 mb-8">
            <button 
              onClick={() => setPaymentMethod("umum")}
              className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all ${
                paymentMethod === "umum" ? "bg-white/10 border-blue-400 text-blue-400" : "border-slate-700 text-slate-500 hover:bg-white/5"
              }`}
            >
              <CreditCard className="w-6 h-6" />
              <span className="text-sm font-medium text-center">Transfer / Tunai</span>
            </button>
            <button 
              onClick={() => setPaymentMethod("bpjs")}
              className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all ${
                paymentMethod === "bpjs" ? "bg-teal-500/10 border-teal-400 text-teal-400" : "border-slate-700 text-slate-500 hover:bg-white/5"
              }`}
            >
              <ShieldCheck className="w-6 h-6" />
              <span className="text-sm font-medium text-center">BPJS Kesehatan</span>
            </button>
          </div>

          <AnimatePresence mode="popLayout">
            {paymentMethod === "bpjs" && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                className="mb-8 space-y-3"
              >
                <label className="text-sm text-slate-400">Nomor Kartu BPJS</label>
                <input 
                  type="text" 
                  value={bpjsNumber}
                  onChange={(e) => setBpjsNumber(e.target.value)}
                  placeholder="Masukkan 13 digit nomor BPJS..."
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal-500 transition-colors placeholder:text-slate-600"
                />
                {!isBpjsValid && bpjsNumber.length > 0 && (
                  <p className="text-xs text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> Nomor BPJS tidak valid
                  </p>
                )}
                {isBpjsValid && (
                  <p className="text-xs text-teal-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> BPJS Ditemukan, Biaya Dicover 100%
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="pt-5 border-t border-slate-800 flex justify-between items-center mb-6">
            <span className="text-slate-400 text-sm">Total Dibayar</span>
            <span className={`text-3xl font-bold tracking-tight ${isBPJSCovered ? "text-teal-400" : "text-white"}`}>
              Rp {finalTotal.toLocaleString("id-ID")}
            </span>
          </div>

          <button 
            onClick={() => setIsPaid(true)}
            className={`w-full py-3.5 rounded-lg font-medium text-sm transition-transform active:scale-[0.98] ${
              isBPJSCovered 
                ? "bg-teal-500 hover:bg-teal-400 text-white shadow-lg shadow-teal-500/20" 
                : "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900"
            }`}
          >
            {isBPJSCovered ? "Klaim BPJS & Selesai" : "Bayar Sekarang"}
          </button>
        </div>
      </div>
    </div>
  );
}
