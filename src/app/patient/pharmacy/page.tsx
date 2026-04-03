"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UploadCloud, FileText, Pill, ShoppingCart, Plus, CheckCircle2, ChevronRight } from "lucide-react";

const medicines = [
  { id: 1, name: "Paracetamol 500mg", type: "Strip isi 10", price: 15000, color: "bg-blue-100 text-blue-600 border-blue-200" },
  { id: 2, name: "Amoxicillin Kapsul 250mg", type: "Strip isi 10", price: 35000, color: "bg-emerald-100 text-emerald-600 border-emerald-200" },
  { id: 3, name: "OBH Combi Sirup", type: "Botol 100ml", price: 25000, color: "bg-amber-100 text-amber-600 border-amber-200" },
  { id: 4, name: "Omeprazole 20mg", type: "Kapsul", price: 40000, color: "bg-purple-100 text-purple-600 border-purple-200" },
];

export default function PharmacyPage() {
  const [hasUploaded, setHasUploaded] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [cart, setCart] = useState<number[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setIsUploading(true);
      setTimeout(() => {
        setIsUploading(false);
        setHasUploaded(true);
      }, 1500); // simulate upload progress
    }
  };

  const toggleCart = (id: number) => {
    if (cart.includes(id)) {
      setCart(cart.filter(itemId => itemId !== id));
    } else {
      setCart([...cart, id]);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-extrabold text-slate-900">Apotek & Resep</h2>
        <p className="text-slate-500 mt-2">Upload resep dari dokter untuk menebus obat atau beli obat bebas.</p>
      </div>

      <AnimatePresence mode="wait">
        {!hasUploaded ? (
          <motion.div 
            key="upload"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="border-2 border-dashed border-slate-300 bg-slate-50 rounded-3xl p-12 text-center"
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              className="hidden" 
              accept="image/*,.pdf" 
            />
            
            <div className="mx-auto w-24 h-24 mb-6 relative">
              <div className="absolute inset-0 bg-blue-100 rounded-full animate-ping opacity-50"></div>
              <div className="relative bg-blue-100 text-blue-600 w-full h-full rounded-full flex items-center justify-center">
                <UploadCloud className="w-10 h-10" />
              </div>
            </div>
            
            <h3 className="text-2xl font-bold text-slate-800 mb-2">Upload Resep Dokter</h3>
            <p className="text-slate-500 mb-8 max-w-sm mx-auto">Sistem kami akan memverifikasi resep Anda sebelum memberikan akses pembelian obat resep.</p>
            
            <button 
              onClick={handleUploadClick}
              disabled={isUploading}
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold rounded-full shadow-lg shadow-blue-500/30 transition-all active:scale-95 flex items-center justify-center mx-auto"
            >
              {isUploading ? (
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Mengunggah Surat...
                </div>
              ) : (
                "Pilih File Surat Dokter"
              )}
            </button>
          </motion.div>
        ) : (
          <motion.div 
            key="shop"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center gap-4 text-emerald-800">
              <CheckCircle2 className="text-emerald-500 w-6 h-6 flex-shrink-0" />
              <div>
                <p className="font-semibold text-emerald-900">Resep berhasil diverifikasi!</p>
                <p className="text-sm">Anda sekarang bisa menebus obat sesuai anjuran dokter.</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {medicines.map((med) => {
                const inCart = cart.includes(med.id);
                return (
                  <div key={med.id} className={`p-4 rounded-2xl border-2 flex items-center justify-between transition-all ${inCart ? 'border-blue-500 bg-blue-50/50' : 'border-slate-100 hover:border-slate-200'}`}>
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${med.color}`}>
                        <Pill className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800">{med.name}</h4>
                        <div className="flex gap-3 text-sm mt-1">
                          <span className="text-slate-500">{med.type}</span>
                          <span className="font-semibold text-slate-700">Rp {med.price.toLocaleString('id-ID')}</span>
                        </div>
                      </div>
                    </div>
                    <button 
                      onClick={() => toggleCart(med.id)}
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${inCart ? 'bg-red-100 text-red-600 hover:bg-red-200' : 'bg-slate-100 text-slate-600 hover:bg-blue-600 hover:text-white'}`}
                    >
                      {inCart ? <span className="text-xl leading-none">&times;</span> : <Plus className="w-5 h-5" />}
                    </button>
                  </div>
                );
              })}
            </div>

            {cart.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="mt-8 flex items-center justify-between p-6 bg-slate-900 text-white rounded-3xl"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-500/20 rounded-xl"><ShoppingCart className="text-blue-400" /></div>
                  <div>
                    <p className="text-slate-400 text-sm">{cart.length} Obat di Keranjang</p>
                    <p className="font-bold text-xl">Lanjut ke Pembayaran</p>
                  </div>
                </div>
                <button className="px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-medium flex items-center gap-2 transition-colors">
                  Checkout
                  <ChevronRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
