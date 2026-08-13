'use client';

import React from 'react';
import { STUDIO_CONFIG } from '@/lib/config';
import { Hammer, Globe, Target } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-8 md:py-10 lg:py-12 bg-transparent relative overflow-hidden border-b border-white/5">
      {/* Background glow overlay */}
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-cyan-500/5 blur-[120px] pointer-events-none -z-10" />

      <div className="w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        
        {/* Left text column */}
        <div className="lg:col-span-6 space-y-6 lg:space-y-8 text-left">
          <div className="space-y-3">
            <div className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
              BEHIND THE STUDIO
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-mono tracking-tight text-[#F5F7FA] leading-tight">
              Engineered With Purpose.
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#7E8794] leading-relaxed font-sans">
            AFSAR STUDIO is an independent digital studio focused on helping local and global businesses build a stronger digital presence through modern websites, custom software and thoughtful design.
          </p>

          <p className="text-xs sm:text-sm text-[#7E8794]/85 leading-relaxed font-sans">
            I believe that digital excellence is achieved when clean, hand-written engineering meets mathematical visual design. By avoiding rigid page builders and heavy, slow template libraries, I deliver blazing-fast custom products that load instantly, secure information, and are extremely easy for you to operate.
          </p>

          {/* Three small core pillars */}
          <div className="space-y-4 pt-4 border-t border-white/5">
            <div className="flex items-start space-x-3">
              <div className="p-2 rounded bg-cyan-950/20 border border-cyan-800/30 text-cyan-400 mt-1 flex-shrink-0">
                <Target className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-mono font-bold text-[#F5F7FA]">Business-Focused Execution</h4>
                <p className="text-xs text-[#7E8794] mt-0.5">Every line of code and layout rule is chosen to support customer conversion and operations.</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="p-2 rounded bg-cyan-950/20 border border-cyan-800/30 text-cyan-400 mt-1 flex-shrink-0">
                <Hammer className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-mono font-bold text-[#F5F7FA]">No-Template Custom Architecture</h4>
                <p className="text-xs text-[#7E8794] mt-0.5">All websites and point-of-sales dashboards are completely customized to fit your specific needs.</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="p-2 rounded bg-cyan-950/20 border border-cyan-800/30 text-cyan-400 mt-1 flex-shrink-0">
                <Globe className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-mono font-bold text-[#F5F7FA]">Full-Stack Digital Sourcing</h4>
                <p className="text-xs text-[#7E8794] mt-0.5">From domain setup, custom coding, optimization, and local organic SEO setup, I handle it all.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right side professional visual wireframe blueprint */}
        <div className="lg:col-span-6 relative w-full h-[320px] sm:h-[380px] lg:h-[420px] flex items-center justify-center select-none animate-pulse" id="wireframe-visual">
          <div className="absolute inset-0 rounded bg-[#0E1217] border border-white/5 p-6 flex flex-col justify-between overflow-hidden shadow-2xl">
            {/* Geometric SVG overlay */}
            <svg className="absolute inset-0 w-full h-full text-[#7E8794]/5" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid-pattern-about" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid-pattern-about)" />
              {/* Wireframe lines */}
              <line x1="10%" y1="50%" x2="90%" y2="50%" stroke="currentColor" strokeWidth="1" strokeDasharray="5 5" />
              <line x1="50%" y1="10%" x2="50%" y2="90%" stroke="currentColor" strokeWidth="1" strokeDasharray="5 5" />
              <circle cx="50%" cy="50%" r="80" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" fill="none" />
              <circle cx="50%" cy="50%" r="140" stroke="currentColor" strokeWidth="0.75" fill="none" />
            </svg>

            {/* Front Panel wireframe markup content */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/30 border border-red-500/45" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/30 border border-yellow-500/45" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/30 border border-green-500/45" />
              </div>
              <span className="text-[10px] font-mono text-[#7E8794]/60">ENGINEERING_CONSOLE_v2.0</span>
            </div>

            <div className="relative z-10 space-y-4 text-left">
              <div className="space-y-1">
                <div className="text-xs font-mono text-cyan-400">const developer = &#123;</div>
                <div className="pl-4 text-xs font-mono text-[#7E8794]">studio: &quot;AFSAR STUDIO&quot;,</div>
                <div className="pl-4 text-xs font-mono text-[#7E8794]">approach: &quot;Clean Code + Responsive Design&quot;,</div>
                <div className="pl-4 text-xs font-mono text-[#7E8794]">stack: [&quot;Next.js&quot;, &quot;React&quot;, &quot;Tailwind&quot;, &quot;Node&quot;],</div>
                <div className="pl-4 text-xs font-mono text-[#7E8794]">philosophy: &quot;Functional systems built around real goals&quot;</div>
                <div className="text-xs font-mono text-cyan-400">&#125;;</div>
              </div>
              <div className="h-px bg-white/5 w-full" />
              <div className="flex items-center justify-between text-[10px] font-mono text-[#7E8794]">
                <span>COORD: X=540, Y=320</span>
                <span className="text-cyan-400 font-bold inline-flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping inline-block" />
                  ● READY FOR WORK
                </span>
              </div>
            </div>
          </div>
          
          {/* Subtle surrounding glow ring */}
          <div className="absolute inset-0 rounded border border-dashed border-white/5 pointer-events-none scale-[1.03]" />
        </div>
      </div>
    </section>
  );
}
