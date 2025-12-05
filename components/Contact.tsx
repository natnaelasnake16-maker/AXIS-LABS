import React from 'react';
import { Mail, MapPin, Calendar, ArrowRight, CheckCircle, Globe } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 md:pt-32 pb-16 md:pb-20 px-4 md:px-6 flex items-center justify-center bg-[#FDFDFD] relative overflow-hidden">
      
      {/* World Map Dot Matrix (Simulated via Radial Gradients for performance) */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] md:w-[80%] h-[60%] bg-[radial-gradient(#0A1B3F_1px,transparent_1px)] bg-[size:20px_20px]" />
         <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-[#00E0FF]/30 rounded-full blur-[40px] animate-pulse" />
         <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-[#8A2BE2]/30 rounded-full blur-[40px] animate-pulse" style={{animationDelay: '1s'}} />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          <div className="lg:pr-10">
            <div className="inline-block px-4 py-2 rounded-full bg-[#0A1B3F] text-white font-bold text-xs tracking-widest uppercase mb-6 md:mb-8 shadow-lg shadow-indigo-900/20">
              <span className="w-2 h-2 bg-[#00E0FF] rounded-full inline-block mr-2 animate-pulse"></span>
              Initiate Protocol
            </div>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 md:mb-8 text-[#0A1B3F] leading-tight">
              Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8A2BE2] to-[#00E0FF]">Deploy?</span>
            </h2>
            <p className="text-slate-500 mb-8 md:mb-12 text-base md:text-lg leading-relaxed font-medium">
              We operate at the intersection of design, code, and intelligence. 
              Tell us your objective, and we will architect the solution.
            </p>
            
            <div className="space-y-4 md:space-y-6">
              {[
                { title: 'Rapid Deployment', desc: 'Startup kits delivered in 7 days.' },
                { title: 'Global Infrastructure', desc: 'Scalable systems ready for any market.' },
                { title: 'Secure Integration', desc: 'Enterprise-grade data protection.' }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 group glass-premium p-4 rounded-2xl border-transparent hover:border-white/50 transition-all">
                  <div className="w-10 h-10 rounded-full bg-[#00E0FF]/10 flex items-center justify-center text-[#00E0FF] shrink-0">
                    <CheckCircle size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0A1B3F]">{item.title}</h4>
                    <p className="text-sm text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* High-Tech Form */}
          <div className="glass-card-depth p-6 md:p-10 rounded-[2rem] md:rounded-[2.5rem] shadow-2xl relative overflow-hidden border-t border-white/80">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#00E0FF]/10 rounded-full blur-3xl pointer-events-none" />
            
            <h3 className="text-xl md:text-2xl font-bold mb-6 md:mb-8 text-[#0A1B3F] flex items-center gap-3">
              <Globe size={20} className="text-[#8A2BE2]" /> Book Strategy Session
            </h3>
            
            <form className="space-y-4 md:space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#0A1B3F] uppercase tracking-wider ml-1">Name</label>
                  <input type="text" className="w-full bg-white/50 border border-white rounded-xl px-4 py-3 text-base text-[#0A1B3F] focus:outline-none focus:ring-2 focus:ring-[#00E0FF]/30 transition-all placeholder-slate-400 font-medium" placeholder="Founder Name" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#0A1B3F] uppercase tracking-wider ml-1">Email</label>
                  <input type="email" className="w-full bg-white/50 border border-white rounded-xl px-4 py-3 text-base text-[#0A1B3F] focus:outline-none focus:ring-2 focus:ring-[#00E0FF]/30 transition-all placeholder-slate-400 font-medium" placeholder="email@company.com" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#0A1B3F] uppercase tracking-wider ml-1">Objective</label>
                <select className="w-full bg-white/50 border border-white rounded-xl px-4 py-3 text-base text-[#0A1B3F] focus:outline-none focus:ring-2 focus:ring-[#00E0FF]/30 transition-all font-medium cursor-pointer">
                  <option>Build a Startup (MVP + Brand)</option>
                  <option>Develop Custom ERP</option>
                  <option>Integrate AI Agents</option>
                  <option>Automate Workflow</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-[#0A1B3F] uppercase tracking-wider ml-1">Briefing</label>
                <textarea className="w-full bg-white/50 border border-white rounded-xl px-4 py-3 text-base text-[#0A1B3F] focus:outline-none focus:ring-2 focus:ring-[#00E0FF]/30 transition-all h-32 placeholder-slate-400 font-medium resize-none" placeholder="Describe your project vision..."></textarea>
              </div>

              <button className="w-full bg-[#0A1B3F] text-white font-bold py-4 rounded-xl hover:bg-[#8A2BE2] hover:shadow-[0_10px_30px_rgba(138,43,226,0.3)] transition-all transform hover:scale-[1.01] flex items-center justify-center gap-2 mt-4 relative overflow-hidden group">
                <span className="relative z-10 flex items-center gap-2">Transmit Request <ArrowRight size={18} /></span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#00E0FF] to-[#8A2BE2] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;