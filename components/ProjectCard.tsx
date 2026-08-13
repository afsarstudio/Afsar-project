'use client';

import React, { useState, useEffect } from 'react';
import { ArrowRight, Globe, Code2 } from 'lucide-react';
import { Project } from '@/lib/config';
import ProjectImage from './ProjectImage';

interface ProjectCardProps {
  project: Project;
  onViewDetails: (id: string) => void;
}

export default function ProjectCard({ project, onViewDetails }: ProjectCardProps) {
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => setShowToast(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  const handleCardClick = (e: React.MouseEvent) => {
    // Prevent trigger if clicking the case study button
    const target = e.target as HTMLElement;
    if (target.closest('.view-case-study-btn')) {
      return;
    }

    if (project.liveUrl) {
      window.open(project.liveUrl, "_blank", "noopener,noreferrer");
    } else {
      setShowToast(true);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const target = e.target as HTMLElement;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (target.closest('.view-case-study-btn')) {
        onViewDetails(project.id);
      } else if (project.liveUrl) {
        window.open(project.liveUrl, "_blank", "noopener,noreferrer");
      } else {
        setShowToast(true);
      }
    }
  };

  return (
    <div
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      className="group relative flex flex-col justify-between h-full bg-[#111318] hover:bg-[#141820] border border-gray-800/60 hover:border-cyan-500/30 rounded-2xl overflow-hidden shadow-lg hover:shadow-[0_12px_24px_-10px_rgba(6,182,212,0.15)] transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/50 transform hover:-translate-y-1"
      id={`project-card-${project.id}`}
      aria-label={`${project.title} - Click to open live project`}
    >
      {/* Upper Section */}
      <div>
        {/* Project Thumbnail with Zoom Hover */}
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-gray-900 bg-gray-950">
          <ProjectImage
            projectId={project.id}
            title={project.title}
            type="thumbnail"
            imageUrl={project.thumbnail}
            category={project.category}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          
          {/* Category Floating Badge */}
          <div className="absolute top-4 left-4 z-10 flex items-center space-x-2">
            <span className="px-2.5 py-1 text-[10px] font-bold tracking-wider text-white bg-black/75 backdrop-blur-md rounded-full border border-gray-800 uppercase">
              {project.category}
            </span>
            <span className={`px-2.5 py-1 text-[10px] font-bold tracking-wider rounded-full border flex items-center gap-1.5 transition-all duration-1000 ${
              project.status === 'LIVE'
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_12px_rgba(16,185,129,0.2)]'
                : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
            }`}>
              {project.status === 'LIVE' && (
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                </span>
              )}
              {project.status}
            </span>
          </div>

          {/* Quick Icon (Floating Live Site Indicator) */}
          <div 
            onClick={(e) => {
              e.stopPropagation();
              if (project.liveUrl) {
                window.open(project.liveUrl, "_blank", "noopener,noreferrer");
              } else {
                setShowToast(true);
              }
            }}
            className="absolute bottom-3 right-3 z-10 w-8 h-8 flex items-center justify-center rounded-lg bg-black/75 backdrop-blur-sm border border-gray-800 text-gray-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all shadow-md hover:scale-105"
            title="Open Live Website"
          >
            {project.category.toLowerCase().includes('software') ? (
              <Code2 className="w-4 h-4" />
            ) : (
              <Globe className="w-4 h-4" />
            )}
          </div>
        </div>

        {/* Content Details */}
        <div className="p-5 sm:p-6 space-y-3">
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
              {project.title}
            </h3>
            <p className="text-xs text-[#7E8794] font-medium uppercase tracking-wider">
              {project.category}
            </p>
          </div>

          <p className="text-sm text-gray-400 leading-relaxed font-normal line-clamp-3">
            {project.description}
          </p>
        </div>
      </div>

      {/* Footer & Technologies */}
      <div className="p-5 sm:p-6 pt-0 space-y-4">
        {/* Tech Badges */}
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 3).map((tech, index) => (
            <span
              key={index}
              className="text-[10px] font-mono text-[#7E8794] bg-[#0E1217] px-2.5 py-1 rounded-md border border-white/5"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="text-[9px] font-mono text-gray-600 bg-[#0E1217]/50 px-2.5 py-1 rounded-md border border-white/5">
              +{project.technologies.length - 3}
            </span>
          )}
        </div>

        {/* Action Button - View Case Study */}
        <div className="h-px bg-white/5 w-full" />
        <button
          onClick={(e) => {
            e.stopPropagation();
            onViewDetails(project.id);
          }}
          className="view-case-study-btn w-full flex items-center justify-between text-xs font-mono font-bold text-[#7E8794] hover:text-cyan-400 focus-visible:text-cyan-400 focus-visible:outline-none transition-colors pt-1 cursor-pointer"
          tabIndex={0}
          aria-label={`View Case Study details for ${project.title}`}
        >
          <span>VIEW_CASE_STUDY //</span>
          <div className="w-7 h-7 rounded-full bg-[#0E1217] border border-white/5 group-hover:bg-cyan-500/10 group-hover:border-cyan-400/30 flex items-center justify-center text-gray-500 group-hover:text-cyan-400 transition-all transform group-hover:translate-x-1 duration-200">
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </button>
      </div>

      {/* Elegant Technical Floating Notification Toast */}
      {showToast && (
        <div className="absolute inset-x-4 top-4 z-50 p-3 rounded-lg bg-black/90 border border-cyan-500/30 shadow-xl flex items-center gap-2 text-xs font-mono text-cyan-400 animate-in fade-in slide-in-from-top-2 duration-300">
          <Globe className="w-3.5 h-3.5 animate-spin" />
          <span>Live project link not available yet.</span>
        </div>
      )}
    </div>
  );
}
