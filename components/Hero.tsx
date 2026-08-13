'use client';

import React from 'react';
import { ArrowDown, ArrowUpRight, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import { STUDIO_CONFIG } from '@/lib/config';

interface HeroProps {
  onViewProjects: () => void;
  onStartProject: () => void;
}

export default function Hero({ onViewProjects, onStartProject }: HeroProps) {
  const whatsappUrl = `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(STUDIO_CONFIG.defaultWhatsappMessage)}`;

  return (
    <section id="home" className="relative pt-24 pb-10 md:pt-28 md:pb-12 lg:pt-30 lg:pb-14 flex items-center overflow-hidden bg-transparent">
      {/* Background radial glows and cyber scanline grids */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[500px] h-[500px] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />
      
      {/* Cyber Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none -z-10" />
      
      <div className="w-full max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Side Content */}
        <div className="lg:col-span-7 space-y-6 lg:space-y-8 text-left">
          {/* Badge Label */}
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-[#0E1217] border border-white/5 rounded">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-[10px] font-mono tracking-widest text-[#7E8794] uppercase">
              DIGITAL ENGINEERING STUDIO // 01
            </span>
          </div>

          {/* Core Sophisticated Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.1] text-[#F5F7FA]">
            We Build Digital Systems <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-300">
              That Move Businesses Forward.
            </span>
          </h1>

          {/* Premium Alternative Subheading */}
          <p className="text-base sm:text-lg text-[#7E8794] leading-relaxed max-w-2xl font-sans">
            High-performance websites, custom business software and digital experiences engineered around the way your business actually works.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <button
              onClick={onViewProjects}
              className="group inline-flex items-center justify-center text-xs font-mono tracking-widest uppercase text-[#050608] bg-cyan-400 hover:bg-cyan-300 px-6 py-4 rounded transition-all cursor-pointer font-bold active:scale-98 shadow-[0_0_20px_rgba(34,211,238,0.15)]"
            >
              EXPLORE OUR WORK →
            </button>
            <button
              onClick={onStartProject}
              className="group inline-flex items-center justify-center text-xs font-mono tracking-widest uppercase text-[#F5F7FA] bg-[#0E1217] border border-white/8 px-6 py-4 rounded hover:border-cyan-500/40 hover:bg-[#050608] transition-all cursor-pointer active:scale-98"
            >
              START A PROJECT
            </button>
          </div>

          {/* Custom Engineering Highlights */}
          <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-5 max-w-lg">
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
              <span className="text-xs font-mono text-[#7E8794] tracking-wider uppercase">100% CUSTOM WORK</span>
            </div>
            <div className="flex items-center space-x-2">
              <Zap className="w-4 h-4 text-cyan-400 flex-shrink-0" />
              <span className="text-xs font-mono text-[#7E8794] tracking-wider uppercase">ULTRA-FAST PERF</span>
            </div>
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400 flex-shrink-0" />
              <span className="text-xs font-mono text-[#7E8794] tracking-wider uppercase">BUSINESS-FIRST UX</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-xs flex-shrink-0">⚙️</span>
              <span className="text-xs font-mono text-[#7E8794] tracking-wider uppercase">CLEAN CODEBLUEPRINT</span>
            </div>
          </div>
        </div>

        {/* Right Side Futuristic Dashboard and Console Panel */}
        <div className="lg:col-span-5 flex flex-col space-y-4">
          {/* Main Dashboard Panel */}
          <div className="bg-[#0E1217] border border-white/8 rounded p-5 shadow-2xl relative overflow-hidden group">
            {/* Glossy scanline */}
            <div className="absolute inset-x-0 h-[1px] bg-cyan-500/10 top-0 animate-[scan_6s_linear_infinite]" />
            
            {/* Header Area */}
            <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/40 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/40 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 inline-block" />
                <span className="text-[10px] font-mono text-[#7E8794] tracking-wider uppercase pl-2">SYSTEM STATUS</span>
              </div>
              <div className="text-[9px] font-mono text-cyan-400 bg-cyan-950/40 px-2 py-0.5 border border-cyan-800/30 rounded uppercase tracking-wider animate-pulse">
                SYS_ONLINE_V2
              </div>
            </div>

            {/* Simulated Live System Stats */}
            <div className="space-y-3 font-mono text-xs text-[#F5F7FA]">
              <div className="flex justify-between items-center py-1 border-b border-white/[0.02]">
                <span className="text-[#7E8794]">WEB SYSTEM</span>
                <span className="text-[#7E8794] tracking-widest">................</span>
                <span className="text-emerald-400 font-bold inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  ONLINE
                </span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-white/[0.02]">
                <span className="text-[#7E8794]">BUSINESS SOFTWARE</span>
                <span className="text-[#7E8794] tracking-widest">........</span>
                <span className="text-emerald-400 font-bold inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  ONLINE
                </span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-white/[0.02]">
                <span className="text-[#7E8794]">AUTOMATION</span>
                <span className="text-[#7E8794] tracking-widest">................</span>
                <span className="text-cyan-400 font-bold">READY</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-white/[0.02]">
                <span className="text-[#7E8794]">UI ENGINE</span>
                <span className="text-[#7E8794] tracking-widest">.................</span>
                <span className="text-emerald-400 font-bold inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  ONLINE
                </span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-[#7E8794]">DEPLOYMENT</span>
                <span className="text-[#7E8794] tracking-widest">................</span>
                <span className="text-cyan-400 font-bold">READY</span>
              </div>
            </div>

            {/* Technical grid chart */}
            <div className="mt-4 pt-3 border-t border-white/5 flex justify-between items-center">
              <span className="text-[9px] font-mono text-[#7E8794]">CPU LOAD: 2.14%</span>
              <span className="text-[9px] font-mono text-[#7E8794]">RAM: 4.8 GB // 16 GB</span>
              <span className="text-[9px] font-mono text-cyan-400 font-bold">STABLE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
