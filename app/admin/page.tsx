'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Plus, Edit, Trash2, Check, RefreshCw, Layers, Eye, 
  EyeOff, Sparkles, Inbox, AlertCircle, ArrowLeft
} from 'lucide-react';
import { Project, Enquiry, STUDIO_CONFIG } from '@/lib/config';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import NetworkBackground from '@/components/NetworkBackground';

export default function AdminDashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [activeTab, setActiveTab] = useState<'projects' | 'enquiries'>('projects');
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Form states for creating/editing projects
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<'add' | 'edit'>('add');
  const [editingId, setEditingId] = useState('');
  const [formState, setFormState] = useState({
    title: '',
    category: 'Website',
    systemType: 'WEBSITE_DEV',
    shortDescription: '',
    description: '',
    fullDescription: '',
    longDescription: '',
    status: 'LIVE',
    technologies: '',
    features: '',
    liveUrl: '',
    outcome: '',
    thumbnail: '',
    screenshots: '',
    featured: false,
  });

  // Fetch projects and enquiries
  useEffect(() => {
    let active = true;
    const loadData = async () => {
      try {
        const projRes = await fetch('/api/projects');
        const projData = await projRes.json();
        if (active && projData.success) {
          setProjects(projData.projects);
        }

        const enqRes = await fetch('/api/enquiries');
        const enqData = await enqRes.json();
        if (active && enqData.success) {
          setEnquiries(enqData.enquiries);
        }
      } catch (err) {
        if (active) setErrorMsg('Failed to connect to full-stack API. Please make sure the server is responsive.');
      } finally {
        if (active) setIsLoading(false);
      }
    };
    loadData();
    return () => {
      active = false;
    };
  }, []);

  const showFeedback = (type: 'success' | 'error', msg: string) => {
    if (type === 'success') {
      setSuccessMsg(msg);
      setTimeout(() => setSuccessMsg(''), 4000);
    } else {
      setErrorMsg(msg);
      setTimeout(() => setErrorMsg(''), 4000);
    }
  };

  const handleCloseForm = (discard = false) => {
    setIsFormOpen(false);
    if (typeof window !== 'undefined') {
      localStorage.setItem('afsar_studio_add_project_form_open', 'false');
      if (discard && formMode === 'add') {
        localStorage.removeItem('afsar_studio_add_project_draft');
        showFeedback('success', 'Project draft discarded.');
      }
    }
  };

  // Auto-save draft and open-state to localStorage
  useEffect(() => {
    if (typeof window !== 'undefined' && formMode === 'add') {
      if (isFormOpen) {
        localStorage.setItem('afsar_studio_add_project_form_open', 'true');
        const isDefaultState = 
          formState.title === '' &&
          formState.shortDescription === '' &&
          formState.fullDescription === '' &&
          formState.thumbnail === '' &&
          formState.screenshots === '';
        
        if (!isDefaultState) {
          localStorage.setItem('afsar_studio_add_project_draft', JSON.stringify(formState));
        }
      } else {
        localStorage.setItem('afsar_studio_add_project_form_open', 'false');
      }
    }
  }, [formState, formMode, isFormOpen]);

  // Restore draft and auto-open on initial mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isFormOpenSaved = localStorage.getItem('afsar_studio_add_project_form_open');
      const savedDraft = localStorage.getItem('afsar_studio_add_project_draft');
      if (isFormOpenSaved === 'true' && savedDraft) {
        try {
          const parsed = JSON.parse(savedDraft);
          if (parsed && (parsed.title || parsed.shortDescription || parsed.fullDescription)) {
            setTimeout(() => {
              setFormState(parsed);
              setFormMode('add');
              setIsFormOpen(true);
              showFeedback('success', 'Restored draft of project you were editing before refresh.');
            }, 50);
          }
        } catch (e) {
          console.error("Failed to restore draft automatically", e);
        }
      }
    }
  }, []);

  const handleTogglePublish = async (id: string) => {
    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'toggle-publish', id }),
      });
      const data = await res.json();
      if (data.success) {
        setProjects(data.projects);
        showFeedback('success', 'Project visibility toggled successfully.');
      }
    } catch (err) {
      showFeedback('error', 'Failed to toggle visibility.');
    }
  };

  const handleToggleFeatured = async (id: string) => {
    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'toggle-featured', id }),
      });
      const data = await res.json();
      if (data.success) {
        setProjects(data.projects);
        showFeedback('success', 'Project featured status toggled successfully.');
      }
    } catch (err) {
      showFeedback('error', 'Failed to toggle featured status.');
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm('Are you absolutely sure you want to delete this project? This is irreversible.')) return;
    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'delete', id }),
      });
      const data = await res.json();
      if (data.success) {
        setProjects(data.projects);
        showFeedback('success', 'Project deleted successfully.');
      }
    } catch (err) {
      showFeedback('error', 'Failed to delete project.');
    }
  };

  const handleResetData = async () => {
    if (!confirm('Are you sure you want to reset all data back to the default 6 premium showcase projects?')) return;
    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'reset' }),
      });
      const data = await res.json();
      if (data.success) {
        setProjects(data.projects);
        showFeedback('success', 'Portfolio data reset to default successfully.');
      }
    } catch (err) {
      showFeedback('error', 'Failed to reset data.');
    }
  };

  const handleOpenAddForm = () => {
    setFormMode('add');
    setEditingId('');
    
    let initialForm = {
      title: '',
      category: 'Website',
      systemType: 'WEBSITE_DEV',
      shortDescription: '',
      description: '',
      fullDescription: '',
      longDescription: '',
      status: 'LIVE',
      technologies: 'React, Next.js, Tailwind CSS',
      features: 'Responsive Website, Modern UI, Mobile Optimization',
      liveUrl: 'https://demo.afsar.studio',
      outcome: 'Successfully launched a modern high-performance digital asset, leading to increased visitor interactions.',
      thumbnail: '',
      screenshots: '',
      featured: false,
    };

    if (typeof window !== 'undefined') {
      const savedDraft = localStorage.getItem('afsar_studio_add_project_draft');
      if (savedDraft) {
        try {
          const parsed = JSON.parse(savedDraft);
          if (parsed && (parsed.title || parsed.shortDescription || parsed.fullDescription)) {
            initialForm = parsed;
            showFeedback('success', 'Loaded your previously saved project draft.');
          }
        } catch (e) {
          console.error("Failed to parse draft", e);
        }
      }
    }

    setFormState(initialForm);
    setIsFormOpen(true);
  };

  const handleOpenEditForm = (project: Project) => {
    setFormMode('edit');
    setEditingId(project.id);
    setFormState({
      title: project.title,
      category: project.category,
      systemType: project.systemType || 'WEBSITE_DEV',
      shortDescription: project.shortDescription || project.description || '',
      description: project.description || '',
      fullDescription: project.fullDescription || project.longDescription || '',
      longDescription: project.longDescription || '',
      status: project.status,
      technologies: project.technologies.join(', '),
      features: project.features.join(', '),
      liveUrl: project.liveUrl,
      outcome: project.outcome,
      thumbnail: (project.thumbnail && !project.thumbnail.includes('-thumb') && !project.thumbnail.startsWith('custom-')) ? project.thumbnail : '',
      screenshots: (project.screenshots || []).filter(s => !s.startsWith('custom-screen') && !s.includes('-screen')).join(', '),
      featured: project.featured || false,
    });
    setIsFormOpen(true);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.title || (!formState.shortDescription && !formState.description) || (!formState.fullDescription && !formState.longDescription)) {
      showFeedback('error', 'Please fill in all required fields.');
      return;
    }

    const shortDesc = formState.shortDescription || formState.description;
    const fullDesc = formState.fullDescription || formState.longDescription;

    const processedScreenshots = formState.screenshots.split(',').map(s => s.trim()).filter(Boolean);

    // Process inputs
    const projectPayload = {
      title: formState.title,
      category: formState.category,
      systemType: formState.systemType,
      shortDescription: shortDesc,
      description: shortDesc,
      fullDescription: fullDesc,
      longDescription: fullDesc,
      status: formState.status,
      technologies: formState.technologies.split(',').map(s => s.trim()).filter(Boolean),
      features: formState.features.split(',').map(s => s.trim()).filter(Boolean),
      liveUrl: formState.liveUrl,
      outcome: formState.outcome,
      thumbnail: formState.thumbnail.trim() || 'custom-thumb',
      screenshots: processedScreenshots.length > 0 ? processedScreenshots : ['custom-screen1', 'custom-screen2', 'custom-screen3'],
      featured: formState.featured,
    };

    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: formMode,
          id: editingId,
          project: projectPayload,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setProjects(data.projects);
        setIsFormOpen(false);
        if (formMode === 'add' && typeof window !== 'undefined') {
          localStorage.removeItem('afsar_studio_add_project_draft');
          localStorage.setItem('afsar_studio_add_project_form_open', 'false');
        }
        showFeedback('success', `Project successfully ${formMode === 'add' ? 'created' : 'updated'}.`);
      } else {
        showFeedback('error', data.error || 'Failed to submit form data.');
      }
    } catch (err) {
      showFeedback('error', 'Server error. Failed to save project.');
    }
  };

  // Stats Counters & Growth Rate Calculation
  const countTotal = projects.length;
  const countLive = projects.filter(p => p.status === 'LIVE' && p.published).length;
  const countConcepts = projects.filter(p => p.status === 'CONCEPT' && p.published).length;
  const countInProgress = projects.filter(p => p.status === 'IN PROGRESS' || !p.published).length;

  const getGrowthRate = () => {
    if (projects.length === 0) return 0;
    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    
    const countPrev = projects.filter(p => {
      const cDate = p.createdAt ? new Date(p.createdAt) : new Date(0);
      return cDate <= thirtyDaysAgo;
    }).length;

    if (countPrev === 0) {
      return projects.length > 0 ? 100 : 0;
    }
    return ((projects.length - countPrev) / countPrev) * 100;
  };

  const growthRate = getGrowthRate();

  return (
    <div className="min-h-screen bg-transparent text-white flex flex-col justify-between selection:bg-blue-600/30">
      <NetworkBackground />
      <Navbar isAdminPage={true} />

      <main className="flex-grow pt-28 pb-16 px-6">
        <div className="w-full max-w-7xl mx-auto space-y-10">
          
          {/* Back thread & Admin welcome row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
            <div className="space-y-1">
              <Link
                href="/"
                className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#7E8794] hover:text-white transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to live portfolio</span>
              </Link>
              <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
                <span>Studio Workspace</span>
                <span className="text-xs px-2 py-0.5 rounded bg-blue-600/15 border border-blue-500/20 text-blue-400 font-mono">ADMIN</span>
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleResetData}
                className="inline-flex items-center space-x-1.5 text-xs font-semibold text-gray-400 border border-gray-800 hover:border-gray-700 px-3.5 py-2 rounded-xl transition-all hover:text-white bg-[#111318]"
                title="Reset list of projects back to default portfolio content"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset Default</span>
              </button>

              <button
                onClick={handleOpenAddForm}
                className="inline-flex items-center space-x-1.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 px-4 py-2.5 rounded-xl transition-all shadow-md shadow-blue-500/10 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Project</span>
              </button>
            </div>
          </div>

          {/* Feedback banners */}
          {successMsg && (
            <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400 rounded-xl flex items-center space-x-2 text-left">
              <Check className="w-4 h-4 flex-shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {errorMsg && (
            <div className="p-4 bg-rose-500/10 border border-rose-500/20 text-xs text-rose-400 rounded-xl flex items-center space-x-2 text-left">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Metrics Overview Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-[#111318] border border-gray-800/60 text-left space-y-1 relative overflow-hidden group">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Total Projects</p>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-bold ${
                  growthRate >= 0 
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/15' 
                    : 'bg-rose-500/10 text-rose-400 border border-rose-500/15'
                }`}>
                  {growthRate >= 0 ? '+' : ''}{growthRate.toFixed(1)}% MoM
                </span>
              </div>
              <p className="text-3xl font-extrabold text-white">{countTotal}</p>
              <p className="text-[11px] text-gray-400">Total listed database elements</p>
            </div>

            <div className="p-6 rounded-2xl bg-[#111318] border border-gray-800/60 text-left space-y-1">
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Live Projects</p>
              <p className="text-3xl font-extrabold text-emerald-400">{countLive}</p>
              <p className="text-[11px] text-gray-400">Published live clients</p>
            </div>

            <div className="p-6 rounded-2xl bg-[#111318] border border-gray-800/60 text-left space-y-1">
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Concept Projects</p>
              <p className="text-3xl font-extrabold text-indigo-400">{countConcepts}</p>
              <p className="text-[11px] text-gray-400">Design proposals/blueprints</p>
            </div>

            <div className="p-6 rounded-2xl bg-[#111318] border border-gray-800/60 text-left space-y-1">
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">In Progress / Draft</p>
              <p className="text-3xl font-extrabold text-amber-400">{countInProgress}</p>
              <p className="text-[11px] text-gray-400">Development drafts/archives</p>
            </div>
          </div>

          {/* Navigation Tabs (Projects vs Submitted Enquiries) */}
          <div className="border-b border-gray-900/60 flex items-center space-x-2">
            <button
              onClick={() => setActiveTab('projects')}
              className={`px-4 py-3 text-sm font-bold tracking-wide border-b-2 transition-all flex items-center space-x-2 cursor-pointer ${
                activeTab === 'projects'
                  ? 'border-blue-500 text-white'
                  : 'border-transparent text-gray-500 hover:text-gray-300'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Project Management ({projects.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('enquiries')}
              className={`px-4 py-3 text-sm font-bold tracking-wide border-b-2 transition-all flex items-center space-x-2 cursor-pointer ${
                activeTab === 'enquiries'
                  ? 'border-blue-500 text-white'
                  : 'border-transparent text-gray-500 hover:text-gray-300'
              }`}
            >
              <Inbox className="w-4 h-4" />
              <span>Client Enquiries ({enquiries.length})</span>
            </button>
          </div>

          {/* TAB 1: PROJECTS LIST */}
          {activeTab === 'projects' && (
            <div className="bg-[#111318] border border-gray-800/80 rounded-2xl overflow-hidden shadow-xl">
              {isLoading ? (
                <div className="text-center py-20 text-gray-500 text-sm">Loading portfolio elements...</div>
              ) : projects.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-gray-950 bg-[#0D0F13] text-gray-400 text-xs font-bold uppercase tracking-wider">
                        <th className="py-4 px-6">Project</th>
                        <th className="py-4 px-6">Category</th>
                        <th className="py-4 px-6">Status</th>
                        <th className="py-4 px-6">Featured</th>
                        <th className="py-4 px-6">Visibility</th>
                        <th className="py-4 px-6 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-950 font-normal">
                      {projects.map((proj) => (
                        <tr key={proj.id} className="hover:bg-[#151921]/60 transition-colors">
                          <td className="py-4 px-6">
                            <div className="font-bold text-white flex items-center gap-1.5">
                              <span>{proj.title}</span>
                              {proj.featured && (
                                <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                              )}
                            </div>
                            <div className="text-xs text-gray-500 truncate max-w-xs sm:max-w-md mt-0.5">{proj.shortDescription || proj.description}</div>
                          </td>
                          <td className="py-4 px-6">
                            <span className="text-xs font-semibold text-gray-300 bg-[#08090C] border border-gray-800/60 px-2.5 py-1 rounded-md">
                              {proj.category}
                            </span>
                          </td>
                          <td className="py-4 px-6">
                            <span className={`text-[10px] font-bold tracking-wider px-2 py-0.5 rounded border inline-flex items-center gap-1 transition-all duration-1000 ${
                              proj.status === 'LIVE'
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                                : proj.status === 'CONCEPT'
                                ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
                                : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                            }`}>
                              {proj.status}
                            </span>
                          </td>
                          <td className="py-4 px-6">
                            <button
                              onClick={() => handleToggleFeatured(proj.id)}
                              className={`inline-flex items-center space-x-1 text-xs font-bold px-2.5 py-1 rounded-md border transition-all cursor-pointer ${
                                proj.featured
                                  ? 'bg-cyan-600/10 text-cyan-400 border-cyan-500/20 hover:bg-cyan-600/25'
                                  : 'bg-gray-850/50 text-gray-500 border-gray-800 hover:bg-gray-800/60'
                              }`}
                            >
                              {proj.featured ? 'Featured' : 'Standard'}
                            </button>
                          </td>
                          <td className="py-4 px-6">
                            <button
                              onClick={() => handleTogglePublish(proj.id)}
                              className={`inline-flex items-center space-x-1 text-xs font-bold px-2.5 py-1 rounded-md border transition-all cursor-pointer ${
                                proj.published
                                  ? 'bg-blue-600/10 text-blue-400 border-blue-500/20 hover:bg-blue-600/25'
                                  : 'bg-gray-850/50 text-gray-500 border-gray-800 hover:bg-gray-800/60'
                              }`}
                            >
                              {proj.published ? 'Published' : 'Hidden'}
                            </button>
                          </td>
                          <td className="py-4 px-6 text-right space-x-2 whitespace-nowrap">
                            <Link
                              href={`/project/${proj.id}`}
                              target="_blank"
                              className="p-2 rounded bg-[#08090C] border border-gray-800 hover:border-cyan-500/30 text-gray-400 hover:text-white transition-all inline-flex"
                              title="View Project Detail Page"
                            >
                              <Eye className="w-4 h-4" />
                            </Link>
                            <button
                              onClick={() => handleOpenEditForm(proj)}
                              className="p-2 rounded bg-[#08090C] border border-gray-800 hover:border-blue-500/30 text-gray-400 hover:text-white transition-all inline-flex cursor-pointer"
                              title="Edit Project Details"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteProject(proj.id)}
                              className="p-2 rounded bg-[#08090C] border border-gray-800 hover:border-rose-500/30 text-gray-500 hover:text-rose-400 transition-all inline-flex cursor-pointer"
                              title="Delete Project"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-20 space-y-4">
                  <p className="text-sm text-gray-500">No projects found in the active workspace database.</p>
                  <button
                    onClick={handleResetData}
                    className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-all"
                  >
                    Reset with Default Premium Projects
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: CLIENT ENQUIRIES */}
          {activeTab === 'enquiries' && (
            <div className="space-y-6">
              {isLoading ? (
                <div className="text-center py-20 text-gray-500 text-sm">Loading submissions...</div>
              ) : enquiries.length > 0 ? (
                <div className="grid grid-cols-1 gap-6">
                  {enquiries.map((enq) => (
                    <div
                      key={enq.id}
                      className="p-6 sm:p-8 rounded-2xl bg-[#111318] border border-gray-800/80 text-left space-y-4 shadow-lg hover:border-gray-700/50 transition-all"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-gray-950 pb-4">
                        <div className="space-y-1">
                          <h4 className="text-lg font-bold text-white flex items-center gap-2">
                            <span>{enq.name}</span>
                            {enq.businessName && enq.businessName !== 'N/A' && (
                              <span className="text-xs px-2 py-0.5 rounded bg-gray-900 border border-gray-800 text-gray-400 font-medium">
                                {enq.businessName}
                              </span>
                            )}
                          </h4>
                          <p className="text-xs text-gray-500 font-mono">
                            Submitted: {new Date(enq.createdAt).toLocaleString()}
                          </p>
                        </div>

                        <div>
                          <span className="px-3 py-1 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-bold uppercase tracking-wider">
                            {enq.projectType}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-medium text-gray-400 pt-1">
                        <div>
                          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Email Address</p>
                          <a href={`mailto:${enq.email}`} className="text-sm font-semibold text-blue-400 hover:underline mt-1 block">
                            {enq.email}
                          </a>
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">WhatsApp Number</p>
                          <a
                            href={`https://wa.me/${enq.whatsapp.replace(/[^0-9+]/g, '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-semibold text-emerald-400 hover:underline mt-1 block flex items-center"
                          >
                            <span>{enq.whatsapp}</span>
                            <span className="ml-1 text-[9px] px-1 py-0.2 rounded bg-emerald-500/10 text-emerald-400 font-bold uppercase">Chat</span>
                          </a>
                        </div>
                      </div>

                      <div className="pt-2">
                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Project Message Scope</p>
                        <div className="p-4 rounded-xl bg-[#08090C] border border-gray-950 text-sm text-gray-300 whitespace-pre-wrap leading-relaxed font-normal">
                          {enq.message}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-[#111318] border border-gray-800/80 rounded-2xl text-gray-500 text-sm">
                  No submitted client enquiries found. Fill out the contact form to see them synced here.
                </div>
              )}
            </div>
          )}

        </div>
      </main>

      {/* FORM MODAL PANEL (ADD / EDIT PROJECT) */}
      {isFormOpen && (
        <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#111318] border border-gray-800/80 rounded-2xl max-w-2xl w-full p-6 sm:p-10 my-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            
            {/* Close */}
            <button
              onClick={() => handleCloseForm(false)}
              className="absolute top-6 right-6 p-2 rounded-full bg-gray-900 border border-gray-800 text-gray-400 hover:text-white transition-all cursor-pointer"
            >
              ✕
            </button>

            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div className="text-left">
                <h3 className="text-2xl font-extrabold tracking-tight text-white">
                  {formMode === 'add' ? 'Add New Project' : 'Edit Project Details'}
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">Define core schema variables for your dynamic client showcase.</p>
              </div>

              {/* Title */}
              <div className="space-y-2 text-left">
                <label className="text-xs font-bold text-gray-300 tracking-wide uppercase">Project Name *</label>
                <input
                  type="text"
                  value={formState.title}
                  onChange={(e) => setFormState(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="E.g., Lalit Super Store"
                  className="w-full bg-[#08090C] border border-gray-800 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Category */}
                <div className="space-y-2 text-left">
                  <label className="text-xs font-bold text-[#E5E7EB] tracking-wide uppercase">Category *</label>
                  <select
                    value={formState.category}
                    onChange={(e) => setFormState(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full bg-[#08090C] border border-gray-800 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white outline-none"
                  >
                    <option value="Website">Website</option>
                    <option value="Software">Software</option>
                    <option value="E-commerce">E-commerce</option>
                    <option value="Branding">Branding</option>
                  </select>
                </div>

                {/* System Type */}
                <div className="space-y-2 text-left">
                  <label className="text-xs font-bold text-[#E5E7EB] tracking-wide uppercase">System Type / Blueprint ID *</label>
                  <select
                    value={formState.systemType}
                    onChange={(e) => setFormState(prev => ({ ...prev, systemType: e.target.value }))}
                    className="w-full bg-[#08090C] border border-gray-800 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white outline-none"
                  >
                    <option value="SCHOOL_WEB">SCHOOL_WEB (School website)</option>
                    <option value="LOCAL_BIZ_WEB">LOCAL_BIZ_WEB (Storefront/Local shop)</option>
                    <option value="POS_SYSTEM">POS_SYSTEM (Point of Sale/Invoicing)</option>
                    <option value="OPTICAL_WEB">OPTICAL_WEB (Retail Showcase)</option>
                    <option value="SERVICE_CRM">SERVICE_CRM (Service CRM/Business management)</option>
                    <option value="FRANCHISE_BRAND">FRANCHISE_BRAND (Franchise branding concept)</option>
                    <option value="WEBSITE_DEV">WEBSITE_DEV (General Technical Blueprint)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Status */}
                <div className="space-y-2 text-left">
                  <label className="text-xs font-bold text-[#E5E7EB] tracking-wide uppercase">Status *</label>
                  <select
                    value={formState.status}
                    onChange={(e) => setFormState(prev => ({ ...prev, status: e.target.value }))}
                    className="w-full bg-[#08090C] border border-gray-800 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white outline-none"
                  >
                    <option value="LIVE">LIVE</option>
                    <option value="CONCEPT">CONCEPT</option>
                    <option value="IN PROGRESS">IN PROGRESS</option>
                  </select>
                </div>

                {/* Featured toggle inside form */}
                <div className="space-y-2 text-left">
                  <label className="text-xs font-bold text-[#E5E7EB] tracking-wide uppercase">Feature Promotion</label>
                  <div className="flex items-center space-x-3 h-[46px] bg-[#08090C] p-3 rounded-xl border border-gray-800">
                    <input
                      type="checkbox"
                      id="featured-checkbox"
                      checked={formState.featured}
                      onChange={(e) => setFormState(prev => ({ ...prev, featured: e.target.checked }))}
                      className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 bg-[#08090C] border-gray-800 cursor-pointer"
                    />
                    <label htmlFor="featured-checkbox" className="text-xs font-semibold text-gray-300 cursor-pointer select-none">
                      Feature on main portfolio grid
                    </label>
                  </div>
                </div>
              </div>

              {/* Short Description */}
              <div className="space-y-2 text-left">
                <label className="text-xs font-bold text-[#E5E7EB] tracking-wide uppercase">Short Description (Card Summary) *</label>
                <input
                  type="text"
                  value={formState.shortDescription || formState.description}
                  onChange={(e) => setFormState(prev => ({ ...prev, shortDescription: e.target.value, description: e.target.value }))}
                  placeholder="POS and inventory management system designed for efficient products billing..."
                  className="w-full bg-[#08090C] border border-gray-800 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white outline-none"
                  required
                />
              </div>

              {/* Long Description */}
              <div className="space-y-2 text-left">
                <label className="text-xs font-bold text-[#E5E7EB] tracking-wide uppercase">Full Description (About Page) *</label>
                <textarea
                  value={formState.fullDescription || formState.longDescription}
                  onChange={(e) => setFormState(prev => ({ ...prev, fullDescription: e.target.value, longDescription: e.target.value }))}
                  rows={4}
                  placeholder="An extensive breakdown of the business type, client objectives, operational issues solved, and specific layout considerations..."
                  className="w-full bg-[#08090C] border border-gray-800 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white outline-none resize-none"
                  required
                />
              </div>

              {/* Custom Image Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Custom Thumbnail */}
                <div className="space-y-2 text-left">
                  <label className="text-xs font-bold text-[#E5E7EB] tracking-wide uppercase">Custom Thumbnail URL (Optional)</label>
                  <input
                    type="text"
                    value={formState.thumbnail}
                    onChange={(e) => setFormState(prev => ({ ...prev, thumbnail: e.target.value }))}
                    placeholder="https://images.unsplash.com/... (blank for blueprint)"
                    className="w-full bg-[#08090C] border border-gray-800 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white outline-none"
                  />
                </div>

                {/* Custom Screenshots */}
                <div className="space-y-2 text-left">
                  <label className="text-xs font-bold text-[#E5E7EB] tracking-wide uppercase">Screenshots (Comma-separated URLs)</label>
                  <input
                    type="text"
                    value={formState.screenshots}
                    onChange={(e) => setFormState(prev => ({ ...prev, screenshots: e.target.value }))}
                    placeholder="url1, url2, url3 (blank for blueprints)"
                    className="w-full bg-[#08090C] border border-gray-800 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white outline-none"
                  />
                </div>
              </div>

              {/* Technologies */}
              <div className="space-y-2 text-left">
                <label className="text-xs font-bold text-[#E5E7EB] tracking-wide uppercase">Technologies (Comma-separated) *</label>
                <input
                  type="text"
                  value={formState.technologies}
                  onChange={(e) => setFormState(prev => ({ ...prev, technologies: e.target.value }))}
                  placeholder="React, Next.js, Tailwind CSS, Local Storage"
                  className="w-full bg-[#08090C] border border-gray-800 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white outline-none"
                  required
                />
              </div>

              {/* Features */}
              <div className="space-y-2 text-left">
                <label className="text-xs font-bold text-[#E5E7EB] tracking-wide uppercase">Features (Comma-separated) *</label>
                <input
                  type="text"
                  value={formState.features}
                  onChange={(e) => setFormState(prev => ({ ...prev, features: e.target.value }))}
                  placeholder="Responsive Website, Modern UI, Custom Billing Module"
                  className="w-full bg-[#08090C] border border-gray-800 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white outline-none"
                  required
                />
              </div>

              {/* Live Demo URL */}
              <div className="space-y-2 text-left">
                <label className="text-xs font-bold text-[#E5E7EB] tracking-wide uppercase">Live Demo URL *</label>
                <input
                  type="url"
                  value={formState.liveUrl}
                  onChange={(e) => setFormState(prev => ({ ...prev, liveUrl: e.target.value }))}
                  placeholder="https://demo.afsar.studio"
                  className="w-full bg-[#08090C] border border-gray-800 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white outline-none"
                  required
                />
              </div>

              {/* Outcome Impact */}
              <div className="space-y-2 text-left">
                <label className="text-xs font-bold text-[#E5E7EB] tracking-wide uppercase">Project Achievement / Outcome *</label>
                <textarea
                  value={formState.outcome}
                  onChange={(e) => setFormState(prev => ({ ...prev, outcome: e.target.value }))}
                  rows={2}
                  placeholder="Led to a 40% reduction in customer checkout times and virtualized live stock audits."
                  className="w-full bg-[#08090C] border border-gray-800 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white outline-none resize-none"
                  required
                />
              </div>

              {/* Action Buttons */}
              <div className="h-px bg-gray-800/60 w-full" />
              <div className="flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => handleCloseForm(true)}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-gray-400 hover:text-white hover:bg-gray-800/40 transition-all border border-transparent cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 transition-all shadow-md shadow-blue-500/10 cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      <Footer isAdminPage={true} />
    </div>
  );
}
