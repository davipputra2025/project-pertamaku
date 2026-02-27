import {Rocket, Binoculars, Map, Compass, Truck} from 'lucide-react';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 space-y-6 p-4">
      
      <div className="flex space-x-6 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
        <Binoculars className="w-12 h-12 text-yellow-500 animate-pulse" />
        <Rocket className="w-12 h-12 text-blue-600" />
        <Map className="w-12 h-12 text-emerald-500 animate-bounce" />
        <Compass className="w-12 h-12 text-rose-500" />
        <Truck className="w-12 h-12 text-violet-500" />
      </div>

      <div className="text-center space-y-2">
        <h1 className="text-4xl font-extrabold text-slate-800">
          Halo Dunia! 
        </h1>
        <p className="text-xl font-medium text-slate-600">
          Ini adalah cobaan untuk menggunakan ikon dari Tailwind CSS di dalam proyek Next.js.
        </p>
        <p className="text-sm text-slate-400 mt-4">
          Sekarang sudah dilengkapi ikon dan animasi dari Tailwind CSS ✨
        </p>
      </div>

    </main>
  );
}