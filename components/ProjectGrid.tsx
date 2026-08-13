'use client';

import React, { useState, useRef } from 'react';
import { Project } from '@/lib/config';
import ProjectCard from './ProjectCard';
import { Layers, Globe, Code, Palette, Search, ChevronLeft, ChevronRight } from 'lucide-react';

interface ProjectGridProps {
  projects: Project[];
  onViewDetails: (id: string) => void;
}

type FilterCategory = 'all' | 'website' | 'software' | 'branding';

export default function ProjectGrid({ projects, onViewDetails }: ProjectGridProps) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Normalize list filtering
  const filteredProjects = projects.filter((project) => {
    // Only show published projects
    if (!project.published) return false;

    // Filter by Category
    const categoryMatches =
      activeFilter === 'all' ||
      project.category.toLowerCase().includes(activeFilter) ||
      (activeFilter === 'website' && project.category.toLowerCase() === 'website') ||
      (activeFilter === 'software' && project.category.toLowerCase() === 'software') ||
      (activeFilter === 'branding' && project.category.toLowerCase() === 'branding');

    // Filter by search query
    const searchMatches =
      searchQuery === '' ||
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.technologies.some((tech) => tech.toLowerCase().includes(searchQuery.toLowerCase()));

    return categoryMatches && searchMatches;
  });

  const filterTabs = [
    { label: 'ALL_SYSTEMS', value: 'all' as FilterCategory, icon: Layers },
    { label: 'WEBSITES', value: 'website' as FilterCategory, icon: Globe },
    { label: 'SOFTWARE', value: 'software' as FilterCategory, icon: Code },
    { label: 'BRAND_DESIGNS', value: 'branding' as FilterCategory, icon: Palette },
  ];

  // Calculate scroll progress for the swipe container
  const handleScroll = () => {
    const container = scrollRef.current;
    if (container) {
      const { scrollLeft, scrollWidth, clientWidth } = container;
      const maxScroll = scrollWidth - clientWidth;
      if (maxScroll > 0) {
        setScrollProgress((scrollLeft / maxScroll) * 100);
      } else {
        setScrollProgress(0);
      }
    }
  };

  // Programmatically scroll the horizontal list
  const scrollList = (direction: 'left' | 'right') => {
    const container = scrollRef.current;
    if (container) {
      const scrollAmount = container.clientWidth * 0.75;
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="projects" className="py-8 md:py-10 lg:py-12 bg-transparent relative border-b border-white/5">
      <div className="w-full max-w-7xl mx-auto px-6 space-y-6 md:space-y-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl text-left">
            <div className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
              02 / SELECTED SYSTEMS
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-mono tracking-tight text-[#F5F7FA] leading-tight uppercase">
              Selected Systems.
            </h2>
            <p className="text-sm sm:text-base text-[#7E8794]">
              A curated collection of professional websites, custom business software, and modern digital identities created for businesses and brands.
            </p>
          </div>

          {/* Real-time search bar */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7E8794]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="FILTER_SYSTEM_INDEX..."
              className="w-full pl-10 pr-4 py-3 rounded bg-[#0E1217] border border-white/5 focus:border-cyan-500/40 text-xs text-[#F5F7FA] font-mono placeholder-gray-700 outline-none transition-all"
            />
          </div>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-white/5 pb-4">
          {filterTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeFilter === tab.value;
            return (
              <button
                key={tab.value}
                onClick={() => {
                  setActiveFilter(tab.value);
                  // Reset scroll progress when switching filters
                  if (scrollRef.current) {
                    scrollRef.current.scrollLeft = 0;
                    setScrollProgress(0);
                  }
                }}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded font-mono text-xs tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? 'bg-cyan-400 text-black font-bold shadow-[0_0_12px_rgba(6,182,212,0.15)]'
                    : 'bg-transparent text-[#7E8794] hover:text-[#F5F7FA] hover:bg-[#0E1217]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Swipe helper instructions for Mobile/Tablet viewports */}
        {filteredProjects.length > 0 && (
          <div className="lg:hidden flex items-center justify-between bg-cyan-950/20 border border-cyan-500/10 rounded-xl px-4 py-3.5 select-none">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
              </span>
              <span className="text-[11px] font-mono tracking-wider text-cyan-400">
                SWIPE_TO_SCROLL_INDEX ({filteredProjects.length}_SYSTEMS)
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => scrollList('left')}
                className="w-7 h-7 flex items-center justify-center rounded-lg bg-black/40 border border-white/10 text-cyan-400 hover:bg-cyan-500/20 active:scale-95 transition-all"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-[10px] font-mono text-gray-500 select-none">SWIPE</span>
              <button 
                onClick={() => scrollList('right')}
                className="w-7 h-7 flex items-center justify-center rounded-lg bg-black/40 border border-white/10 text-cyan-400 hover:bg-cyan-500/20 active:scale-95 transition-all"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Grid Display */}
        {filteredProjects.length > 0 ? (
          <div className="relative">
            {/* Horizontal Scroll wrapper for Tablet/Mobile; Standard Grid for Desktop */}
            <div 
              ref={scrollRef}
              onScroll={handleScroll}
              className="max-lg:flex max-lg:overflow-x-auto max-lg:pb-4 max-lg:snap-x max-lg:snap-mandatory max-lg:gap-6 lg:grid lg:grid-cols-3 lg:gap-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] scroll-smooth select-none"
            >
              {filteredProjects.map((project) => (
                <div 
                  key={project.id} 
                  className="h-full max-lg:min-w-[280px] max-lg:w-[82vw] max-lg:max-w-[370px] max-lg:snap-center flex-shrink-0"
                >
                  <ProjectCard project={project} onViewDetails={onViewDetails} />
                </div>
              ))}
            </div>

            {/* Custom Interactive Scroll Progress Indicator on Mobile/Tablet */}
            <div className="lg:hidden flex flex-col items-center gap-2 mt-4 select-none">
              <div className="h-1.5 w-32 bg-gray-950 border border-white/5 rounded-full overflow-hidden relative">
                <div 
                  className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-150"
                  style={{ width: `${Math.max(15, scrollProgress)}%` }}
                />
              </div>
              <span className="text-[9px] font-mono text-[#7E8794] tracking-widest uppercase">
                {scrollProgress > 95 ? 'SYSTEM_INDEX_COMPLETED' : `SYSTEM_INDEX_SCROLL_BAR: ${Math.round(scrollProgress)}%`}
              </span>
            </div>
          </div>
        ) : (
          <div className="text-center py-20 bg-[#0E1217] border border-white/5 rounded space-y-4">
            <span className="text-2xl font-mono text-cyan-400">?</span>
            <h3 className="text-sm font-mono font-bold tracking-widest text-[#F5F7FA] uppercase">NO SYSTEMS INDEXED</h3>
            <p className="text-xs text-[#7E8794] max-w-sm mx-auto">
              We couldn&apos;t locate any systems matching &quot;{searchQuery}&quot; under the selected filter categories. Try search resetting.
            </p>
            <button
              onClick={() => {
                setActiveFilter('all');
                setSearchQuery('');
              }}
              className="px-4 py-2.5 font-mono text-xs tracking-widest uppercase text-black bg-cyan-400 hover:bg-cyan-300 rounded font-bold transition-all cursor-pointer"
            >
              RESET_INDEX_FILTERS
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
