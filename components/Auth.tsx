
import React, { useState } from 'react';
import { ViewState } from '../types';
import { Hexagon, Mail, Lock, User, ArrowRight, Github, Chrome, CheckCircle, ArrowLeft, Briefcase, AlertCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface AuthProps {
  initialMode: ViewState.SIGN_IN | ViewState.SIGN_UP;
  setView: (view: ViewState) => void;
}

const Auth: React.FC<AuthProps> = ({ initialMode, setView }) => {
  const [mode, setMode] = useState<ViewState.SIGN_IN | ViewState.SIGN_UP>(initialMode);
  const { login, register, isLoading: authLoading } = useAuth();
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student'
  });
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Toggle between Sign In and Sign Up
  const toggleMode = () => {
    setMode(prev => prev === ViewState.SIGN_IN ? ViewState.SIGN_UP : ViewState.SIGN_IN);
    setError(null);
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      if (mode === ViewState.SIGN_IN) {
        if (!formData.email || !formData.password) {
          throw new Error("Please fill in all fields.");
        }
        await login(formData.email, formData.password);
        setView(ViewState.PROFILE);
      } else {
        if (!formData.name || !formData.email || !formData.password) {
          throw new Error("Please fill in all fields.");
        }
        if (formData.password.length < 6) {
          throw new Error("Password must be at least 6 characters.");
        }
        await register(formData);
        setView(ViewState.PROFILE);
      }
    } catch (err: any) {
      setError(err.message || "Authentication failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const isSignIn = mode === ViewState.SIGN_IN;

  return (
    <div className="min-h-screen bg-[#FDFDFD] flex items-center justify-center p-4 relative overflow-hidden pt-24">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-grid-tech opacity-30 pointer-events-none" />
      <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#00E0FF]/10 rounded-full blur-[100px] animate-pulse-glow" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#8A2BE2]/10 rounded-full blur-[100px]" />

      {/* Main Card */}
      <div className="w-full max-w-5xl h-auto min-h-[600px] glass-card-depth rounded-[2.5rem] flex overflow-hidden relative shadow-2xl shadow-indigo-900/10 border border-[#0A1B3F]/5">
        
        {/* Back Button */}
        <button 
          onClick={() => setView(ViewState.HOME)}
          className="absolute top-6 left-6 z-30 p-2 bg-white/50 backdrop-blur rounded-full text-[#0A1B3F] hover:bg-white transition-colors lg:hidden"
        >
          <ArrowLeft size={20} />
        </button>

        {/* Left Side (Visuals) - Hidden on Mobile */}
        <div className="hidden lg:flex w-1/2 bg-[#0A1B3F] relative flex-col justify-between p-12 text-white overflow-hidden">
          {/* Animated Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#0A1B3F] to-[#050A20]" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10" />
          
          {/* Floating Orb */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#00E0FF] rounded-full blur-[80px] opacity-20 animate-pulse" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-12">
               <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#0A1B3F]">
                 <Hexagon size={20} fill="currentColor" />
               </div>
               <span className="font-bold text-xl tracking-tight">AXIS <span className="font-light text-[#00E0FF]">MEMBERSHIP</span></span>
            </div>
            
            <h2 className="text-4xl font-bold mb-6 leading-tight">
              {isSignIn ? "Welcome Back to the Lab." : "Architect Your Future Today."}
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed max-w-sm">
              {isSignIn 
                ? "Continue your learning journey, access your projects, and manage your AI agents."
                : "Join a vetted network of builders. Access premium tools, courses, and real-world projects."
              }
            </p>
          </div>

          {/* Testimonial / Stat */}
          <div className="relative z-10 glass-navy p-6 rounded-2xl border border-white/10 mt-12">
            <div className="flex gap-1 mb-3 text-[#D5FF2F]">
              {[...Array(5)].map((_, i) => <CheckCircle key={i} size={16} fill="currentColor" className="text-[#0A1B3F]" />)}
            </div>
            <p className="text-sm italic text-slate-300 mb-4">
              "The certification I earned here directly led to my first $10k contract. The ecosystem is unmatched."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#00E0FF] to-[#8A2BE2]" />
              <div>
                <p className="text-xs font-bold text-white">Alex Chen</p>
                <p className="text-[10px] text-slate-400">Certified Automation Engineer</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side (Form) */}
        <div className="w-full lg:w-1/2 bg-white/60 backdrop-blur-xl p-8 md:p-16 flex flex-col justify-center relative">
          
          <div className="max-w-md mx-auto w-full">
            <h3 className="text-3xl font-bold text-[#0A1B3F] mb-2">
              {isSignIn ? 'Sign In' : 'Create Account'}
            </h3>
            <p className="text-slate-500 mb-8">
              {isSignIn ? 'Enter your credentials to access your workspace.' : 'Join the community to start building and learning.'}
            </p>

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3 text-red-600 text-sm animate-in slide-in-from-top-2">
                <AlertCircle size={18} className="shrink-0 mt-0.5" />
                {error}
              </div>
            )}

            <form onSubmit={handleAuth} className="space-y-5">
              
              {!isSignIn && (
                <>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#0A1B3F] uppercase tracking-wider ml-1">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        type="text" 
                        required 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-white border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-[#0A1B3F] focus:outline-none focus:border-[#00E0FF] focus:ring-4 focus:ring-[#00E0FF]/10 transition-all font-medium placeholder-slate-300"
                        placeholder="John Doe"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#0A1B3F] uppercase tracking-wider ml-1">Primary Role</label>
                    <div className="relative">
                      <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <select 
                        required 
                        value={formData.role}
                        onChange={(e) => setFormData({...formData, role: e.target.value})}
                        className="w-full bg-white border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-[#0A1B3F] focus:outline-none focus:border-[#00E0FF] focus:ring-4 focus:ring-[#00E0FF]/10 transition-all font-medium cursor-pointer appearance-none"
                      >
                        <option value="student">Student</option>
                        <option value="developer">Developer</option>
                        <option value="startup_founder">Startup Founder</option>
                        <option value="ceo">CEO</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                        <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                      </div>
                    </div>
                  </div>
                </>
              )}

              <div className="space-y-2">
                <label className="text-xs font-bold text-[#0A1B3F] uppercase tracking-wider ml-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="email" 
                    required 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-white border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-[#0A1B3F] focus:outline-none focus:border-[#00E0FF] focus:ring-4 focus:ring-[#00E0FF]/10 transition-all font-medium placeholder-slate-300"
                    placeholder="name@company.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center ml-1">
                   <label className="text-xs font-bold text-[#0A1B3F] uppercase tracking-wider">Password</label>
                   {isSignIn && <span className="text-xs text-[#8A2BE2] font-bold cursor-pointer hover:underline">Forgot?</span>}
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="password" 
                    required 
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    className="w-full bg-white border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-[#0A1B3F] focus:outline-none focus:border-[#00E0FF] focus:ring-4 focus:ring-[#00E0FF]/10 transition-all font-medium placeholder-slate-300"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <button 
                disabled={isLoading}
                className="w-full bg-[#0A1B3F] text-white font-bold py-4 rounded-xl hover:bg-[#8A2BE2] hover:shadow-[0_10px_30px_rgba(138,43,226,0.3)] transition-all flex items-center justify-center gap-2 group relative overflow-hidden disabled:opacity-70"
              >
                {isLoading ? (
                  <span className="animate-pulse">Authenticating...</span>
                ) : (
                  <>
                    <span className="relative z-10">{isSignIn ? 'Access Portal' : 'Start Journey'}</span>
                    <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
                <div className="absolute inset-0 bg-gradient-to-r from-[#00E0FF] to-[#8A2BE2] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
            </form>

            <div className="relative my-8 text-center">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200"></div></div>
              <span className="relative bg-[#FDFDFD] px-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Or Continue With</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-2 py-3 border border-slate-200 rounded-xl hover:bg-white hover:border-[#0A1B3F] transition-all font-bold text-[#0A1B3F] text-sm">
                <Chrome size={18} /> Google
              </button>
              <button className="flex items-center justify-center gap-2 py-3 border border-slate-200 rounded-xl hover:bg-white hover:border-[#0A1B3F] transition-all font-bold text-[#0A1B3F] text-sm">
                <Github size={18} /> GitHub
              </button>
            </div>

            <div className="mt-8 text-center text-sm font-medium text-slate-500">
              {isSignIn ? "Don't have an account? " : "Already have an account? "}
              <button onClick={toggleMode} className="text-[#00E0FF] font-bold hover:underline">
                {isSignIn ? 'Join Now' : 'Log In'}
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Auth;
