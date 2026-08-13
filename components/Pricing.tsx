'use client';

import React from 'react';
import { CheckCircle2, MessageSquare, ArrowRight } from 'lucide-react';

export default function Pricing() {
  const packages = [
    {
      code: 'PKG_STR_01',
      name: 'STARTER',
      subtitle: 'For simple business websites',
      features: [
        'Custom single-screen or 3-page layout',
        'Mobile-First responsive rendering',
        'Fast page speeds & optimized assets',
        'Basic contact/whatsapp form triggers',
        'Domain and email setup assistance',
        '1 month post-launch bug support'
      ]
    },
    {
      code: 'PKG_PRO_02',
      name: 'PROFESSIONAL',
      subtitle: 'For advanced websites & systems',
      features: [
        'Up to 10 custom structural views',
        'Advanced state manager & local persistence',
        'Interactive service galleries or grids',
        'Fully verified contact inquiry form',
        'Basic Google Business Profile indexing',
        '3 months post-launch systems assistance'
      ],
      featured: true
    },
    {
      code: 'PKG_CST_03',
      name: 'CUSTOM',
      subtitle: 'For custom software & dashboards',
      features: [
        'Bespoke POS & inventory dashboard panels',
        'Relational/durable cloud persistence',
        'Fully customized service ticketing systems',
        'Custom integrations (Stripe/WhatsApp)',
        'Comprehensive Google indexing suites',
        '6 months direct developer support'
      ]
    }
  ];

  const handleRequestQuote = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="pricing" className="py-8 md:py-10 lg:py-12 bg-transparent relative overflow-hidden border-b border-white/5">
      <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-cyan-500/5 blur-[120px] pointer-events-none -z-10" />

      <div className="w-full max-w-7xl mx-auto px-6 space-y-6 md:space-y-8">
        
        {/* Section Header */}
        <div className="space-y-3 max-w-2xl text-left">
          <div className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
            08 / FLEXIBLE PACKAGES
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-mono tracking-tight text-[#F5F7FA] leading-tight">
            Build What You Need.
          </h2>
          <p className="text-sm sm:text-base text-[#7E8794]">
            Transparent project scopes. No confusing, misleading pricing tiers—just honest, custom digital engineering built exactly to match your business scale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {packages.map((pkg, idx) => (
            <div
              key={idx}
              className={`group p-6 lg:p-8 rounded bg-[#0E1217] border flex flex-col justify-between h-full relative ${
                pkg.featured
                  ? 'border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.1)]'
                  : 'border-white/5 hover:border-white/10'
              }`}
              id={`package-card-${idx}`}
            >
              {pkg.featured && (
                <span className="absolute -top-3 left-6 px-2.5 py-0.5 text-[8px] font-mono tracking-widest bg-cyan-400 text-[#050608] font-bold uppercase rounded">
                  RECOMMENDED
                </span>
              )}

              <div className="space-y-5 lg:space-y-6 text-left">
                <div className="space-y-1">
                  <span className="text-[9px] font-mono text-[#7E8794] tracking-widest uppercase block">
                    {pkg.code}
                  </span>
                  <h3 className="text-lg font-mono font-black tracking-widest text-[#F5F7FA] group-hover:text-cyan-400 transition-colors uppercase">
                    {pkg.name}
                  </h3>
                  <p className="text-xs text-[#7E8794] font-medium font-sans">
                    {pkg.subtitle}
                  </p>
                </div>

                <div className="h-px bg-white/5 w-full" />

                {/* Features list */}
                <ul className="space-y-3">
                  {pkg.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start space-x-2.5 text-xs text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <button
                  onClick={handleRequestQuote}
                  className={`w-full py-3.5 px-4 font-mono text-xs tracking-widest uppercase rounded flex items-center justify-center space-x-2 transition-all duration-300 cursor-pointer ${
                    pkg.featured
                      ? 'bg-cyan-400 text-[#050608] font-bold hover:bg-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.15)]'
                      : 'bg-transparent border border-white/10 text-[#F5F7FA] hover:border-cyan-500/40 hover:bg-[#050608]'
                  }`}
                >
                  <span>REQUEST QUOTE</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
