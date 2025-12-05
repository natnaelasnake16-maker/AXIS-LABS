
import React from 'react';
import { ViewState } from '../types';
import { Rocket, Server, Bot, Workflow, ArrowRight } from 'lucide-react';

interface ServicesHubProps {
  setView: (view: ViewState) => void;
}

const ServicesHub: React.FC<ServicesHubProps> = ({ setView }) => {
  return (
    <div className="bg-[#FDFDFD] pb-20 md:pb-32 pt-16 md:pt-20 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center mb-12 md:mb-20">
          <span className="text-[#00E0FF] font-bold tracking-widest text-xs uppercase mb-4 block">Our Capabilities</span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#0A1B3F] mb-4 md:mb-6">Service Hub</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-sm md:text-base">
            A suite of high-performance modules designed to accelerate your business.
          </p>
        </div>

        <div className="flex flex-col gap-8 md:gap-24">
          
          {/* 1. STARTUP BUILDER KIT */}
          <div className="glass-premium p-6 md:p-10 lg:p-16 rounded-[2rem] md:rounded-[3rem] border border-[#0A1B3F]/10 relative overflow-hidden group hover:shadow-[0_30px_80px_rgba(138,43,226,0.15)] transition-shadow duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-[#8A2BE2]/5 via-transparent to-[#00E0FF]/5" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
              <div>
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br from-[#8A2BE2] to-pink-400 flex items-center justify-center text-white mb-6 md:mb-8 shadow-lg shadow-purple-200">
                  <Rocket size={28} className="md:w-[32px] md:h-[32px]" />
                </div>
                <h3 className="text-2xl md:text-4xl font-bold text-[#0A1B3F] mb-4 md:mb-6">Startup Builder Kit</h3>
                <p className="text-slate-500 text-sm md:text-lg leading-relaxed mb-6 md:mb-8">
                  From zero to launch in 7 days. We craft your full brand identity, build your MVP, and prepare your pitch deck in one synchronized sprint.
                </p>
                <div className="grid grid-cols-2 gap-3 md:gap-4 mb-8">
                  {['Brand Identity', 'Web App MVP', 'Pitch Deck', 'Legal Docs'].map((f,i) => (
                    <div key={i} className="flex items-center gap-2 text-xs md:text-sm font-medium text-[#0A1B3F]">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#8A2BE2]" /> {f}
                    </div>
                  ))}
                </div>
                <button onClick={() => setView(ViewState.CONTACT)} className="flex items-center gap-2 text-[#8A2BE2] font-bold hover:gap-4 transition-all text-sm md:text-base">
                  Start Building <ArrowRight size={18} />
                </button>
              </div>

              {/* Visual Mockup Area - Hidden on small mobile to save space or scaled down */}
              <div className="relative h-[250px] md:h-[400px] hidden sm:block">
                <div className="absolute top-4 md:top-10 left-0 md:left-10 w-48 md:w-64 h-64 md:h-80 glass-card-depth rounded-2xl p-4 md:p-6 rotate-[-6deg] z-10 animate-float origin-top-left scale-90 md:scale-100 border border-[#0A1B3F]/5">
                   <div className="w-10 md:w-12 h-10 md:h-12 rounded-full bg-slate-100 mb-4" />
                   <div className="h-3 md:h-4 bg-slate-100 rounded w-3/4 mb-2" />
                   <div className="h-3 md:h-4 bg-slate-100 rounded w-1/2" />
                </div>
                <div className="absolute top-10 md:top-20 left-20 md:left-40 w-48 md:w-64 h-64 md:h-80 bg-white shadow-2xl rounded-2xl p-4 md:p-6 rotate-[6deg] z-20 border border-slate-100 animate-float origin-top-left scale-90 md:scale-100" style={{animationDelay: '1s'}}>
                   <div className="flex justify-between items-center mb-6">
                     <div className="font-bold text-[#0A1B3F] text-sm md:text-base">Brand Guide</div>
                     <div className="w-5 md:w-6 h-5 md:h-6 rounded-full bg-[#8A2BE2]" />
                   </div>
                   <div className="space-y-3">
                     <div className="h-16 md:h-20 bg-[#8A2BE2]/10 rounded-xl w-full" />
                     <div className="h-16 md:h-20 bg-[#00E0FF]/10 rounded-xl w-full" />
                   </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2. ERP DEVELOPMENT */}
          <div className="glass-premium p-6 md:p-10 lg:p-16 rounded-[2rem] md:rounded-[3rem] border border-[#0A1B3F]/10 relative overflow-hidden group bg-slate-50">
            <div className="absolute inset-0 bg-grid-tech opacity-40" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="order-2 lg:order-1 relative h-[250px] md:h-[400px] flex items-center justify-center hidden sm:flex">
                <div className="relative w-64 md:w-80 h-64 md:h-80 scale-90 md:scale-100">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-20 glass-navy rounded-xl flex items-center justify-center text-xs text-white border border-[#00E0FF]/30">Central DB</div>
                  <div className="absolute bottom-0 left-0 w-28 h-20 glass-card-depth rounded-xl flex items-center justify-center text-xs font-bold text-[#0A1B3F] border border-[#0A1B3F]/10">HR Module</div>
                  <div className="absolute bottom-0 right-0 w-28 h-20 glass-card-depth rounded-xl flex items-center justify-center text-xs font-bold text-[#0A1B3F] border border-[#0A1B3F]/10">Finance</div>
                  <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    <path d="M128,80 L64,240" md-d="M160,80 L80,240" stroke="#0A1B3F" strokeWidth="2" strokeDasharray="5,5" className="opacity-20" />
                    <path d="M128,80 L192,240" md-d="M160,80 L240,240" stroke="#0A1B3F" strokeWidth="2" strokeDasharray="5,5" className="opacity-20" />
                  </svg>
                  <div className="absolute top-[80px] left-[50%] w-3 h-3 bg-[#00E0FF] rounded-full -translate-x-1/2 -translate-y-1/2 animate-ping" />
                </div>
              </div>

              <div className="order-1 lg:order-2">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-[#0A1B3F] flex items-center justify-center text-white mb-6 md:mb-8 shadow-lg shadow-slate-300">
                  <Server size={28} className="md:w-[32px] md:h-[32px]" />
                </div>
                <h3 className="text-2xl md:text-4xl font-bold text-[#0A1B3F] mb-4 md:mb-6">Enterprise ERP</h3>
                <p className="text-slate-500 text-sm md:text-lg leading-relaxed mb-6 md:mb-8">
                  Industrial-grade infrastructure. We architect custom ERPs with modules for HR, Inventory, Supply Chain, and Finance—built for scale.
                </p>
                <div className="grid grid-cols-2 gap-3 md:gap-4 mb-8">
                  {['HR & Payroll', 'Inventory Mgmt', 'Finance Custom', 'API Integrations'].map((f,i) => (
                    <div key={i} className="flex items-center gap-2 text-xs md:text-sm font-medium text-[#0A1B3F]">
                      <div className="w-1.5 h-1.5 rounded-none bg-[#0A1B3F]" /> {f}
                    </div>
                  ))}
                </div>
                <button onClick={() => setView(ViewState.CONTACT)} className="flex items-center gap-2 text-[#0A1B3F] font-bold hover:gap-4 transition-all text-sm md:text-base">
                  Deploy System <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* 3. AI AGENT DEV */}
          <div className="glass-navy p-6 md:p-10 lg:p-16 rounded-[2rem] md:rounded-[3rem] border border-white/10 relative overflow-hidden group shadow-[0_30px_90px_rgba(0,0,0,0.4)]">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,224,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,224,255,0.05)_1px,transparent_1px)] bg-[size:30px_30px]" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
              <div>
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-[#00E0FF] flex items-center justify-center text-[#0A1B3F] mb-6 md:mb-8 shadow-[0_0_30px_rgba(0,224,255,0.4)]">
                  <Bot size={28} className="md:w-[32px] md:h-[32px]" />
                </div>
                <h3 className="text-2xl md:text-4xl font-bold text-white mb-4 md:mb-6">AI Neural Agents</h3>
                <p className="text-slate-300 text-sm md:text-lg leading-relaxed mb-6 md:mb-8">
                  The workforce of the future. We train custom AI models to act as support agents, sales researchers, and data analysts that work 24/7.
                </p>
                <div className="grid grid-cols-2 gap-3 md:gap-4 mb-8">
                  {['Customer Support', 'Sales Outreach', 'Data Analysis', 'Voice Models'].map((f,i) => (
                    <div key={i} className="flex items-center gap-2 text-xs md:text-sm font-medium text-[#00E0FF]">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#00E0FF] animate-pulse" /> {f}
                    </div>
                  ))}
                </div>
                <button onClick={() => setView(ViewState.CONTACT)} className="flex items-center gap-2 text-white font-bold hover:gap-4 transition-all hover:text-[#00E0FF] text-sm md:text-base">
                  Train Model <ArrowRight size={18} />
                </button>
              </div>

              <div className="relative h-[250px] md:h-[400px] flex items-center justify-center hidden sm:flex">
                 <div className="w-48 md:w-64 h-48 md:h-64 border border-[#00E0FF]/30 rounded-full flex items-center justify-center relative animate-[spin_10s_linear_infinite] scale-90 md:scale-100">
                    <div className="absolute top-0 left-1/2 w-2 h-2 bg-[#00E0FF] rounded-full shadow-[0_0_10px_#00E0FF]" />
                    <div className="absolute bottom-0 left-1/2 w-2 h-2 bg-[#00E0FF] rounded-full shadow-[0_0_10px_#00E0FF]" />
                 </div>
                 <div className="absolute w-24 md:w-32 h-24 md:h-32 bg-[#00E0FF]/10 rounded-full backdrop-blur-md flex items-center justify-center shadow-[0_0_50px_rgba(0,224,255,0.2)] scale-90 md:scale-100">
                   <Bot size={36} className="text-[#00E0FF] md:w-[48px] md:h-[48px]" />
                 </div>
              </div>
            </div>
          </div>

          {/* 4. AUTOMATION */}
          <div className="glass-premium p-6 md:p-10 lg:p-16 rounded-[2rem] md:rounded-[3rem] border border-[#0A1B3F]/10 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#D5FF2F]/5 via-transparent to-transparent" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="order-2 lg:order-1 relative h-[250px] md:h-[400px] hidden sm:block">
                 <svg className="w-full h-full" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid meet">
                    <path d="M50,200 C150,200 150,100 250,100" fill="none" stroke="#D5FF2F" strokeWidth="4" className="animate-flow-line" />
                    <path d="M50,200 C150,200 150,300 250,300" fill="none" stroke="#0A1B3F" strokeWidth="2" strokeDasharray="4,4" className="opacity-30" />
                    <circle cx="50" cy="200" r="20" fill="white" stroke="#0A1B3F" strokeWidth="2" />
                    <circle cx="250" cy="100" r="20" fill="#D5FF2F" stroke="#0A1B3F" strokeWidth="2" />
                    <circle cx="250" cy="300" r="20" fill="#0A1B3F" />
                 </svg>
              </div>

              <div className="order-1 lg:order-2">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-[#D5FF2F] flex items-center justify-center text-[#0A1B3F] mb-6 md:mb-8 shadow-lg shadow-lime-200">
                  <Workflow size={28} className="md:w-[32px] md:h-[32px]" />
                </div>
                <h3 className="text-2xl md:text-4xl font-bold text-[#0A1B3F] mb-4 md:mb-6">Workflow Automation</h3>
                <p className="text-slate-500 text-sm md:text-lg leading-relaxed mb-6 md:mb-8">
                  Connect your apps, eliminate manual data entry, and let the system run itself. We build invisible pipelines that move data instantly.
                </p>
                <div className="grid grid-cols-2 gap-3 md:gap-4 mb-8">
                  {['CRM Syncing', 'Auto-Invoicing', 'Email Workflows', 'Slack Bots'].map((f,i) => (
                    <div key={i} className="flex items-center gap-2 text-xs md:text-sm font-medium text-[#0A1B3F]">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#D5FF2F]" /> {f}
                    </div>
                  ))}
                </div>
                <button onClick={() => setView(ViewState.CONTACT)} className="flex items-center gap-2 text-[#0A1B3F] font-bold hover:gap-4 transition-all text-sm md:text-base">
                  Automate Now <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ServicesHub;
