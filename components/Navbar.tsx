
import React, { useState, useEffect } from 'react';
import { ViewState } from '../types';
import { Hexagon, Zap, Users, BookOpen, Menu, X, ArrowRight, User, Lock, LogOut, ChevronDown } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface NavbarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const { user, isAuthenticated, logout, isAdmin } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { view: ViewState.HOME, label: 'Home', icon: <Hexagon size={18} /> },
    { view: ViewState.ABOUT, label: 'About', icon: <Users size={18} /> },
    { view: ViewState.SERVICES, label: 'Services', icon: <Zap size={18} /> },
    { view: ViewState.LEARN, label: 'Academy', icon: <BookOpen size={18} /> },
  ];

  // Dynamic Styles
  const navContainerClass = scrolled 
    ? 'glass-navy py-3' 
    : 'bg-transparent py-4 md:py-5 backdrop-blur-[5px]';
    
  const textClass = scrolled ? 'text-white' : 'text-[#0A1B3F]';
  const logoClass = scrolled ? 'text-white' : 'text-[#0A1B3F]';
  const logoIconBg = scrolled ? 'bg-white text-[#0A1B3F]' : 'bg-[#0A1B3F] text-white';
  
  const navItemClass = (isActive: boolean) => `
    relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2
    ${scrolled 
      ? (isActive ? 'bg-white/10 text-[#00E0FF]' : 'text-slate-300 hover:text-white') 
      : (isActive ? 'bg-[#0A1B3F]/5 text-[#0A1B3F]' : 'text-slate-600 hover:text-[#0A1B3F]')
    }
  `;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navContainerClass}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
        
        {/* Logo */}
        <div 
          className="flex items-center gap-3 cursor-pointer group z-50"
          onClick={() => {
            setView(ViewState.HOME);
            setMobileMenuOpen(false);
          }}
        >
          <div className={`w-9 h-9 md:w-10 md:h-10 rounded-xl flex items-center justify-center transition-colors duration-300 shadow-lg ${logoIconBg}`}>
            <Hexagon size={20} className="md:w-[22px] md:h-[22px] group-hover:rotate-180 transition-transform duration-700" strokeWidth={2.5} />
          </div>
          <span className={`font-bold text-lg md:text-xl tracking-tight transition-colors ${logoClass}`}>
            AXIS <span className="font-light">LABS</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.view}
              onClick={() => setView(item.view)}
              className={`group overflow-hidden ${navItemClass(currentView === item.view)}`}
            >
              <span className="relative z-10 flex items-center gap-2">{item.label}</span>
              {/* Hover Glow Effect */}
              <span className="absolute inset-0 bg-[#00E0FF]/20 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          ))}
        </div>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-3 md:gap-4 z-50">
          
          {isAuthenticated ? (
            <div className="relative">
              <button 
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className={`hidden md:flex items-center gap-2 px-2 py-1.5 rounded-full font-bold text-sm transition-all duration-300 hover:bg-white/10
                ${scrolled ? 'text-white border border-white/20' : 'text-[#0A1B3F] border border-[#0A1B3F]/10'}`}
              >
                <img 
                  src={user?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop"} 
                  alt="Profile" 
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span className="max-w-[80px] truncate">{user?.name}</span>
                <ChevronDown size={14} />
              </button>

              {profileDropdownOpen && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-xl shadow-2xl border border-slate-100 overflow-hidden animate-in slide-in-from-top-2 duration-200">
                  {isAdmin && (
                    <button 
                      onClick={() => { setView(ViewState.ADMIN); setProfileDropdownOpen(false); }}
                      className="w-full text-left px-4 py-3 text-sm font-bold text-[#0A1B3F] hover:bg-slate-50 flex items-center gap-2"
                    >
                      <Lock size={16} /> Admin Console
                    </button>
                  )}
                  <button 
                    onClick={() => { setView(ViewState.PROFILE); setProfileDropdownOpen(false); }}
                    className="w-full text-left px-4 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50 flex items-center gap-2"
                  >
                    <User size={16} /> My Profile
                  </button>
                  <div className="h-px bg-slate-100" />
                  <button 
                    onClick={() => { logout(); setProfileDropdownOpen(false); setView(ViewState.HOME); }}
                    className="w-full text-left px-4 py-3 text-sm font-medium text-red-500 hover:bg-red-50 flex items-center gap-2"
                  >
                    <LogOut size={16} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <button 
                onClick={() => setView(ViewState.SIGN_IN)}
                className={`hidden md:flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm transition-all duration-300 hover:opacity-80
                ${scrolled ? 'text-white' : 'text-[#0A1B3F]'}`}
              >
                 Log In
              </button>

              <button 
                onClick={() => {
                  setView(ViewState.SIGN_UP);
                  setMobileMenuOpen(false);
                }}
                className={`hidden md:flex items-center gap-2 px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-300 hover:scale-105 shadow-[0_0_20px_rgba(0,224,255,0.2)] 
                ${scrolled 
                  ? 'bg-white text-[#0A1B3F] hover:bg-[#00E0FF] hover:text-[#0A1B3F]' 
                  : 'bg-[#0A1B3F] text-white hover:bg-[#8A2BE2]'
                }`}
              >
                Get Started <ArrowRight size={16} />
              </button>
            </>
          )}
          
          <button 
            className={`md:hidden p-2 rounded-lg transition-colors ${textClass}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-0 left-0 w-full h-screen bg-[#FDFDFD]/95 backdrop-blur-xl z-40 flex flex-col pt-24 px-6 md:hidden animate-in slide-in-from-top-10 duration-300">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <button
                key={item.view}
                onClick={() => {
                  setView(item.view);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-5 py-4 rounded-2xl flex items-center gap-4 text-lg font-bold border
                  ${currentView === item.view 
                    ? 'bg-[#0A1B3F]/5 text-[#0A1B3F] border-[#0A1B3F]/10' 
                    : 'bg-white text-slate-600 border-transparent shadow-sm'}
                `}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
            
            {isAuthenticated ? (
              <>
                <button
                   onClick={() => {
                     setView(ViewState.PROFILE);
                     setMobileMenuOpen(false);
                   }}
                   className="w-full text-left px-5 py-4 rounded-2xl flex items-center gap-4 text-lg font-bold border bg-white text-slate-600 border-transparent shadow-sm"
                >
                  <User size={18} /> My Profile
                </button>
                
                {isAdmin && (
                   <button
                     onClick={() => {
                       setView(ViewState.ADMIN);
                       setMobileMenuOpen(false);
                     }}
                     className="w-full text-left px-5 py-4 rounded-2xl flex items-center gap-4 text-lg font-bold border bg-white text-slate-600 border-transparent shadow-sm"
                  >
                    <Lock size={18} /> Admin Console
                  </button>
                )}
                
                <button
                   onClick={() => {
                     logout();
                     setMobileMenuOpen(false);
                     setView(ViewState.HOME);
                   }}
                   className="w-full text-center py-4 font-bold text-red-500 mt-4 border border-red-100 rounded-2xl bg-red-50"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <div className="w-full h-px bg-slate-100 my-2" />
                <button
                   onClick={() => {
                     setView(ViewState.SIGN_IN);
                     setMobileMenuOpen(false);
                   }}
                   className="w-full text-center py-4 font-bold text-[#0A1B3F]"
                >
                  Log In
                </button>

                <button 
                  onClick={() => {
                    setView(ViewState.SIGN_UP);
                    setMobileMenuOpen(false);
                  }}
                  className="w-full bg-[#0A1B3F] text-white py-5 rounded-2xl font-bold text-lg flex justify-center gap-2 shadow-xl shadow-indigo-900/20 active:scale-95 transition-transform"
                >
                  Get Started <ArrowRight />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
