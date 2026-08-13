'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Terminal, AlertCircle } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import NetworkBackground from '@/components/NetworkBackground';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-transparent text-white flex flex-col justify-between selection:bg-cyan-500/30 relative">
      {/* Dynamic Digital Network & Grid Architecture Background */}
      <NetworkBackground />

      {/* Global Navbar */}
      <Navbar isAdminPage={true} />

      <main className="flex-grow flex items-center justify-center pt-24 pb-12 z-10">
        <div className="max-w-md w-full mx-auto px-6 text-center space-y-6">
          {/* Animated System Error Header */}
          <div className="flex justify-center">
            <div className="relative flex items-center justify-center w-16 h-16 rounded-xl bg-cyan-950/30 border border-cyan-500/20 text-cyan-400">
              <span className="absolute inset-0 rounded-xl bg-cyan-500/5 animate-ping" />
              <Terminal className="w-8 h-8" />
            </div>
          </div>

          <div className="space-y-2">
            <span className="font-mono text-xs text-cyan-400 tracking-widest uppercase">
              ERROR_CODE: 404_PAGE_NOT_FOUND
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight">
              System Route Offline
            </h1>
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm mx-auto">
              The requested address does not map to any active production modules or case study databases in this system.
            </p>
          </div>

          {/* Code/Systems console block */}
          <div className="p-4 rounded-xl bg-black/60 border border-white/5 font-mono text-left text-xs text-gray-500 space-y-1 select-none">
            <p className="text-gray-400">$ GET /requested-route HTTP/1.1</p>
            <p className="text-red-400">⚡ [ERR] ROUTE_RESOLVER_FAILED</p>
            <p className="text-cyan-500">⚡ [SYS] RESTORING_ROUTE_INDEX...</p>
          </div>

          <div className="pt-2">
            <Link
              href="/"
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-xs font-bold text-black tracking-wide transition-all shadow-[0_0_15px_rgba(34,211,238,0.2)] active:scale-95"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Core Interface</span>
            </Link>
          </div>
        </div>
      </main>

      {/* Global Footer */}
      <Footer isAdminPage={true} />
    </div>
  );
}
