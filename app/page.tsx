'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { DEFAULT_PROJECTS, Project } from '@/lib/config';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import InteractiveDemo from '@/components/InteractiveDemo';
import ProjectGrid from '@/components/ProjectGrid';
import Services from '@/components/Services';
import WhyAfsarStudio from '@/components/WhyAfsarStudio';
import TechStack from '@/components/TechStack';
import Industries from '@/components/Industries';
import Pricing from '@/components/Pricing';
import About from '@/components/About';
import Process from '@/components/Process';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import NetworkBackground from '@/components/NetworkBackground';

export default function Home() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>(DEFAULT_PROJECTS);
  const [activeSection, setActiveSection] = useState('home');

  // Load latest projects from full-stack api dynamically
  useEffect(() => {
    async function loadProjects() {
      try {
        const res = await fetch('/api/projects');
        const data = await res.json();
        if (data.success && data.projects) {
          setProjects(data.projects);
        }
      } catch (err) {
        console.warn('Fallback to local default project configuration:', err);
      }
    }
    loadProjects();
  }, []);

  // Monitor scrolling to highlight the active navbar link dynamically
  useEffect(() => {
    const sections = ['home', 'projects', 'services', 'about', 'contact'];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // Offset for navbar height
      
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSectionNavigate = (id: string) => {
    setActiveSection(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleViewCaseStudy = (id: string) => {
    router.push(`/project/${id}`);
  };

  const handleStartProjectClick = () => {
    handleSectionNavigate('contact');
  };

  const handleViewProjectsClick = () => {
    handleSectionNavigate('projects');
  };

  return (
    <div className="bg-transparent text-white min-h-screen relative flex flex-col justify-between selection:bg-cyan-500/30">
      {/* Dynamic Digital Network & Grid Architecture Background */}
      <NetworkBackground />

      {/* Dynamic Background Noise Grain Layer */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff01_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none -z-10" />

      {/* Global Navbar */}
      <Navbar activeSection={activeSection} onNavigate={handleSectionNavigate} />

      <main className="flex-grow">
        {/* Hero Section */}
        <Hero 
          onViewProjects={handleViewProjectsClick} 
          onStartProject={handleStartProjectClick} 
        />

        {/* Stats Statistics */}
        <Stats />

        {/* Interactive Demo Simulation */}
        <InteractiveDemo />

        {/* Selected Project Grid Case Studies */}
        <ProjectGrid 
          projects={projects} 
          onViewDetails={handleViewCaseStudy} 
        />

        {/* Core Digital Services */}
        <Services />

        {/* Why partner with AFSAR STUDIO */}
        <WhyAfsarStudio />

        {/* Systems tech chips */}
        <TechStack />

        {/* Target Industries */}
        <Industries />

        {/* Flexible package offerings */}
        <Pricing />

        {/* Personal/Studio Biography Introduction */}
        <About />

        {/* Delivery Process Timeline */}
        <Process />

        {/* Contact Submission Enquiry form */}
        <Contact />
      </main>

      {/* Global Footer */}
      <Footer onNavigate={handleSectionNavigate} />
    </div>
  );
}
