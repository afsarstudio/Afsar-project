'use client';

import React from 'react';
import { ShieldAlert, Maximize, Cpu, Terminal, Sparkles, UserCheck } from 'lucide-react';

export default function WhyAfsarStudio() {
  const benefits = [
    {
      code: 'SYS_CST_MTH // 01',
      title: 'CUSTOM',
      description: 'Every system is built around the client\'s actual requirements.',
      icon: Terminal,
    },
    {
      code: 'SYS_RSP_LYT // 02',
      title: 'RESPONSIVE',
      description: 'Designed for desktop, tablet and mobile.',
      icon: Maximize,
    },
    {
      code: 'SYS_PRF_OPT // 03',
      title: 'PERFORMANCE',
      description: 'Fast loading and optimized experiences.',
      icon: Cpu,
    },
    {
      code: 'SYS_SCL_ENG // 04',
      title: 'SCALABLE',
      description: 'Built so the system can evolve with the business.',
      icon: Sparkles,
    },
    {
      code: 'SYS_BUS_FST // 05',
      title: 'BUSINESS-FIRST',
      description: 'Technology serves the business goal.',
      icon: ShieldAlert,
    },
    {
      code: 'SYS_DIR_COM // 06',
      title: 'DIRECT',
      description: 'Simple communication without unnecessary layers.',
      icon: UserCheck,
    },
  ];

  return (
    <section className="py-8 md:py-10 lg:py-12 bg-transparent relative overflow-hidden border-b border-white/5">
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-cyan-500/5 blur-[120px] pointer-events-none -z-10" />

      <div className="w-full max-w-7xl mx-auto px-6 space-y-6 md:space-y-8">
        {/* Section Header */}
        <div className="space-y-3 max-w-2xl text-left">
          <div className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
            04 / WHY AFSAR STUDIO
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-mono tracking-tight text-[#F5F7FA] leading-tight">
            Engineered With Purpose.
          </h2>
          <p className="text-sm sm:text-base text-[#7E8794]">
            Every line of code and structural layout is written with mathematical intentionality, built to serve clear operational and business objectives.
          </p>
        </div>

        {/* Technical Value Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {benefits.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <div
                key={idx}
                className="group relative p-5 sm:p-6 bg-[#0E1217] border border-white/5 hover:border-cyan-500/30 transition-all duration-300 rounded hover:shadow-[0_0_15px_rgba(6,182,212,0.1)] flex flex-col justify-between h-auto min-h-[160px]"
                id={`benefit-card-${idx}`}
              >
                <div className="space-y-3 text-left">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] font-mono text-cyan-400 font-bold tracking-wider">
                      {benefit.code}
                    </span>
                    <Icon className="w-4 h-4 text-[#7E8794]/40 group-hover:text-cyan-400 transition-colors" />
                  </div>
                  <h3 className="text-sm font-mono font-bold tracking-widest text-[#F5F7FA] group-hover:text-cyan-400 transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-xs text-[#7E8794] leading-relaxed font-sans group-hover:text-gray-300 transition-colors">
                    {benefit.description}
                  </p>
                </div>

                {/* Status signal dot */}
                <div className="flex items-center space-x-1.5 pt-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/60 inline-block animate-pulse" />
                  <span className="text-[8px] font-mono text-[#7E8794]/40 uppercase tracking-widest">PROP_MODULE: VERIFIED</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
