import Link from 'next/link'
import {User, ArrowLeft} from 'lucide-react';

export default function AboutPage() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 p-4 space-y-6">
      
      {/* Ikon Profil */}
      <div className="p-6 bg-blue-100 rounded-full text-blue-600 shadow-sm border border-blue-200">
        <User className="w-16 h-16" />
      </div>

      {/* Teks Deskripsi */}
      <div className="text-center space-y-3">
        <h1 className="text-4xl font-bold text-slate-800">Tentang Saya</h1>
        <p className="text-lg text-slate-600 max-w-md mx-auto">
          Ini adalah halaman profil pertamaku! Aku sedang belajar routing di Next.js dan ternyata sangat menyenangkan. 🎉
        </p>
      </div>

      {/* Tombol Kembali (Menggunakan Link bawaan Next.js) */}
      <Link 
        href="/" 
        className="flex items-center space-x-2 text-slate-500 hover:text-blue-600 hover:underline mt-8 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Kembali ke Beranda</span>
      </Link>

    </main>
  );
}