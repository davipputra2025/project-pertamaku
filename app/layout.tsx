import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import Link from "next/link";
import { Home, User, Hexagon } from "lucide-react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Project Next.js Pertamaku",
  description: "Dibuat dengan penuh semangat",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${inter.className} bg-slate-50 text-slate-900`}>

        <nav className="w-full bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
          <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
            
            {/* Bagian Kiri: Logo */}
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="p-2 bg-blue-600 rounded-lg group-hover:bg-blue-700 transition-colors">
                <Hexagon className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-800">
                WebKeren
              </span>
            </Link>

            <div className="flex items-center space-x-6">
              <Link 
                href="/" 
                className="flex items-center space-x-1 text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors"
              >
                <Home className="w-4 h-4" />
                <span>Beranda</span>
              </Link>
              
              <Link 
                href="/about" 
                className="flex items-center space-x-1 text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors"
              >
                <User className="w-4 h-4" />
                <span>Tentang</span>
              </Link>
            </div>

          </div>
        </nav>
        <div className="pt-8">
          {children}
        </div>
        
      </body>
    </html>
  );
}