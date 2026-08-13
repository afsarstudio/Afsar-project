'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, ArrowUpRight, Github, Linkedin, MessageSquare, ShieldCheck } from 'lucide-react';
import { STUDIO_CONFIG } from '@/lib/config';

interface FooterProps {
  onNavigate?: (section: string) => void;
  isAdminPage?: boolean;
}

export default function Footer({ onNavigate, isAdminPage = false }: FooterProps) {
  const whatsappUrl = `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(STUDIO_CONFIG.defaultWhatsappMessage)}`;

  const handleLinkClick = (e: React.MouseEvent, id: string) => {
    if (isAdminPage) return; // Allow normal route behavior
    
    if (onNavigate) {
      e.preventDefault();
      onNavigate(id);
    }
  };

  return (
    <footer className="bg-[#050608] border-t border-white/5 pt-12 md:pt-16 pb-8 relative overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 pb-10 md:pb-12">
        
        {/* Brand Information Column */}
        <div className="md:col-span-4 space-y-6 text-left">
          <Link href="/" className="group inline-flex items-center space-x-2">
            <div className="w-7 h-7 flex items-center justify-center rounded bg-cyan-950 border border-cyan-800 text-cyan-400 font-mono font-extrabold text-xs">
              A
            </div>
            <span className="text-sm font-bold tracking-widest text-[#F5F7FA] font-mono group-hover:text-cyan-400 transition-colors uppercase">
              {STUDIO_CONFIG.brandName}
            </span>
          </Link>
          <p className="text-xs sm:text-sm text-[#7E8794] leading-relaxed max-w-sm font-sans">
            We Build Digital Systems That Move Businesses Forward. Specialized business websites, custom inventory ERPs, and localized marketing support.
          </p>
          
          {/* Social Icons */}
          <div className="flex items-center space-x-3 pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded bg-[#0E1217] border border-white/5 flex items-center justify-center text-[#7E8794] hover:text-[#10B981] hover:border-[#10B981]/30 transition-all"
              aria-label="WhatsApp"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${STUDIO_CONFIG.email}`}
              className="w-8 h-8 rounded bg-[#0E1217] border border-white/5 flex items-center justify-center text-[#7E8794] hover:text-cyan-400 hover:border-cyan-500/30 transition-all"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={STUDIO_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded bg-[#0E1217] border border-white/5 flex items-center justify-center text-[#7E8794] hover:text-white hover:border-white/30 transition-all"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={STUDIO_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded bg-[#0E1217] border border-white/5 flex items-center justify-center text-[#7E8794] hover:text-cyan-400 hover:border-cyan-500/30 transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Studio Services Directory Column */}
        <div className="md:col-span-3 space-y-4 text-left">
          <h4 className="text-[10px] font-mono font-bold text-[#F5F7FA] tracking-widest uppercase">SYS_CAP_DIR</h4>
          <ul className="space-y-2">
            {[
              'Business Websites',
              'Custom Software (POS)',
              'E-commerce Stores',
              'UI/UX Design Systems',
              'Branding & Design Packs',
              'Local SEO Optimizers',
            ].map((srv, idx) => (
              <li key={idx} className="text-xs text-[#7E8794] font-mono">
                {"// "}{srv}
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links Column */}
        <div className="md:col-span-2 space-y-4 text-left">
          <h4 className="text-[10px] font-mono font-bold text-[#F5F7FA] tracking-widest uppercase">NAV_MAP</h4>
          <ul className="space-y-2">
            {[
              { label: 'Home', id: 'home', href: '/#home' },
              { label: 'Projects', id: 'projects', href: '/#projects' },
              { label: 'Services', id: 'services', href: '/#services' },
              { label: 'About', id: 'about', href: '/#about' },
              { label: 'Contact', id: 'contact', href: '/#contact' },
            ].map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className="text-xs text-[#7E8794] hover:text-[#F5F7FA] transition-colors font-mono"
                >
                  &gt; {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Direct WhatsApp Callout Column */}
        <div className="md:col-span-3 space-y-4 text-left">
          <h4 className="text-[10px] font-mono font-bold text-[#F5F7FA] tracking-widest uppercase">SYS_INIT_CONNECT</h4>
          <p className="text-xs text-[#7E8794] leading-relaxed">
            Have a project description ready or need immediate alignment? Launch a fast discussion directly on WhatsApp.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center space-x-2 text-xs font-mono font-bold text-black bg-cyan-400 hover:bg-cyan-300 px-4 py-3 rounded transition-all w-full tracking-widest uppercase"
          >
            <span>WHATSAPP CHAT</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Underline copyright panel */}
      <div className="w-full max-w-7xl mx-auto px-6 border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-[#7E8794]">
        <div className="flex items-center space-x-2">
          <span>© 2026 AFSAR STUDIO. All rights reserved.</span>
          <span className="hidden sm:inline text-white/10">|</span>
          <span className="hidden sm:inline">LOC_IP: IN_REG</span>
        </div>
        
        {/* All Systems Operational Indicator */}
        <div className="flex items-center space-x-2 bg-cyan-950/20 border border-cyan-800/30 px-2.5 py-1 rounded text-cyan-400">
          <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping inline-block" />
          <span className="text-[9px] font-bold tracking-widest uppercase">ALL SYSTEMS OPERATIONAL</span>
        </div>

        <div className="flex items-center space-x-6">
          <Link href="/admin" className="hover:text-cyan-400 transition-colors">
            ADMIN WORKSPACE
          </Link>
          <span>•</span>
          <span className="text-[#7E8794]/40">SEC_SYS_V3</span>
        </div>
      </div>
    </footer>
  );
}
