'use client';

import React, { useState } from 'react';
import { Terminal, Cpu, Clock, Layers, ArrowUpRight } from 'lucide-react';

interface SimulationDetails {
  projectType: string;
  scope: string;
  components: string[];
  nextStep: string;
}

export default function InteractiveDemo() {
  const [activeTask, setActiveTask] = useState<string>("Build a business website");

  const taskScenarios: Record<string, SimulationDetails> = {
    "Build a business website": {
      projectType: "WEB_PLATFORM // DYNAMIC_SEO_OPTIMIZED",
      scope: "4-5 Custom Pages / Mobile-Responsive Grid Layout / Standard Content CMS",
      components: [
        "Interactive customer inquiry triggers",
        "Fast-loading web assets with Next.js image optimization",
        "Cohesive custom typography pairing (Inter/Mono)",
        "Local Google Search Console Index Mapping"
      ],
      nextStep: "Confirm custom layout designs and initiate frontend wireframing pipeline."
    },
    "Create POS software": {
      projectType: "BUSINESS_SYSTEM // POINT_OF_SALE_ERP",
      scope: "Intuit Billing Dashboard / Real-Time Inventory / Local Cache Database integration",
      components: [
        "Rapid check-out barcode/text simulation",
        "Sales analytics tracking with visual charts",
        "Thermal invoice receipt output configuration",
        "Secure administrator auditing capabilities"
      ],
      nextStep: "Review product catalogs, pricing databases, and setup technician dispatcher."
    },
    "Create an online store": {
      projectType: "E_COMMERCE // SECURE_PRODUCT_CATALOG",
      scope: "Full E-commerce Checkout Flow / Product Inventory Manager / WhatsApp Checkout Integrations",
      components: [
        "High-definition responsive product grid filters",
        "Secure shopping cart local state tracking",
        "Order placement dispatcher with client verification",
        "Instant merchant WhatsApp notification routing"
      ],
      nextStep: "Map payment provider APIs and construct active product categories."
    },
    "Automate customer enquiries": {
      projectType: "AUTOMATION_ENGINE // CLIENT_LEAD_DISPATCHER",
      scope: "CRM Leads Capture Form / Auto-Responder Systems / Multi-Channel Routing",
      components: [
        "Intelligent forms with immediate WhatsApp confirmation links",
        "Automatic notifications delivered to studio admin",
        "Lead dashboard archiving for review logs",
        "Anti-spam filtering with hidden honey-pot parameters"
      ],
      nextStep: "Integrate notification triggers into central portfolio lead panels."
    },
    "Improve Google presence": {
      projectType: "GROWTH_SUITE // GOOGLE_PROFILE_SEO",
      scope: "Google Business Profile optimization / Local SEO audit / Meta Optimization",
      components: [
        "Keyword target alignment matching regional customer search terms",
        "GBP verification and high-ranking creative updates",
        "Direct client feedback request templates",
        "Structured Schema Markup for localized schema spiders"
      ],
      nextStep: "Register local region targets and launch search placement tracking metrics."
    }
  };

  const currentDetails = taskScenarios[activeTask] || taskScenarios["Build a business website"];

  return (
    <section id="demo" className="py-8 md:py-10 lg:py-12 bg-transparent relative overflow-hidden border-b border-white/5">
      {/* Decorative scanlines */}
      <div className="absolute inset-0 bg-[#ffffff01] pointer-events-none [mask-image:linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%] z-10" />

      <div className="w-full max-w-7xl mx-auto px-6 space-y-6 md:space-y-8 relative z-20">
        
        {/* Section Header */}
        <div className="space-y-3 max-w-3xl text-left">
          <div className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
            06 / SYSTEM SIMULATOR
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-mono tracking-tight text-[#F5F7FA] leading-tight">
            See The System Thinking.
          </h2>
          <p className="text-sm sm:text-base text-[#7E8794]">
            Select an operational task below to run the digital studio architect simulator and review architectural layouts, core components, and project scopes instantly.
          </p>
        </div>

        {/* Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Selection Buttons */}
          <div className="lg:col-span-4 flex flex-col space-y-3">
            {Object.keys(taskScenarios).map((taskName, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTask(taskName)}
                className={`text-left font-mono text-xs tracking-wider uppercase px-4 py-3.5 border transition-all duration-300 rounded ${
                  activeTask === taskName
                    ? 'bg-[#0E1217] border-cyan-400 text-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.15)]'
                    : 'bg-transparent border-white/5 text-[#7E8794] hover:text-[#F5F7FA] hover:border-white/10'
                }`}
              >
                &gt; {taskName}
              </button>
            ))}
          </div>

          {/* Right Console Output Display */}
          <div className="lg:col-span-8 bg-[#0E1217] border border-white/8 rounded p-6 shadow-2xl space-y-6 relative overflow-hidden text-left">
            
            {/* Console Header */}
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
              <div className="flex items-center space-x-2">
                <Terminal className="w-4 h-4 text-cyan-400" />
                <span className="text-[11px] font-mono text-[#7E8794] tracking-widest uppercase">AFSAR_ENGINE_SIMULATOR_V3.0</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping inline-block" />
                <span className="text-[9px] font-mono text-cyan-400 tracking-widest uppercase">STATE_IDLE</span>
              </div>
            </div>

            {/* Simulated Data Values */}
            <div className="space-y-4 font-mono text-xs">
              
              {/* Project Type */}
              <div className="space-y-1">
                <span className="text-cyan-400 text-[10px] uppercase tracking-wider block">{"// PROJECT CLASSIFICATION"}</span>
                <p className="text-[#F5F7FA] font-bold text-sm bg-[#050608] px-3 py-2 border border-white/5 rounded">
                  {currentDetails.projectType}
                </p>
              </div>

              {/* Estimated Scope */}
              <div className="space-y-1">
                <span className="text-[#7E8794] text-[10px] uppercase tracking-wider block">{"// TARGET ESTIMATED SCOPE"}</span>
                <p className="text-gray-300">
                  {currentDetails.scope}
                </p>
              </div>

              {/* Key Components */}
              <div className="space-y-1.5">
                <span className="text-[#7E8794] text-[10px] uppercase tracking-wider block">{"// CRITICAL SYSTEM COMPONENTS"}</span>
                <ul className="space-y-1.5 pl-4 list-none text-gray-300">
                  {currentDetails.components.map((comp, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-cyan-500 mr-2">■</span>
                      <span>{comp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Next Step */}
              <div className="space-y-1 pt-3 border-t border-white/5">
                <span className="text-cyan-400 text-[10px] uppercase tracking-wider block">{"// DEPLOYMENT INITIAL STEP"}</span>
                <p className="text-cyan-400 font-bold italic">
                  {currentDetails.nextStep}
                </p>
              </div>
            </div>

            {/* Technical disclaimer */}
            <div className="text-[9px] font-mono text-[#7E8794]/50 text-right pt-2">
              * SIMULATED PRE-DETERMINED LOGIC PLANNER. NOT BINDING.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
