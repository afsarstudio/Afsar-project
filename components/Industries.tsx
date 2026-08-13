'use client';

import React from 'react';
import { ShoppingCart, GraduationCap, UtensilsCrossed, Glasses, HeartPulse, Droplets, Briefcase, Rocket } from 'lucide-react';

export default function Industries() {
  const industries = [
    { name: 'RETAIL', icon: ShoppingCart, code: 'IND_RET_01', detail: 'Super stores, local shops, POS billing and inventories' },
    { name: 'EDUCATION', icon: GraduationCap, code: 'IND_EDU_02', detail: 'School portals, admission websites, student notices' },
    { name: 'FOOD & RESTAURANTS', icon: UtensilsCrossed, code: 'IND_FDR_03', detail: 'Local chicken shops, noodle chains, digital catalogs' },
    { name: 'OPTICAL', icon: Glasses, code: 'IND_OPT_04', detail: 'Storefront showcases, interactive catalogs, reservations' },
    { name: 'HEALTHCARE', icon: HeartPulse, code: 'IND_HMC_05', detail: 'Doctor schedulers, local pharmacies, support portals' },
    { name: 'WATER / RO', icon: Droplets, code: 'IND_WRO_06', detail: 'Service tickets, client tracking, maintenance triggers' },
    { name: 'LOCAL BUSINESS', icon: Briefcase, code: 'IND_LBS_07', detail: 'Organic SEO, custom portfolios, brand representation' },
    { name: 'STARTUPS', icon: Rocket, code: 'IND_STU_08', detail: 'Product landing sites, custom dashboards, interactive apps' },
  ];

  return (
    <section className="py-8 md:py-10 lg:py-12 bg-transparent relative overflow-hidden border-b border-white/5">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 blur-[120px] pointer-events-none -z-10" />

      <div className="w-full max-w-7xl mx-auto px-6 space-y-6 md:space-y-8">
        
        {/* Section Header */}
        <div className="space-y-3 max-w-2xl text-left">
          <div className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
            07 / TARGET INDUSTRIES
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-mono tracking-tight text-[#F5F7FA] leading-tight">
            Built For Real Businesses.
          </h2>
          <p className="text-sm sm:text-base text-[#7E8794]">
            Custom systems customized precisely to solve real-world problems and workflows for diverse local and commercial sectors.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {industries.map((ind, idx) => {
            const Icon = ind.icon;
            return (
              <div
                key={idx}
                className="group p-5 sm:p-6 bg-[#0E1217] border border-white/5 hover:border-cyan-500/30 transition-all duration-300 rounded text-left flex flex-col justify-between h-auto min-h-[160px] hover:shadow-[0_0_12px_rgba(6,182,212,0.1)]"
                id={`industry-card-${idx}`}
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] font-mono text-[#7E8794] tracking-widest uppercase">
                      {ind.code}
                    </span>
                    <Icon className="w-4 h-4 text-[#7E8794]/40 group-hover:text-cyan-400 transition-colors" />
                  </div>
                  <h3 className="text-sm font-mono font-bold tracking-widest text-[#F5F7FA] group-hover:text-cyan-400 transition-colors uppercase">
                    {ind.name}
                  </h3>
                  <p className="text-xs text-[#7E8794] leading-relaxed font-sans">
                    {ind.detail}
                  </p>
                </div>

                <div className="flex items-center space-x-1">
                  <span className="w-1 h-1 rounded-full bg-cyan-400 inline-block animate-pulse" />
                  <span className="text-[8px] font-mono text-cyan-400/60 uppercase tracking-widest">SYS_INDEX_COMPLIANT</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
