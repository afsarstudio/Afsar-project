'use client';

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle, 
  MessageSquare, Globe, Cpu, Sparkles, Layers,
  ChevronLeft, ChevronRight, X, ZoomIn, Target
} from 'lucide-react';
import { Project, STUDIO_CONFIG } from '@/lib/config';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProjectImage from '@/components/ProjectImage';
import NetworkBackground from '@/components/NetworkBackground';

export default function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const resolvedParams = use(params);
  const projectId = resolvedParams.id;

  const [project, setProject] = useState<Project | null>(null);
  const [projectsList, setProjectsList] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeScreenshot, setActiveScreenshot] = useState<number>(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Load project details dynamically
  useEffect(() => {
    async function fetchProjectData() {
      try {
        const res = await fetch('/api/projects');
        const data = await res.json();
        if (data.success && data.projects) {
          setProjectsList(data.projects);
          const found = data.projects.find((p: Project) => p.id === projectId);
          if (found) {
            setProject(found);
          }
        }
      } catch (err) {
        console.error('Failed to load project details', err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchProjectData();
  }, [projectId]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-transparent text-white flex items-center justify-center relative">
        <NetworkBackground />
        <div className="space-y-4 text-center z-10">
          <div className="w-10 h-10 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mx-auto" />
          <p className="text-sm text-gray-500 font-medium">Loading case study details...</p>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-transparent text-white flex flex-col justify-between relative">
        <NetworkBackground />
        <Navbar isAdminPage={true} />
        <div className="max-w-md mx-auto px-6 text-center space-y-6 py-40 z-10">
          <span className="text-5xl">⚠️</span>
          <h2 className="text-2xl font-bold">Case Study Not Found</h2>
          <p className="text-sm text-gray-400">
            We couldn&apos;t locate a portfolio project matching &quot;{projectId}&quot;. It may have been unpublished or removed by the administrator.
          </p>
          <Link
            href="/"
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return Home</span>
          </Link>
        </div>
        <Footer isAdminPage={true} />
      </div>
    );
  }

  // Find index for cycling navigation
  const currentIndex = projectsList.findIndex(p => p.id === project.id);
  const prevProject = currentIndex > 0 ? projectsList[currentIndex - 1] : null;
  const nextProject = currentIndex < projectsList.length - 1 ? projectsList[currentIndex + 1] : null;

  const whatsappUrl = `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(`Hi Afsar, I am interested in building a project similar to ${project.title}. Let's discuss!`)}`;

  const mockScreenshots = [0, 1, 2]; // Match standard indices in ProjectImage

  return (
    <div className="min-h-screen bg-transparent text-white flex flex-col justify-between selection:bg-blue-600/30">
      <NetworkBackground />
      <Navbar isAdminPage={true} />

      <main className="flex-grow pt-24">
        {/* Back navigation thread */}
        <div className="w-full max-w-7xl mx-auto px-6 pt-8">
          <Link
            href="/#projects"
            className="inline-flex items-center space-x-2 text-xs font-bold text-gray-400 hover:text-blue-400 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to selected work</span>
          </Link>
        </div>

        {/* Project Detail Hero */}
        <section className="w-full max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="flex items-center space-x-3">
              <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-bold tracking-wider uppercase">
                {project.category}
              </span>
              <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider border inline-flex items-center gap-1.5 transition-all duration-1000 ${
                project.status === 'LIVE'
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_12px_rgba(16,185,129,0.2)] animate-pulse'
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

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none text-white">
              {project.title}
            </h1>

            <p className="text-base sm:text-lg text-gray-300 leading-relaxed font-normal">
              {project.description}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center text-xs font-bold tracking-wide text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 px-6 py-3 rounded-xl transition-all shadow-md shadow-blue-500/10"
              >
                <Globe className="w-4 h-4 mr-2" />
                <span>Visit Live Website</span>
                <ArrowUpRight className="w-3.5 h-3.5 ml-1.5" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center text-xs font-bold tracking-wide text-gray-300 bg-[#111318] border border-gray-800 hover:border-gray-700 hover:bg-[#181B22] px-6 py-3 rounded-xl transition-all"
              >
                <MessageSquare className="w-4 h-4 mr-2 text-emerald-500" />
                <span>Enquire Similarity</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-gray-800/80 bg-gray-950 aspect-[16/10] shadow-2xl relative group">
            <ProjectImage
              projectId={project.id}
              title={project.title}
              type="thumbnail"
              imageUrl={project.thumbnail}
              category={project.category}
              className="w-full h-full object-contain"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
          </div>
        </section>

        {/* About the Project Overview */}
        <section className="bg-[#0D0F13] py-20 border-y border-gray-900/40">
          <div className="w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Context Left */}
            <div className="lg:col-span-4 space-y-6 text-left">
              <h3 className="text-xl font-bold text-white tracking-tight border-b border-gray-800 pb-3">
                Project Summary
              </h3>
              
              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Client Category</h4>
                  <p className="text-sm font-semibold text-white mt-1">{project.category} / Business Operations</p>
                </div>
                
                <div>
                  <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Development Status</h4>
                  <p className="text-sm font-semibold text-emerald-400 mt-1 flex items-center">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse mr-2" />
                    Fully Configured ({project.status})
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Engineering Focus</h4>
                  <p className="text-sm font-semibold text-white mt-1">Speed, Clean UX, Local Indexing</p>
                </div>
              </div>
            </div>

            {/* Content Details Right */}
            <div className="lg:col-span-8 space-y-8 text-left">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white">About the Project</h3>
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal">
                  {project.longDescription}
                </p>
              </div>

              {/* Design & Engineering Philosophy Fallbacks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-gray-900/60">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-blue-400 font-bold text-sm">
                    <Target className="w-4 h-4" />
                    <span>The Objective</span>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Develop a robust digital application that resolves client-specific operational pain points while matching modern display typography requirements.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-violet-400 font-bold text-sm">
                    <Cpu className="w-4 h-4" />
                    <span>The Technical Path</span>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Constructed using vanilla custom modules on React, fully optimizing assets and code blocks to load under 0.8 seconds on 3G cellular signals.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature grids & What I Built */}
        <section className="py-20 w-full max-w-7xl mx-auto px-6 space-y-12">
          <div className="space-y-3 max-w-2xl text-left">
            <h3 className="text-2xl font-bold text-white">What I Built</h3>
            <p className="text-sm text-gray-400">
              Core tailored functional features engineered and optimized specifically to fit the business requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {project.features.map((feat, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-[#111318] border border-gray-800/60 flex items-start space-x-3 text-left"
              >
                <div className="p-1.5 bg-blue-600/10 text-blue-400 rounded-md mt-0.5 flex-shrink-0">
                  <CheckCircle className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{feat}</h4>
                  <p className="text-xs text-gray-400 mt-1">Engineered to support seamless operations and visual scalability.</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technology Badges Section */}
        <section className="bg-[#0D0F13] py-12 border-y border-gray-900/40">
          <div className="w-full max-w-7xl mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-6 text-left">
            <div className="space-y-1.5 max-w-sm">
              <h4 className="text-base font-bold text-white">Integrated Technology Stack</h4>
              <p className="text-xs text-gray-400">Only verified high-performing frameworks and services used.</p>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="px-4 py-2 text-xs font-bold text-gray-300 bg-[#111318] border border-gray-800/80 rounded-xl"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Screen/Mockups Gallery with Slide and Lightbox */}
        <section className="py-24 w-full max-w-7xl mx-auto px-6 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-left">
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-white">Project Presentation</h3>
              <p className="text-sm text-gray-400">
                Explore individual pages and layouts. Click any interface mockup to inspect it closely in high resolution.
              </p>
            </div>

            {/* Slider navigation */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setActiveScreenshot((prev) => (prev > 0 ? prev - 1 : mockScreenshots.length - 1))}
                className="w-10 h-10 rounded-lg bg-[#111318] border border-gray-800 flex items-center justify-center text-gray-400 hover:text-white transition-all"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-xs font-mono text-gray-500">
                {activeScreenshot + 1} / {mockScreenshots.length}
              </span>
              <button
                onClick={() => setActiveScreenshot((prev) => (prev < mockScreenshots.length - 1 ? prev + 1 : 0))}
                className="w-10 h-10 rounded-lg bg-[#111318] border border-gray-800 flex items-center justify-center text-gray-400 hover:text-white transition-all"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Active Screenshot Display Frame */}
          <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-gray-800/80 bg-gray-950 shadow-2xl">
            <ProjectImage
              projectId={project.id}
              title={project.title}
              type="screenshot"
              screenshotIndex={activeScreenshot}
              imageUrl={project.screenshots?.[activeScreenshot] || ''}
              category={project.category}
              className="w-full h-full object-contain"
            />
            
            {/* Hover Trigger overlay */}
            <div
              onClick={() => setLightboxIndex(activeScreenshot)}
              className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center cursor-zoom-in group"
            >
              <div className="px-4 py-2 rounded-xl bg-black/80 backdrop-blur-md border border-gray-800 text-xs font-bold text-white flex items-center space-x-2 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                <ZoomIn className="w-4 h-4 text-blue-400" />
                <span>Inspect High-Res View</span>
              </div>
            </div>
          </div>

          {/* Interactive Thumbnails List */}
          <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-4">
            {mockScreenshots.map((idx) => (
              <button
                key={idx}
                onClick={() => setActiveScreenshot(idx)}
                className={`relative aspect-[16/10] rounded-xl overflow-hidden border-2 bg-gray-950 transition-all ${
                  activeScreenshot === idx ? 'border-blue-500 scale-[0.98]' : 'border-gray-800/60 hover:border-gray-700'
                }`}
              >
                <ProjectImage
                  projectId={project.id}
                  title={project.title}
                  type="screenshot"
                  screenshotIndex={idx}
                  imageUrl={project.screenshots?.[idx] || ''}
                  category={project.category}
                  className="w-full h-full object-contain"
                />
              </button>
            ))}
          </div>
        </section>

        {/* Project Outcome Impact Card */}
        <section className="bg-[#111318] border border-gray-800/80 rounded-2xl w-full max-w-7xl mx-auto px-6 sm:px-10 py-10 my-12 text-left grid grid-cols-1 md:grid-cols-12 gap-8 items-center shadow-lg">
          <div className="md:col-span-8 space-y-4">
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold tracking-wider text-emerald-400 uppercase bg-[#10B981]/10 px-2.5 py-0.5 rounded">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Project Outcome</span>
            </div>
            <h3 className="text-2xl font-bold text-white">Proven Business Achievement</h3>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
              {project.outcome}
            </p>
          </div>
          <div className="md:col-span-4 p-6 rounded-xl bg-[#08090C] border border-gray-800 text-center space-y-1">
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">METRIC IMPACT</p>
            <p className="text-4xl font-extrabold text-blue-400">100%</p>
            <p className="text-xs text-gray-400 font-medium pt-1">Auditable Production Code</p>
          </div>
        </section>

        {/* Prev / Next Navigation buttons */}
        <section className="border-t border-gray-900/60 py-12 w-full max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div>
            {prevProject ? (
              <button
                onClick={() => router.push(`/project/${prevProject.id}`)}
                className="group flex flex-col items-start space-y-1 text-left"
              >
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest flex items-center">
                  <ArrowLeft className="w-3.5 h-3.5 mr-1" />
                  PREVIOUS
                </span>
                <span className="text-sm font-bold text-gray-300 group-hover:text-blue-400 transition-colors">
                  {prevProject.title}
                </span>
              </button>
            ) : (
              <span className="text-xs text-gray-600 font-medium">Beginning of collection</span>
            )}
          </div>

          <div className="h-10 w-px bg-gray-900" />

          <div>
            {nextProject ? (
              <button
                onClick={() => router.push(`/project/${nextProject.id}`)}
                className="group flex flex-col items-end space-y-1 text-right"
              >
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest flex items-center">
                  NEXT
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </span>
                <span className="text-sm font-bold text-gray-300 group-hover:text-blue-400 transition-colors">
                  {nextProject.title}
                </span>
              </button>
            ) : (
              <span className="text-xs text-gray-600 font-medium">End of collection</span>
            )}
          </div>
        </section>

        {/* Need Something Similar CTA section */}
        <section className="bg-[#0D0F13] py-24 border-t border-gray-900/40 text-center">
          <div className="max-w-2xl mx-auto px-6 space-y-6">
            <span className="text-4xl">💼</span>
            <h3 className="text-3xl font-extrabold tracking-tight text-white">Need Something Similar?</h3>
            <p className="text-sm sm:text-base text-gray-400 max-w-md mx-auto leading-relaxed">
              Let&apos;s build a secure digital solution tailored exactly around your operations. Reach out now for a friendly estimate.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <a
                href={`https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(`Hi Afsar, I saw your case study for ${project.title} and would like to build a project with you.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 transition-all shadow-lg"
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                <span>WhatsApp Me</span>
              </a>
              
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-3.5 rounded-xl text-sm font-bold text-gray-300 bg-[#111318] border border-gray-800 hover:border-gray-700 hover:text-white transition-all"
              >
                <span>Submit Inquiry</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4">
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 p-2 rounded-full bg-gray-900 border border-gray-800 text-gray-400 hover:text-white transition-all"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={() => setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : mockScreenshots.length - 1))}
            className="absolute left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-gray-900/60 border border-gray-800 text-gray-400 hover:text-white transition-all"
            aria-label="Previous screenshot"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="max-w-5xl w-full aspect-[16/10] rounded-2xl overflow-hidden border border-gray-800 bg-gray-950">
            <ProjectImage
              projectId={project.id}
              title={project.title}
              type="screenshot"
              screenshotIndex={lightboxIndex}
              imageUrl={project.screenshots?.[lightboxIndex] || ''}
              category={project.category}
              className="w-full h-full object-contain"
            />
          </div>

          <button
            onClick={() => setLightboxIndex((prev) => (prev !== null && prev < mockScreenshots.length - 1 ? prev + 1 : 0))}
            className="absolute right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-gray-900/60 border border-gray-800 text-gray-400 hover:text-white transition-all"
            aria-label="Next screenshot"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}

      <Footer isAdminPage={true} />
    </div>
  );
}
