"use client";

// 1. Tambahkan import Link dari 'next/link'
import Link from 'next/link'; 
// 2. Tambahkan ikon ArrowRight
import { Binoculars, Rocket, Map, Compass, Truck, Send, ArrowRight } from 'lucide-react';

export default function Home() {
  
  const handleClick = () => {
    alert("Yay! Tombolnya berhasil diklik! 🚀");
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 space-y-8 p-4">
      
      {/* Kotak Ikon */}
      <div className="flex space-x-6 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
        <Binoculars className="w-10 h-10 text-yellow-500" />
        <Rocket className="w-10 h-10 text-blue-600 animate-bounce" />
        <Map className="w-10 h-10 text-emerald-500" />
        <Compass className="w-10 h-10 text-rose-500" />
        <Truck className="w-10 h-10 text-indigo-500" />
      </div>

      {/* Teks utama */}
      <div className="text-center space-y-4 max-w-lg">
        <h1 className="text-4xl font-extrabold text-slate-800">
          Halo Dunia!
        </h1>
        <p className="text-lg font-medium text-slate-600">
          Ini adalah cobaan untuk menggunakan ikon dari Tailwind CSS di dalam proyek Next.js.
        </p>
        <p className="text-sm text-slate-400">
          Sekarang sudah dilengkapi ikon dan navigasi halaman ✨
        </p>
      </div>

      {/* Kumpulan Tombol */}
      <div className="flex flex-col sm:flex-row gap-4">
        
        {/* Tombol Alert (Yang lama) */}
        <button 
          onClick={handleClick}
          className="flex items-center justify-center space-x-2 bg-blue-600 text-white px-8 py-3 rounded-full font-semibold shadow-md hover:bg-blue-700 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
        >
          <span>Klik Aku!</span>
          <Send className="w-5 h-5" />
        </button>

        {/* 3. TOMBOL LINK KE HALAMAN ABOUT SAYA (BARU) */}
        <Link 
          href="/about"
          className="flex items-center justify-center space-x-2 bg-slate-800 text-white px-8 py-3 rounded-full font-semibold shadow-md hover:bg-slate-900 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
        >
          <span>Tentang Saya</span>
          <ArrowRight className="w-5 h-5" />
        </Link>

      </div>

    </main>
  );
}