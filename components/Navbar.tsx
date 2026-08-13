'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { STUDIO_CONFIG } from '@/lib/config';

interface NavbarProps {
  activeSection?: string;
  onNavigate?: (section: string) => void;
  isAdminPage?: boolean;
}

export default function Navbar({ activeSection = 'home', onNavigate, isAdminPage = false }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappUrl = `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(STUDIO_CONFIG.defaultWhatsappMessage)}`;

  const navItems = [
    { label: 'Home', id: 'home', href: '/#home' },
    { label: 'Projects', id: 'projects', href: '/#projects' },
    { label: 'Services', id: 'services', href: '/#services' },
    { label: 'About', id: 'about', href: '/#about' },
    { label: 'Contact', id: 'contact', href: '/#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent, id: string) => {
    if (isAdminPage) return; // Allow normal route behavior
    
    if (onNavigate) {
      e.preventDefault();
      onNavigate(id);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled
          ? 'bg-[#050608]/90 backdrop-blur-md border-white/5 py-2 shadow-lg'
          : 'bg-[#050608]/40 border-transparent py-3'
      }`}
    >
      {/* Top System Bar */}
      <div className="w-full bg-[#050608]/90 border-b border-white/5 py-1.5 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-[9px] sm:text-[10px] font-mono tracking-wider text-[#7E8794]">
          <div className="flex items-center space-x-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            <span className="text-[#F5F7FA] font-bold">● SYSTEMS OPERATIONAL</span>
          </div>
          <div className="hidden md:block text-[#7E8794]/80">
            AFSAR STUDIO // DIGITAL ENGINEERING
          </div>
          <div className="text-right">
            INDIA / 2026
          </div>
        </div>
      </div>

      <div className="w-full max-w-7xl mx-auto px-6 mt-2 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group flex items-center space-x-2">
          <div className="relative w-8 h-8 flex items-center justify-center rounded-lg bg-[#0E1217] border border-white/10 text-[#F5F7FA] font-extrabold text-sm tracking-tighter shadow-md shadow-cyan-500/10 group-hover:border-cyan-500/50 transition-all">
            <span className="font-mono text-cyan-400">A</span>
            <div className="absolute inset-0 rounded-lg border border-white/5" />
          </div>
          <span className="text-base font-bold tracking-widest text-[#F5F7FA] font-mono group-hover:text-cyan-400 transition-colors">
            {STUDIO_CONFIG.brandName}
          </span>
        </Link>

        {/* Desktop Nav Items */}
        {!isAdminPage && (
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`text-xs font-mono tracking-widest uppercase transition-all duration-200 relative py-1 hover:text-[#F5F7FA] ${
                  activeSection === item.id ? 'text-[#F5F7FA]' : 'text-[#7E8794]'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-500 rounded-full shadow-[0_0_8px_rgba(6,182,212,0.5)]" />
                )}
              </a>
            ))}
            <Link
              href="/admin"
              className="text-[10px] font-mono tracking-widest uppercase text-[#7E8794] hover:text-[#F5F7FA] border border-white/10 hover:border-cyan-500/30 px-3 py-1 rounded transition-all"
            >
              Admin
            </Link>
          </nav>
        )}

        {/* Right CTA */}
        <div className="hidden md:flex items-center space-x-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center text-xs font-mono tracking-widest uppercase text-[#F5F7FA] px-5 py-2.5 rounded border border-white/10 bg-[#0E1217] hover:border-cyan-500/50 hover:bg-[#050608] transition-all duration-300 shadow-sm"
          >
            START A PROJECT
            <ArrowUpRight className="ml-1.5 w-3.5 h-3.5 text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center space-x-3">
          <Link
            href="/admin"
            className="text-xs font-medium text-gray-400 border border-gray-800 px-2 py-0.5 rounded transition-all"
          >
            Admin
          </Link>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-gray-400 hover:text-white focus:outline-none p-1.5 hover:bg-gray-800/40 rounded-lg transition-all"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`md:hidden fixed inset-x-0 top-[73px] bottom-0 z-40 bg-[#08090C]/98 backdrop-blur-xl border-t border-gray-900 flex flex-col justify-between py-8 px-6 transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col space-y-6">
          {!isAdminPage &&
            navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`text-2xl font-bold tracking-tight py-1 ${
                  activeSection === item.id
                    ? 'text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
        </div>

        <div className="space-y-4">
          <div className="h-px bg-gray-800/60 w-full" />
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-full py-4 text-base font-bold text-white rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 transition-all text-center shadow-lg"
          >
            Start a Project
            <ArrowUpRight className="ml-2 w-5 h-5" />
          </a>
          <p className="text-center text-xs text-gray-500 font-medium">
            Let&apos;s build a digital solution tailored to your business.
          </p>
        </div>
      </div>
    </header>
  );
}
