'use client';

import React, { useState, useEffect } from 'react';

interface ProjectImageProps {
  projectId: string;
  title: string;
  type?: 'thumbnail' | 'screenshot';
  screenshotIndex?: number;
  className?: string;
  imageUrl?: string;
  category?: string;
}

export default function ProjectImage({
  projectId,
  title,
  type = 'thumbnail',
  screenshotIndex = 0,
  className = '',
  imageUrl = '',
  category = 'Software',
}: ProjectImageProps) {
  const [prevImageUrl, setPrevImageUrl] = useState(imageUrl);
  const [imgError, setImgError] = useState(!imageUrl || imageUrl.trim() === '');
  const [isLoading, setIsLoading] = useState(imageUrl && imageUrl.trim() !== '' ? true : false);

  if (imageUrl !== prevImageUrl) {
    setPrevImageUrl(imageUrl);
    const isEmpty = !imageUrl || imageUrl.trim() === '';
    setImgError(isEmpty);
    setIsLoading(!isEmpty);
  }

  const getOptimizedUrl = (url: string): string => {
    if (!url) return '';
    // Format Google Drive sharing URLs to ensure high browser compatibility and direct thumbnail loading
    if (url.includes('drive.google.com')) {
      let id = '';
      // Pattern 1: match /file/d/(ID)/view
      const dMatch = url.match(/\/d\/([a-zA-Z0-9_-]{25,50})/);
      if (dMatch && dMatch[1]) {
        id = dMatch[1];
      } else {
        // Pattern 2: match ?id=(ID) or &id=(ID)
        const idMatch = url.match(/[?&]id=([a-zA-Z0-9_-]{25,50})/);
        if (idMatch && idMatch[1]) {
          id = idMatch[1];
        }
      }
      if (id) {
        // sz=w1200 provides a high-resolution render of the screenshot
        return `https://drive.google.com/thumbnail?id=${id}&sz=w1200`;
      }
    }
    return url;
  };

  const optimizedUrl = getOptimizedUrl(imageUrl);

  const isCustomImage = optimizedUrl && 
    optimizedUrl.trim() !== '' && 
    !optimizedUrl.startsWith('custom-') && 
    !imgError;

  const renderSVGContent = (hasError: boolean = false) => {
    return (
      <svg viewBox="0 0 800 500" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="500" fill="#080b10" />
        
        {/* Blueprint Grid Accent */}
        <path d="M 0,50 L 800,50 M 0,100 L 800,100 M 0,150 L 800,150 M 0,200 L 800,200 M 0,250 L 800,250 M 0,300 L 800,300 M 0,350 L 800,350 M 0,400 L 800,400 M 0,450 L 800,450" stroke="#1E293B" strokeWidth="0.5" strokeOpacity="0.3" />
        <path d="M 100,0 L 100,500 M 200,0 L 200,500 M 300,0 L 300,500 M 400,0 L 400,500 M 500,0 L 500,500 M 600,0 L 600,500 M 700,0 L 700,500" stroke="#1E293B" strokeWidth="0.5" strokeOpacity="0.3" />
        
        {/* Circle accents */}
        <circle cx="400" cy="250" r="180" stroke={hasError ? "#EF4444" : "#06B6D4"} strokeWidth="1" strokeDasharray="5 5" strokeOpacity="0.15" />
        <circle cx="400" cy="250" r="120" stroke="#3B82F6" strokeWidth="1" strokeOpacity="0.1" />
        <circle cx="400" cy="250" r="6" fill={hasError ? "#EF4444" : "#06B6D4"} fillOpacity="0.4" />
        
        {/* Tech Corner Indicators */}
        <path d="M 30,50 L 30,30 L 50,30" stroke={hasError ? "#F59E0B" : "#06B6D4"} strokeWidth="2" strokeOpacity="0.4" />
        <path d="M 770,50 L 770,30 L 750,30" stroke={hasError ? "#F59E0B" : "#06B6D4"} strokeWidth="2" strokeOpacity="0.4" />
        <path d="M 30,450 L 30,470 L 50,470" stroke={hasError ? "#F59E0B" : "#06B6D4"} strokeWidth="2" strokeOpacity="0.4" />
        <path d="M 770,450 L 770,470 L 750,470" stroke={hasError ? "#F59E0B" : "#06B6D4"} strokeWidth="2" strokeOpacity="0.4" />

        {/* Label Header */}
        <text x="60" y="70" fill={hasError ? "#F59E0B" : "#06B6D4"} fontSize="11" fontWeight="bold" fontFamily="monospace" letterSpacing="3">
          {hasError ? "SYSTEMS_ERROR // STATE_OFFLINE" : `SYSTEMS_ENGINEERING // STAGE_${type === 'thumbnail' ? '01_THUMB' : `02_SCREEN_${screenshotIndex + 1}`}`}
        </text>
        <text x="740" y="70" fill="#64748B" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="end">PORTFOLIO_ENGINE</text>
        
        <line x1="60" y1="85" x2="740" y2="85" stroke="#334155" strokeWidth="1" strokeOpacity="0.5" />
        
        {/* Dynamic Project Title */}
        <text x="60" y="150" fill="#FFFFFF" fontSize="32" fontWeight="900" fontFamily="system-ui, sans-serif" letterSpacing="-0.5">{title.toUpperCase()}</text>
        
        {hasError ? (
          <>
            {/* Project Preview - Image Unavailable fallback styling requested */}
            <text x="60" y="185" fill="#EF4444" fontSize="13" fontWeight="bold" fontFamily="monospace" letterSpacing="2">PROJECT PREVIEW</text>
            <text x="60" y="210" fill="#7E8794" fontSize="12" fontWeight="bold" fontFamily="monospace" letterSpacing="1">STATUS: Image unavailable</text>
            
            {/* Premium center graphical fallback layout */}
            <rect x="60" y="250" width="680" height="170" rx="8" fill="#111318" stroke="#1E293B" strokeWidth="1.5" />
            
            <circle cx="400" cy="315" r="28" fill="#EF4444" fillOpacity="0.1" stroke="#EF4444" strokeWidth="1" />
            <path d="M 392,307 L 408,323 M 408,307 L 392,323" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
            
            <text x="400" y="365" fill="#F5F7FA" fontSize="14" fontWeight="bold" fontFamily="monospace" textAnchor="middle" letterSpacing="1">PROJECT PREVIEW OFFLINE</text>
            <text x="400" y="385" fill="#7E8794" fontSize="11" fontFamily="monospace" textAnchor="middle">THE BRAND SYSTEM SECURELY PRESERVED CARD DIMENSIONS</text>
          </>
        ) : (
          <>
            <text x="60" y="190" fill="#3B82F6" fontSize="13" fontWeight="bold" fontFamily="monospace" letterSpacing="1">SYS_TYPE: {category.toUpperCase()}_CONTROL</text>
            
            {/* Center diagram boxes or mockup elements */}
            <rect x="60" y="240" width="310" height="180" rx="8" fill="#111827" stroke="#1E293B" strokeWidth="1.5" />
            <rect x="80" y="260" width="120" height="15" rx="3" fill="#1F2937" />
            <circle cx="230" cy="267" r="4" fill="#10B981" />
            <circle cx="245" cy="267" r="4" fill="#F59E0B" />
            <circle cx="260" cy="267" r="4" fill="#EF4444" />
            <rect x="80" y="295" width="270" height="8" rx="2" fill="#1F2937" fillOpacity="0.6" />
            <rect x="80" y="315" width="230" height="8" rx="2" fill="#1F2937" fillOpacity="0.6" />
            <rect x="80" y="335" width="250" height="8" rx="2" fill="#1F2937" fillOpacity="0.6" />
            <rect x="80" y="365" width="80" height="24" rx="12" fill="#3B82F6" fillOpacity="0.2" stroke="#3B82F6" strokeWidth="1" />
            <text x="120" y="379" fill="#60A5FA" fontSize="9" fontWeight="bold" fontFamily="monospace" textAnchor="middle">READY</text>

            <rect x="390" y="240" width="350" height="180" rx="8" fill="#111827" stroke="#1E293B" strokeWidth="1.5" />
            {/* Grid structure inside right box */}
            <rect x="410" y="265" width="100" height="50" rx="4" fill="#0F172A" stroke="#334155" />
            <text x="460" y="295" fill="#06B6D4" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">CORE_VM</text>
            
            <rect x="525" y="265" width="100" height="50" rx="4" fill="#0F172A" stroke="#334155" />
            <text x="575" y="295" fill="#3B82F6" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">STORAGE</text>
            
            <rect x="640" y="265" width="80" height="50" rx="4" fill="#0F172A" stroke="#334155" />
            <text x="680" y="295" fill="#10B981" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">GUI</text>

            <path d="M 510,290 L 525,290 M 625,290 L 640,290" stroke="#06B6D4" strokeWidth="1.5" strokeDasharray="3 3" />

            <text x="410" y="355" fill="#64748B" fontSize="9" fontFamily="monospace">STATUS: ACTIVE // INTERACTION_ONLINE</text>
            <text x="410" y="375" fill="#64748B" fontSize="9" fontFamily="monospace">DEPLOY: PORTFOLIO_V2_PROD_STABLE</text>
            <text x="410" y="395" fill="#64748B" fontSize="9" fontFamily="monospace">INTEGRITY_CHECK: PASS_200_OK</text>
          </>
        )}
      </svg>
    );
  };

  return (
    <div className={`relative w-full h-full overflow-hidden bg-[#080b10] flex items-center justify-center ${className}`}>
      {isCustomImage ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={optimizedUrl}
            alt={title}
            onLoad={() => setIsLoading(false)}
            onError={() => {
              setImgError(true);
              setIsLoading(false);
            }}
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain object-center block"
          />
          {isLoading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#080b10] z-20">
              <div className="flex items-center space-x-3">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                </span>
                <span className="text-xs font-mono font-bold tracking-widest text-[#7E8794] uppercase animate-pulse">
                  LOADING PROJECT PREVIEW...
                </span>
              </div>
            </div>
          )}
        </>
      ) : (
        renderSVGContent(imgError)
      )}
      
      {/* Visual Overlay Grid Accent */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />
    </div>
  );
}
