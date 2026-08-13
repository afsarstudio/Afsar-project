'use client';

import React from 'react';

export default function Stats() {
  const statsList = [
    { value: '20+', label: 'PROJECTS BUILT', code: 'SYS_BLD_CNT' },
    { value: '10+', label: 'BUSINESSES SERVED', code: 'CLI_ACT_SRV' },
    { value: '15+', label: 'DIGITAL SYSTEMS', code: 'SYS_INT_OPR' },
    { value: '100%', label: 'CUSTOM APPROACH', code: 'CST_MTH_STD' },
  ];

  return (
    <section className="relative py-8 md:py-10 lg:py-12 bg-black/30 backdrop-blur-md border-y border-white/5 overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 items-center">
          {statsList.map((stat, idx) => (
            <div
              key={idx}
              className="text-left space-y-1 md:px-6 md:first:pl-0 border-white/5 md:border-r last:border-r-0"
              id={`stat-item-${idx}`}
            >
              <div className="text-[10px] font-mono text-cyan-400 tracking-widest uppercase">
                {stat.code}
              </div>
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black font-mono tracking-tight text-[#F5F7FA]">
                {stat.value}
              </div>
              <div className="text-[11px] font-mono font-bold text-[#7E8794] tracking-widest uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
