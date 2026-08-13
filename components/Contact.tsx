'use client';

import React, { useState } from 'react';
import { Mail, Phone, Send, CheckCircle2, MessageSquare, AlertCircle, Loader } from 'lucide-react';
import { STUDIO_CONFIG } from '@/lib/config';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    businessName: '',
    email: '',
    whatsapp: '',
    projectType: 'Website',
    budgetRange: '₹10,000 – ₹25,000',
    message: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const projectOptions = [
    { label: 'Website', value: 'Website' },
    { label: 'Business Software', value: 'Business Software' },
    { label: 'E-commerce', value: 'E-commerce' },
    { label: 'Branding', value: 'Branding' },
    { label: 'UI/UX', value: 'UI/UX' },
    { label: 'Other', value: 'Other' },
  ];

  const budgetOptions = [
    { label: 'Under ₹10,000', value: 'Under ₹10,000' },
    { label: '₹10,000 – ₹25,000', value: '₹10,000 – ₹25,000' },
    { label: '₹25,000 – ₹50,000', value: '₹25,000 – ₹50,000' },
    { label: '₹50,000+', value: '₹50,000+' },
    { label: 'Not Sure', value: 'Not Sure' },
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage('');
  };

  const validateForm = () => {
    if (!form.name.trim()) return 'Name is required.';
    if (!form.email.trim() || !form.email.includes('@')) return 'Please enter a valid email address.';
    if (!form.whatsapp.trim()) return 'WhatsApp contact number is required.';
    if (!form.message.trim()) return 'Please enter your project requirements.';
    return '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const error = validateForm();
    if (error) {
      setErrorMessage(error);
      return;
    }

    setIsLoading(true);
    setErrorMessage('');

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (data.success) {
        setIsSuccess(true);
      } else {
        setErrorMessage(data.error || 'Something went wrong. Please try again.');
      }
    } catch (err: any) {
      setErrorMessage('Failed to connect to the server. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  // Construct a beautiful pre-filled WhatsApp message based on form values
  const getCustomWhatsappUrl = () => {
    const baseText = `Hi Afsar, I visited AFSAR STUDIO and submitted an inquiry.\n\n` +
      `*Name*: ${form.name || 'N/A'}\n` +
      `*Business*: ${form.businessName || 'N/A'}\n` +
      `*Project*: ${form.projectType}\n` +
      `*Budget*: ${form.budgetRange}\n` +
      `*Description*: ${form.message || 'N/A'}`;
    
    return `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(baseText)}`;
  };

  const genericWhatsappUrl = `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(STUDIO_CONFIG.defaultWhatsappMessage)}`;

  return (
    <section id="contact" className="py-8 md:py-10 lg:py-12 bg-transparent relative overflow-hidden border-b border-white/5">
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-cyan-500/5 blur-[120px] pointer-events-none -z-10" />

      <div className="w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        
        {/* Left Column - Contact Context */}
        <div className="lg:col-span-5 space-y-6 lg:space-y-8 text-left">
          <div className="space-y-3">
            <div className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
              INITIATE PROJECT // 06
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-mono tracking-tight text-[#F5F7FA] leading-tight">
              Have A Business Idea?<br />
              <span className="text-cyan-400">
                Let&apos;s Build It.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#7E8794] leading-relaxed">
              Tell us what you need. We&apos;ll turn your idea into a professional digital solution tailored exactly around your operations.
            </p>
          </div>

          {/* Quick Contact Cards */}
          <div className="space-y-4 pt-4 border-t border-white/5">
            {/* WhatsApp Card */}
            <a
              href={genericWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center space-x-4 p-4 rounded bg-[#0E1217] border border-white/5 hover:border-cyan-500/30 transition-all duration-300"
            >
              <div className="p-3 rounded bg-emerald-950/20 text-emerald-400 border border-emerald-800/20">
                <MessageSquare className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h4 className="text-xs font-mono font-bold text-[#F5F7FA] group-hover:text-cyan-400 transition-colors tracking-widest uppercase">WHATSAPP DIRECT</h4>
                <p className="text-xs text-[#7E8794] mt-0.5">Instant chat, project updates & queries</p>
              </div>
            </a>

            {/* Email Card */}
            <a
              href={`mailto:${STUDIO_CONFIG.email}`}
              className="group flex items-center space-x-4 p-4 rounded bg-[#0E1217] border border-white/5 hover:border-cyan-500/30 transition-all duration-300"
            >
              <div className="p-3 rounded bg-cyan-950/20 text-cyan-400 border border-cyan-800/20">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-mono font-bold text-[#F5F7FA] group-hover:text-cyan-400 transition-colors tracking-widest uppercase">EMAIL DIRECT</h4>
                <p className="text-xs text-[#7E8794] mt-0.5">{STUDIO_CONFIG.email}</p>
              </div>
            </a>
          </div>
        </div>

        {/* Right Column - Submission Form / Success State */}
        <div className="lg:col-span-7 bg-[#0E1217] border border-white/8 rounded p-5 sm:p-8 lg:p-10 shadow-2xl relative">
          
          {isSuccess ? (
            <div className="text-center py-10 space-y-6">
              <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded flex items-center justify-center mx-auto shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-mono font-bold tracking-widest text-white uppercase">SYSTEM_ENQUIRY: TRANSMITTED</h3>
                <p className="text-xs text-[#7E8794] max-w-md mx-auto">
                  Thank you. Your project blueprint has been compiled into our central lead dashboard. I will review and get in touch with you within 24 hours.
                </p>
              </div>
              <div className="h-px bg-white/5 w-full" />
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={getCustomWhatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-3 font-mono text-xs tracking-widest uppercase text-black bg-cyan-400 hover:bg-cyan-300 font-bold rounded transition-all"
                >
                  START WHATSAPP CHAT
                </a>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="w-full sm:w-auto px-6 py-3 font-mono text-xs tracking-widest uppercase text-gray-400 hover:text-white border border-white/10 hover:border-white/20 rounded transition-all"
                >
                  TRANSMIT ANOTHER
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="text-left">
                <h3 className="text-sm font-mono font-bold text-[#F5F7FA] tracking-widest uppercase">TRANSMIT SYSTEM BLUEPRINT</h3>
                <p className="text-xs text-[#7E8794] mt-0.5">Describe your business parameters to acquire a quick scoping review.</p>
              </div>

              {errorMessage && (
                <div className="flex items-center space-x-2 p-4 bg-red-950/20 border border-red-800/30 rounded text-xs text-red-400 font-mono">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2 text-left">
                  <label htmlFor="name" className="text-[10px] font-mono font-bold text-[#7E8794] tracking-wider uppercase">Your Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleInputChange}
                    placeholder="E.g., John Doe"
                    className="w-full bg-[#050608] border border-white/5 focus:border-cyan-500/40 rounded px-4 py-3 text-xs text-[#F5F7FA] outline-none placeholder-gray-700 transition-all"
                    required
                  />
                </div>

                {/* Business Name */}
                <div className="space-y-2 text-left">
                  <label htmlFor="businessName" className="text-[10px] font-mono font-bold text-[#7E8794] tracking-wider uppercase">Business Name</label>
                  <input
                    type="text"
                    id="businessName"
                    name="businessName"
                    value={form.businessName}
                    onChange={handleInputChange}
                    placeholder="E.g., Lalit Super Store"
                    className="w-full bg-[#050608] border border-white/5 focus:border-cyan-500/40 rounded px-4 py-3 text-xs text-[#F5F7FA] outline-none placeholder-gray-700 transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Email */}
                <div className="space-y-2 text-left">
                  <label htmlFor="email" className="text-[10px] font-mono font-bold text-[#7E8794] tracking-wider uppercase">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleInputChange}
                    placeholder="name@business.com"
                    className="w-full bg-[#050608] border border-white/5 focus:border-cyan-500/40 rounded px-4 py-3 text-xs text-[#F5F7FA] outline-none placeholder-gray-700 transition-all"
                    required
                  />
                </div>

                {/* WhatsApp Number */}
                <div className="space-y-2 text-left">
                  <label htmlFor="whatsapp" className="text-[10px] font-mono font-bold text-[#7E8794] tracking-wider uppercase">WhatsApp Number *</label>
                  <input
                    type="tel"
                    id="whatsapp"
                    name="whatsapp"
                    value={form.whatsapp}
                    onChange={handleInputChange}
                    placeholder="E.g., +91 98765 43210"
                    className="w-full bg-[#050608] border border-white/5 focus:border-cyan-500/40 rounded px-4 py-3 text-xs text-[#F5F7FA] outline-none placeholder-gray-700 transition-all"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Project Type */}
                <div className="space-y-2 text-left">
                  <label htmlFor="projectType" className="text-[10px] font-mono font-bold text-[#7E8794] tracking-wider uppercase">Project Type *</label>
                  <div className="relative">
                    <select
                      id="projectType"
                      name="projectType"
                      value={form.projectType}
                      onChange={handleInputChange}
                      className="w-full bg-[#050608] border border-white/5 focus:border-cyan-500/40 rounded px-4 py-3 text-xs text-[#F5F7FA] outline-none appearance-none cursor-pointer"
                      required
                    >
                      {projectOptions.map((opt) => (
                        <option key={opt.value} value={opt.value} className="bg-[#0e1217]">
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#7E8794] text-[9px]">▼</div>
                  </div>
                </div>

                {/* Budget Range */}
                <div className="space-y-2 text-left">
                  <label htmlFor="budgetRange" className="text-[10px] font-mono font-bold text-[#7E8794] tracking-wider uppercase">Budget Range *</label>
                  <div className="relative">
                    <select
                      id="budgetRange"
                      name="budgetRange"
                      value={form.budgetRange}
                      onChange={handleInputChange}
                      className="w-full bg-[#050608] border border-white/5 focus:border-cyan-500/40 rounded px-4 py-3 text-xs text-[#F5F7FA] outline-none appearance-none cursor-pointer"
                      required
                    >
                      {budgetOptions.map((opt) => (
                        <option key={opt.value} value={opt.value} className="bg-[#0e1217]">
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#7E8794] text-[9px]">▼</div>
                  </div>
                </div>
              </div>

              {/* Message */}
              <div className="space-y-2 text-left">
                <label htmlFor="message" className="text-[10px] font-mono font-bold text-[#7E8794] tracking-wider uppercase">Project Description *</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleInputChange}
                  placeholder="Describe your target requirements, custom features, or business objectives..."
                  className="w-full bg-[#050608] border border-white/5 focus:border-cyan-500/40 rounded px-4 py-3 text-xs text-[#F5F7FA] outline-none placeholder-gray-700 transition-all resize-none"
                  required
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 rounded font-mono text-xs font-bold tracking-widest text-[#050608] bg-cyan-400 hover:bg-cyan-300 disabled:opacity-50 transition-all cursor-pointer flex items-center justify-center space-x-2"
              >
                {isLoading ? (
                  <>
                    <Loader className="w-4 h-4 animate-spin" />
                    <span>TRANSMITTING BLUEPRINT...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>TRANSMIT SYSTEM BLUEPRINT</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
