
import React, { useEffect, useRef } from 'react';
import { ViewState } from '../types';
import { ArrowRight, Hexagon, Globe, Users, TrendingUp, Award, Zap, Layout, Cpu, CheckCircle, Eye, Activity, Layers } from 'lucide-react';
import { Rocket } from 'lucide-react';

interface AboutProps {
  setView: (view: ViewState) => void;
}

const About: React.FC<AboutProps> = ({ setView }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const particles: { x: number; y: number; size: number; alpha: number; speed: number }[] = [];
    const count = 50;

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2,
        alpha: Math.random() * 0.5 + 0.1,
        speed: Math.random() * 0.5 + 0.1
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      particles.forEach(p => {
        p.y -= p.speed;
        if (p.y < 0) p.y = height;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 224, 255, ${p.alpha})`;
        ctx.fill();
      });

      // Network lines
      ctx.strokeStyle = 'rgba(10, 27, 63, 0.05)';
      ctx.lineWidth = 1;
      for (let i = 0; i < count; i++) {
        for (let j = i + 1; j < count; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="min-h-screen bg-[#FDFDFD] pt-20 animate-in fade-in duration-500 overflow-hidden">
      
      {/* 1. Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#FDFDFD]" />
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00E0FF]/10 border border-[#00E0FF]/20 text-[#00E0FF] text-xs font-bold uppercase tracking-wider mb-6">
            <Globe size={14} /> Est. 2025
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-[#0A1B3F] mb-6 tracking-tight">
            We Architect <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E0FF] to-[#8A2BE2]">The Future.</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            Empowering innovators, startups, and businesses with next-level tools, AI, and learning experiences.
          </p>
          <button 
            onClick={() => document.getElementById('mission')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-[#0A1B3F] text-white rounded-full font-bold shadow-[0_10px_30px_rgba(10,27,63,0.3)] hover:scale-105 transition-transform flex items-center gap-2 mx-auto"
          >
            Explore Our Vision <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* 2. Mission & Vision */}
      <section id="mission" className="py-20 bg-white relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Mission */}
            <div className="glass-premium p-10 rounded-[2.5rem] relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#8A2BE2]/5 rounded-full blur-[60px] group-hover:bg-[#8A2BE2]/10 transition-colors" />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-[#8A2BE2] flex items-center justify-center text-white mb-8 shadow-lg shadow-purple-200">
                  <Zap size={28} />
                </div>
                <h2 className="text-3xl font-bold text-[#0A1B3F] mb-6">Our Mission</h2>
                <p className="text-lg text-slate-500 leading-relaxed mb-8">
                  We aim to equip startups, companies, and individuals with cutting-edge AI, automation, and branding tools, creating actionable knowledge and real-world projects that bridge the gap between learning and implementation.
                </p>
                <div className="flex gap-4">
                  {['AI', 'Automation', 'Branding'].map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-[#8A2BE2]/10 text-[#8A2BE2] text-xs font-bold uppercase">{tag}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Vision */}
            <div className="glass-premium p-10 rounded-[2.5rem] relative overflow-hidden group">
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#00E0FF]/5 rounded-full blur-[60px] group-hover:bg-[#00E0FF]/10 transition-colors" />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-[#00E0FF] flex items-center justify-center text-[#0A1B3F] mb-8 shadow-lg shadow-cyan-200">
                  <Globe size={28} />
                </div>
                <h2 className="text-3xl font-bold text-[#0A1B3F] mb-6">Our Vision</h2>
                <p className="text-lg text-slate-500 leading-relaxed mb-8">
                  To become the premier platform where innovation, AI, and practical learning converge — enabling anyone to create, automate, and scale impactful projects across the globe.
                </p>
                <div className="flex items-center gap-2 text-[#0A1B3F] font-bold">
                  <div className="w-2 h-2 rounded-full bg-[#00E0FF] animate-pulse" /> Global Reach
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. What We Do */}
      <section className="py-20 bg-[#FDFDFD]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[#00E0FF] font-bold tracking-widest text-xs uppercase mb-4 block">Our Ecosystem</span>
            <h2 className="text-4xl font-bold text-[#0A1B3F]">What We Do</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Rocket size={24} />, title: "Startup Kits", desc: "Visual identity, MVP, messaging, company profile.", color: "text-[#8A2BE2]", bg: "bg-[#8A2BE2]/10" },
              { icon: <Cpu size={24} />, title: "AI Agents", desc: "Custom AI tools, agents, task automation.", color: "text-[#00E0FF]", bg: "bg-[#00E0FF]/10" },
              { icon: <Layout size={24} />, title: "ERP Systems", desc: "Efficient enterprise resource planning.", color: "text-[#0A1B3F]", bg: "bg-[#0A1B3F]/10" },
              { icon: <Award size={24} />, title: "Academy", desc: "Hands-on AI and business skill development.", color: "text-[#D5FF2F]", bg: "bg-[#D5FF2F]/20" },
            ].map((item, i) => (
               <div key={i} className="glass-card-depth p-8 rounded-3xl hover:-translate-y-2 transition-transform duration-300">
                 <div className={`w-12 h-12 rounded-xl ${item.bg} ${item.color} flex items-center justify-center mb-6`}>
                   {item.icon}
                 </div>
                 <h3 className="font-bold text-xl text-[#0A1B3F] mb-3">{item.title}</h3>
                 <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
               </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Timeline */}
      <section className="py-20 bg-white border-y border-slate-100">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-[#0A1B3F] mb-12 text-center">Our Journey</h2>
          <div className="max-w-4xl mx-auto space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
            {[
              { year: '2023', title: 'The Inception', desc: 'Axis Labs founded with a vision to democratize AI tools.' },
              { year: '2024', title: 'Platform Launch', desc: 'Released the first version of our Startup Builder Kit.' },
              { year: '2025', title: 'Global Expansion', desc: 'Launched Axis Academy and the AI Sandbox.' },
            ].map((item, i) => (
              <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-slate-200 group-hover:bg-[#00E0FF] transition-colors shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                   <div className="w-2 h-2 rounded-full bg-white" />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-premium p-6 rounded-2xl">
                  <span className="text-xs font-bold text-[#00E0FF] mb-1 block">{item.year}</span>
                  <h3 className="font-bold text-[#0A1B3F] mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Core Values (Replaces Team) */}
      <section className="py-20 bg-[#FDFDFD]">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-[#0A1B3F] mb-12 text-center">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { 
                title: 'Innovation First', 
                desc: "We don't just follow trends; we build the tools that define them. Every feature we ship pushes the boundary.",
                icon: <Zap size={24} />,
                color: "text-[#00E0FF]",
                grad: "from-[#00E0FF]/20 to-[#00E0FF]/5"
              },
              { 
                title: 'Radical Transparency', 
                desc: "Open source thinking applied to business. We believe in clear processes and no black boxes.",
                icon: <Eye size={24} />,
                color: "text-[#8A2BE2]",
                grad: "from-[#8A2BE2]/20 to-[#8A2BE2]/5"
              },
              { 
                title: 'Speed & Precision', 
                desc: "Shipping fast shouldn't mean breaking things. We balance velocity with architectural elegance.",
                icon: <Layers size={24} />,
                color: "text-[#0A1B3F]",
                grad: "from-[#0A1B3F]/20 to-[#0A1B3F]/5"
              },
            ].map((value, i) => (
              <div key={i} className="glass-premium p-8 rounded-3xl relative overflow-hidden group border border-[#0A1B3F]/5 hover:border-[#00E0FF]/30 transition-all">
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${value.grad} rounded-full blur-[40px] -mr-10 -mt-10`} />
                
                <div className={`w-12 h-12 rounded-xl bg-white flex items-center justify-center ${value.color} shadow-sm mb-6 relative z-10`}>
                  {value.icon}
                </div>
                
                <h3 className="font-bold text-[#0A1B3F] text-xl mb-4 relative z-10">{value.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed relative z-10 font-medium">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Stats & CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#0A1B3F]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#00E0FF]/20 rounded-full blur-[100px]" />
        
        <div className="container mx-auto px-6 relative z-10 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 text-center">
            {[
              { val: '500+', label: 'Projects Shipped' },
              { val: '2.5k', label: 'Students Trained' },
              { val: '150+', label: 'AI Agents Live' },
              { val: '98%', label: 'Success Rate' },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-4xl md:text-5xl font-bold text-[#00E0FF] mb-2">{stat.val}</div>
                <div className="text-sm font-bold text-slate-400 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="glass-premium bg-white/10 border-white/20 p-12 rounded-[3rem] text-center max-w-4xl mx-auto backdrop-blur-xl">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Become a Part of Our Mission</h2>
            <p className="text-slate-300 text-lg mb-10 max-w-2xl mx-auto">
              Collaborate, learn, and build the future with us. Whether you're a startup founder or a builder, there's a place for you at Axis Labs.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
               <button 
                 onClick={() => setView(ViewState.CONTACT)}
                 className="px-8 py-4 bg-[#00E0FF] text-[#0A1B3F] rounded-full font-bold hover:bg-white transition-colors flex items-center justify-center gap-2"
               >
                 Get Started <ArrowRight size={18} />
               </button>
               <button 
                 onClick={() => setView(ViewState.LEARN)}
                 className="px-8 py-4 bg-transparent border border-white/30 text-white rounded-full font-bold hover:bg-white/10 transition-colors"
               >
                 Explore Courses
               </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
