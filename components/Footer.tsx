import React from 'react';
import { ViewState } from '../types';
import { Hexagon, Twitter, Linkedin, Instagram, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  setView: (view: ViewState) => void;
}

const Footer: React.FC<FooterProps> = ({ setView }) => {
  return (
    <footer className="relative bg-[#FDFDFD] border-t border-slate-100 pt-24 pb-12 overflow-hidden">
      {/* Particle Wave Effect */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
         <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-[#00E0FF]/10 to-transparent" />
         <div className="absolute bottom-10 left-10 w-2 h-2 bg-[#0A1B3F] rounded-full animate-bounce" style={{animationDuration: '3s'}}></div>
         <div className="absolute bottom-20 right-20 w-3 h-3 bg-[#8A2BE2] rounded-full animate-bounce" style={{animationDuration: '5s'}}></div>
         <div className="absolute bottom-40 left-1/3 w-1.5 h-1.5 bg-[#00E0FF] rounded-full animate-bounce" style={{animationDuration: '4s'}}></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#0A1B3F] flex items-center justify-center text-white shadow-lg">
                <Hexagon size={20} />
              </div>
              <span className="font-bold text-xl tracking-tight text-[#0A1B3F]">AXIS <span className="font-light">LABS</span></span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-8 font-medium max-w-xs">
              The operating system for modern business. 
              Silicon Valley grade tech, accessible to everyone.
            </p>
            <div className="flex gap-3">
               {[Twitter, Linkedin, Instagram].map((Icon, i) => (
                 <button key={i} className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#0A1B3F] hover:bg-[#0A1B3F] hover:text-white hover:border-[#0A1B3F] transition-all duration-300">
                   <Icon size={18} />
                 </button>
               ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-[#0A1B3F] mb-6">Product</h4>
            <ul className="space-y-4 text-sm font-medium text-slate-500">
              <li className="hover:text-[#00E0FF] cursor-pointer transition-colors flex items-center gap-2 group" onClick={() => setView(ViewState.SERVICES)}>
                Startup Kits <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </li>
              <li className="hover:text-[#00E0FF] cursor-pointer transition-colors flex items-center gap-2 group" onClick={() => setView(ViewState.SERVICES)}>
                ERP Systems <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </li>
              <li className="hover:text-[#00E0FF] cursor-pointer transition-colors flex items-center gap-2 group" onClick={() => setView(ViewState.SERVICES)}>
                AI Agents <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-[#0A1B3F] mb-6">Ecosystem</h4>
            <ul className="space-y-4 text-sm font-medium text-slate-500">
              <li className="hover:text-[#8A2BE2] cursor-pointer transition-colors" onClick={() => setView(ViewState.LEARN)}>Academy</li>
              <li className="hover:text-[#8A2BE2] cursor-pointer transition-colors" onClick={() => setView(ViewState.LEARN)}>Vetting Challenge</li>
              <li className="hover:text-[#8A2BE2] cursor-pointer transition-colors" onClick={() => setView(ViewState.COMMUNITY)}>Project Board</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-[#0A1B3F] mb-6">Company</h4>
            <ul className="space-y-4 text-sm font-medium text-slate-500">
              <li className="hover:text-[#0A1B3F] cursor-pointer">About Us</li>
              <li className="hover:text-[#0A1B3F] cursor-pointer flex items-center gap-2">Careers <span className="text-[10px] bg-[#D5FF2F] text-[#0A1B3F] px-2 py-0.5 rounded-full font-bold">HIRING</span></li>
              <li className="hover:text-[#0A1B3F] cursor-pointer" onClick={() => setView(ViewState.CONTACT)}>Contact</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-xs font-bold text-slate-400 tracking-wider uppercase">
          <p>&copy; {new Date().getFullYear()} AXIS LABS INC. // EST. 2025</p>
          <div className="flex gap-8 mt-4 md:mt-0">
             <span className="cursor-pointer hover:text-[#0A1B3F] transition-colors">Privacy Policy</span>
             <span className="cursor-pointer hover:text-[#0A1B3F] transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;