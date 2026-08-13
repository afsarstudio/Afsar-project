'use client';

import React from 'react';
import { STUDIO_CONFIG } from '@/lib/config';

export default function TechStack() {
  const technologies = [
    { name: 'React', category: 'FRAMEWORK' },
    { name: 'JavaScript', category: 'LANGUAGE' },
    { name: 'HTML', category: 'STRUCTURE' },
    { name: 'CSS', category: 'STYLING' },
    { name: 'Tailwind', category: 'UTILITY' },
    { name: 'Firebase', category: 'BACKEND' },
    { name: 'Google AI Studio', category: 'INTELLIGENCE' },
    { name: 'Gemini', category: 'LLM' },
    { name: 'GitHub', category: 'VERSION_CONTROL' },
    { name: 'Vercel', category: 'HOSTING' },
    { name: 'Canva', category: 'CREATIVE' },
    { name: 'Adobe', category: 'DESIGN' },
    { name: 'Google Business', category: 'OPTIMIZATION' },
    { name: 'WhatsApp', category: 'COMMUNICATION' },
  ];

  return (
    <section className="py-6 md:py-8 lg:py-10 bg-transparent relative overflow-hidden border-b border-white/5">
      <div className="w-full max-w-7xl mx-auto px-6">
        <div className="space-y-5 md:space-y-6 text-center max-w-3xl mx-auto">
          <div className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase">
            CONNECTIVITY & COMPATIBILITY
          </div>
          <h2 className="text-xl sm:text-2xl font-mono font-bold text-[#F5F7FA] tracking-wider uppercase">
            SYSTEMS WE WORK WITH
          </h2>
          <p className="text-xs sm:text-sm text-[#7E8794] leading-relaxed">
            I build bespoke digital integrations and secure custom environments leveraging standard, high-performance industry tools.
          </p>

          {/* Interactive Chips Grid */}
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 pt-2">
            {technologies.map((tech, idx) => (
              <div
                key={idx}
                className="group relative px-3 py-1.5 md:px-4 md:py-2 bg-[#0E1217] border border-white/5 hover:border-cyan-500/40 transition-all duration-300 rounded flex items-center space-x-2.5 cursor-default hover:shadow-[0_0_10px_rgba(6,182,212,0.1)]"
                id={`tech-chip-${idx}`}
              >
                <div className="flex flex-col text-left">
                  <span className="text-[8px] font-mono text-cyan-400/70 tracking-widest uppercase">
                    {tech.category}
                  </span>
                  <span className="text-xs font-mono font-bold text-[#F5F7FA] group-hover:text-cyan-400 transition-colors">
                    {tech.name}
                  </span>
                </div>
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/20 group-hover:bg-cyan-400 transition-all inline-block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
