'use client';

import React from 'react';
import { Search, Compass, Terminal, Cpu, CheckSquare, ShieldCheck } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      num: '01',
      title: 'DISCOVER',
      description: 'Understand the business and requirements.',
      icon: Search,
    },
    {
      num: '02',
      title: 'ARCHITECT',
      description: 'Plan the structure, features and user experience.',
      icon: Compass,
    },
    {
      num: '03',
      title: 'BUILD',
      description: 'Develop the website or software.',
      icon: Terminal,
    },
    {
      num: '04',
      title: 'TEST',
      description: 'Check responsiveness, functionality and performance.',
      icon: CheckSquare,
    },
    {
      num: '05',
      title: 'DEPLOY',
      description: 'Launch the finished system.',
      icon: Cpu,
    },
    {
      num: '06',
      title: 'SUPPORT',
      description: 'Provide post-launch improvements and assistance.',
      icon: ShieldCheck,
    },
  ];

  return (
    <section id="process" className="py-8 md:py-10 lg:py-12 bg-transparent relative overflow-hidden border-b border-white/5">
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-cyan-500/5 blur-[120px] pointer-events-none -z-10" />

      <div className="w-full max-w-7xl mx-auto px-6 space-y-6 md:space-y-8">
        {/* Section Header */}
        <div className="space-y-3 max-w-2xl text-left">
          <div className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
            05 / DEPLOYMENT PROCESS
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-mono tracking-tight text-[#F5F7FA] leading-tight">
            From Idea To Deployment.
          </h2>
          <p className="text-sm sm:text-base text-[#7E8794]">
            A reliable, highly structured engineering lifecycle designed to eliminate guesswork and launch optimized digital systems.
          </p>
        </div>

        {/* Timeline Layout */}
        {/* Desktop: Horizontal Grid with Connection Lines */}
        <div className="hidden lg:grid lg:grid-cols-6 gap-6 relative">
          {/* Connector horizontal pipe */}
          <div className="absolute top-7 left-[8%] right-[8%] h-[1px] bg-white/10 pointer-events-none -z-10" />

          {steps.map((step, idx) => {
            const IconComponent = step.icon;
            return (
              <div key={idx} className="group relative space-y-3 text-left" id={`desktop-process-${idx}`}>
                {/* Node Dot / Icon */}
                <div className="flex items-center space-x-2">
                  <div className="w-14 h-14 rounded bg-[#0E1217] border border-white/10 group-hover:border-cyan-400 group-hover:shadow-[0_0_12px_rgba(6,182,212,0.15)] flex items-center justify-center text-cyan-400 transition-all duration-300">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-mono font-bold text-[#7E8794]/40">
                    {step.num}
                  </span>
                </div>

                <div className="space-y-1.5 pt-2">
                  <h3 className="text-xs font-mono font-bold tracking-widest text-[#F5F7FA] group-hover:text-cyan-400 transition-colors uppercase">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#7E8794] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile / Tablet: Vertical List */}
        <div className="lg:hidden space-y-8 relative pl-6 border-l border-white/10">
          {steps.map((step, idx) => {
            const IconComponent = step.icon;
            return (
              <div key={idx} className="relative space-y-2 text-left" id={`mobile-process-${idx}`}>
                {/* Node Indicator Absolute to parent border-l */}
                <div className="absolute -left-[39px] top-1 w-6 h-6 rounded-full bg-[#0E1217] border-2 border-cyan-400 flex items-center justify-center text-[9px] font-mono font-bold text-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.3)]">
                  {idx + 1}
                </div>

                <div className="flex items-center space-x-3 pt-0.5">
                  <div className="w-8 h-8 rounded bg-[#0E1217] border border-white/10 flex items-center justify-center text-cyan-400">
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-mono font-bold tracking-widest text-[#F5F7FA] uppercase">
                    {step.title}
                  </h3>
                </div>
                <p className="text-xs text-[#7E8794] pl-11">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
