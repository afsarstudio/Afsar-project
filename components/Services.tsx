'use client';

import React, { useState } from 'react';
import { ArrowRight, Cpu, Layers, ShoppingBag, Palette, Globe, Target } from 'lucide-react';

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const servicesList = [
    {
      code: 'WEB_DEV // 01',
      number: '01',
      name: 'Web Development',
      description: 'High-performance websites designed around business goals, conversion and user experience.',
      icon: Globe,
      tech: 'React / Next.js / Tailwind CSS / Speed-Optimized'
    },
    {
      code: 'BUSINESS_SOFTWARE // 02',
      number: '02',
      name: 'Business Software',
      description: 'Custom POS, inventory, order management and operational systems.',
      icon: Cpu,
      tech: 'Durable Database / Automated Workflows / Cloud Engine'
    },
    {
      code: 'ECOMMERCE // 03',
      number: '03',
      name: 'E-commerce',
      description: 'Modern online stores and product catalogues designed to convert visitors into customers.',
      icon: ShoppingBag,
      tech: 'Frictionless Checkout / Stripe-Ready / Live Catalogs'
    },
    {
      code: 'UI_UX // 04',
      number: '04',
      name: 'UI/UX Design',
      description: 'Clean interfaces designed around clarity, usability and modern visual systems.',
      icon: Layers,
      tech: 'Figma Architectures / Perfect Contrast / Spatial Rhythm'
    },
    {
      code: 'BRAND_SYSTEM // 05',
      number: '05',
      name: 'Branding & Design',
      description: 'Visual identities, logos, social media creatives and marketing materials.',
      icon: Palette,
      tech: 'Vector Typography / Dynamic Logomarks / Palette Systems'
    },
    {
      code: 'GROWTH // 06',
      number: '06',
      name: 'Digital Growth',
      description: 'Google Business Profile, online presence and digital marketing support.',
      icon: Target,
      tech: 'GBP Verification / Local Organic SEO / Conversion Funnels'
    }
  ];

  return (
    <section id="services" className="py-8 md:py-10 lg:py-12 bg-transparent relative overflow-hidden border-b border-white/5">
      {/* Background decoration */}
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-cyan-500/5 blur-[120px] pointer-events-none -z-10" />

      <div className="w-full max-w-7xl mx-auto px-6 space-y-6 md:space-y-8">
        {/* Section Header */}
        <div className="space-y-3 max-w-2xl text-left">
          <div className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
            03 / CAPABILITIES
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-mono tracking-tight text-[#F5F7FA] leading-tight">
            What We Engineer.
          </h2>
          <p className="text-sm sm:text-base text-[#7E8794] leading-relaxed">
            I don&apos;t just design websites. I build cohesive digital systems tailored directly around your actual business operations.
          </p>
        </div>

        {/* Technical Directory Rows */}
        <div className="border-t border-white/5 divide-y divide-white/5">
          {servicesList.map((service, index) => {
            const IconComponent = service.icon;
            const isHovered = hoveredIndex === index;
            
            return (
              <div
                key={index}
                className="group relative py-5 md:py-6 transition-all duration-300 hover:bg-[#0E1217]/40 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-6 px-4 md:px-6"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                id={`service-row-${index}`}
              >
                {/* Visual Line animation on hover */}
                <div className={`absolute top-0 left-0 w-full h-[1px] bg-cyan-400/50 scale-x-0 transition-transform duration-500 origin-left ${isHovered ? 'scale-x-100' : ''}`} />
                <div className={`absolute bottom-0 left-0 w-full h-[1px] bg-cyan-400/50 scale-x-0 transition-transform duration-500 origin-left ${isHovered ? 'scale-x-100' : ''}`} />

                {/* Service Code & Number */}
                <div className="flex items-center space-x-6 min-w-[200px]">
                  <span className="text-xs font-mono text-[#7E8794]/60 font-bold">{service.number}</span>
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-cyan-400 tracking-wider block">
                      {service.code}
                    </span>
                    <h3 className="text-lg font-bold text-[#F5F7FA] tracking-wide font-mono group-hover:text-cyan-400 transition-colors">
                      {service.name}
                    </h3>
                  </div>
                </div>

                {/* Description & Dynamic Status Block */}
                <div className="flex-1 max-w-xl">
                  <p className={`text-sm leading-relaxed transition-all duration-300 ${isHovered ? 'text-[#F5F7FA]' : 'text-[#7E8794]'}`}>
                    {service.description}
                  </p>
                  
                  {/* Small Preview Graphic / Technical metadata inside row */}
                  <div className={`overflow-hidden transition-all duration-300 flex items-center space-x-2 mt-2 font-mono text-[9px] text-cyan-400/80 ${isHovered ? 'max-h-6 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <IconComponent className="w-3.5 h-3.5" />
                    <span>ENGINE_MODULE: LOADED // STACK: {service.tech}</span>
                  </div>
                </div>

                {/* Explore button with moving arrow and glow indicator */}
                <div className="flex items-center space-x-4">
                  <span className={`hidden sm:inline text-[9px] font-mono tracking-widest text-[#7E8794]/60 transition-opacity duration-300 ${isHovered ? 'opacity-100 text-cyan-400' : 'opacity-0'}`}>
                    INIT_ENGINE
                  </span>
                  <div className={`h-8 w-8 rounded flex items-center justify-center border transition-all duration-300 ${isHovered ? 'border-cyan-400 bg-cyan-950/20 text-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.2)]' : 'border-white/5 text-[#7E8794]'}`}>
                    <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
