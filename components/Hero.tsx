
import React, { useEffect, useRef } from 'react';
import { ArrowRight, Box, Cpu, TrendingUp, Play, Zap, Layout, Hexagon } from 'lucide-react';
import { ViewState } from '../types';

interface HeroProps {
  setView: (view: ViewState) => void;
}

const Hero: React.FC<HeroProps> = ({ setView }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    // --- Connected Network Animation ---
    
    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
    }

    const particles: Particle[] = [];
    const particleCount = width < 768 ? 40 : 80; // Adjusted for web connectivity
    const connectionDistance = width < 768 ? 120 : 200; 
    const mouse = { x: -1000, y: -1000 };

    const colors = ['#0A1B3F', '#00E0FF', '#8A2BE2'];
    
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3, // Slower for smoother web look
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 1,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Update Particles & Draw Connections
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Movement
        p.x += p.vx;
        p.y += p.vy;

        // Bounce
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Mouse Interaction
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 200) {
          const force = (200 - dist) / 200;
          const angle = Math.atan2(dy, dx);
          // Attract slightly
          p.x += Math.cos(angle) * force * 0.2;
          p.y += Math.sin(angle) * force * 0.2;
        }

        // Draw Connections
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const distX = p.x - p2.x;
          const distY = p.y - p2.y;
          const distance = Math.sqrt(distX * distX + distY * distY);

          if (distance < connectionDistance) {
            ctx.beginPath();
            const opacity = 1 - (distance / connectionDistance);
            ctx.lineWidth = opacity * 1.2;
            
            // Gradient Stroke
            const grad = ctx.createLinearGradient(p.x, p.y, p2.x, p2.y);
            grad.addColorStop(0, `rgba(10, 27, 63, ${opacity * 0.4})`); // Navy
            grad.addColorStop(1, `rgba(0, 224, 255, ${opacity * 0.4})`); // Cyan
            
            ctx.strokeStyle = grad;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Draw Nodes
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        
        // Glow effect
        if (p.color === '#00E0FF') {
            ctx.shadowBlur = 10;
            ctx.shadowColor = "rgba(0, 224, 255, 0.4)";
            ctx.fill();
            ctx.shadowBlur = 0;
        }
      }

      requestAnimationFrame(animate);
    };

    const animationId = requestAnimationFrame(animate);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="relative min-h-screen pt-28 md:pt-32 pb-16 md:pb-20 overflow-hidden bg-[#FDFDFD] flex flex-col justify-between">
      {/* Dynamic Background */}
      <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full pointer-events-none" />
      
      {/* Decorative Gradients */}
      <div className="absolute top-[-10%] right-[-10%] w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-[#00E0FF]/10 rounded-full blur-[60px] md:blur-[120px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[250px] md:w-[500px] h-[250px] md:h-[500px] bg-[#8A2BE2]/10 rounded-full blur-[50px] md:blur-[100px] pointer-events-none" />

      {/* Hero Content */}
      <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col items-center justify-center flex-grow text-center">
        
        {/* Main Glass Panel */}
        <div className="glass-frosted p-6 md:p-12 lg:p-16 rounded-[2rem] md:rounded-[3rem] max-w-5xl w-full relative animate-in fade-in zoom-in duration-1000 shadow-[0_20px_60px_-15px_rgba(10,27,63,0.15)]">
          
          <div className="absolute inset-0 rounded-[2rem] md:rounded-[3rem] shadow-[inset_0_0_20px_rgba(0,224,255,0.1)] pointer-events-none" />

          {/* Slogan Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-[#0A1B3F]/5 border border-[#0A1B3F]/10 mb-6 md:mb-8 animate-in slide-in-from-bottom-4 duration-700 delay-100">
             <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00E0FF] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00E0FF]"></span>
              </span>
             <span className="text-[10px] font-bold tracking-[0.2em] text-[#0A1B3F] uppercase">Architect The Future</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] mb-6 md:mb-8 tracking-tight text-[#0A1B3F] animate-in slide-in-from-bottom-8 duration-1000 delay-200">
            Build. <span className="text-shimmer">Automate.</span> <br />
            Scale.
          </h1>

          <p className="text-base md:text-xl text-slate-500 max-w-2xl mx-auto mb-8 md:mb-12 leading-relaxed font-medium animate-in slide-in-from-bottom-8 duration-1000 delay-300">
            Accelerate your future. The operating system for startups and high-growth companies. 
            Deploy AI agents, build custom ERPs, and automate everything.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 md:gap-6 animate-in slide-in-from-bottom-8 duration-1000 delay-500">
            <button 
              onClick={() => setView(ViewState.SERVICES)}
              className="relative group px-8 md:px-10 py-4 md:py-5 bg-[#0A1B3F] text-white rounded-full font-bold overflow-hidden transition-all active:scale-95 hover:scale-105 shadow-[0_10px_30px_rgba(10,27,63,0.3)]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#8A2BE2] to-[#00E0FF] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="relative flex items-center justify-center gap-3 text-base md:text-lg">
                Explore Services <ArrowRight size={20} />
              </span>
            </button>
            
            <button 
              onClick={() => setView(ViewState.LEARN)}
              className="px-8 md:px-10 py-4 md:py-5 glass-card-depth rounded-full font-bold text-[#0A1B3F] hover:bg-white transition-colors flex items-center justify-center gap-3 text-base md:text-lg"
            >
              <Play size={20} className="fill-[#0A1B3F]" /> Learn & Build
            </button>
          </div>
        </div>

      </div>

      {/* Featured Services Strip */}
      <div className="container mx-auto px-4 md:px-6 mt-12 md:mt-16 mb-12 md:mb-16 relative z-10 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-700">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {[
            { icon: <Box size={24} />, title: "Startup Kits", desc: "Launch in 7 days", color: "text-[#8A2BE2]", bg: "bg-[#8A2BE2]/10" },
            { icon: <Layout size={24} />, title: "Custom ERP", desc: "Scale operations", color: "text-[#0A1B3F]", bg: "bg-[#0A1B3F]/10" },
            { icon: <Cpu size={24} />, title: "AI Agents", desc: "Digital workforce", color: "text-[#00E0FF]", bg: "bg-[#00E0FF]/10" },
            { icon: <Zap size={24} />, title: "Automation", desc: "Workflow sync", color: "text-[#D5FF2F]", bg: "bg-[#D5FF2F]/20" }
          ].map((item, i) => (
            <div 
              key={i} 
              onClick={() => setView(ViewState.SERVICES)}
              className="glass-premium p-5 md:p-6 rounded-2xl md:rounded-3xl cursor-pointer hover:-translate-y-2 transition-transform duration-300 group active:scale-95 border border-[#0A1B3F]/5"
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl md:rounded-2xl ${item.bg} ${item.color} flex items-center justify-center shrink-0`}>
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-bold text-[#0A1B3F] group-hover:text-[#00E0FF] transition-colors">{item.title}</h3>
                  <p className="text-xs text-slate-500">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trusted By Carousel */}
      <div className="w-full border-t border-[#0A1B3F]/5 bg-white/40 backdrop-blur-sm py-8 overflow-hidden relative z-10 animate-in fade-in duration-1000 delay-1000">
         <div className="container mx-auto px-6 mb-4">
             <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-400">Trusted by</p>
         </div>
         <div className="flex w-max animate-scroll-infinite gap-16 px-16 items-center">
             {[...Array(2)].map((_, i) => (
               <React.Fragment key={i}>
                 <div className="flex items-center gap-3 opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-pointer h-10 px-4">
                    <Hexagon className="text-[#0A1B3F]" size={28} /> <span className="font-bold text-lg text-[#0A1B3F]">Acme<span className="font-light">Corp</span></span>
                 </div>
                 <div className="flex items-center gap-3 opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-pointer h-10 px-4">
                    <Zap className="text-[#00E0FF]" size={28} /> <span className="font-bold text-lg text-[#0A1B3F]">Volt<span className="font-light">Energy</span></span>
                 </div>
                 <div className="flex items-center gap-3 opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-pointer h-10 px-4">
                    <Box className="text-[#8A2BE2]" size={28} /> <span className="font-bold text-lg text-[#0A1B3F]">Cube<span className="font-light">Systems</span></span>
                 </div>
                 <div className="flex items-center gap-3 opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-pointer h-10 px-4">
                    <Cpu className="text-[#0A1B3F]" size={28} /> <span className="font-bold text-lg text-[#0A1B3F]">Neural<span className="font-light">Net</span></span>
                 </div>
                 <div className="flex items-center gap-3 opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-pointer h-10 px-4">
                    <Layout className="text-[#D5FF2F]" size={28} /> <span className="font-bold text-lg text-[#0A1B3F]">Grid<span className="font-light">Dynamics</span></span>
                 </div>
                 <div className="flex items-center gap-3 opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-pointer h-10 px-4">
                    <TrendingUp className="text-[#00E0FF]" size={28} /> <span className="font-bold text-lg text-[#0A1B3F]">Apex<span className="font-light">Growth</span></span>
                 </div>
               </React.Fragment>
             ))}
         </div>
      </div>

    </div>
  );
};

export default Hero;
