import React from 'react';
import { Star } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "Founder, NovaTech",
      text: "Axis Labs completely automated our onboarding. We saved 40 hours a week.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
    },
    {
      name: "Marcus Chen",
      role: "CTO, Orbital",
      text: "The AI agents they built handle 80% of our support tickets now. Incredible.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
    },
    {
      name: "Elena Rodriguez",
      role: "Director, GreenLeaf",
      text: "Our ERP system was a mess. Axis rebuilt it into a glass-morphic beauty.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop"
    }
  ];

  return (
    <div className="py-16 md:py-24 bg-[#FDFDFD] relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-[#0A1B3F] mb-3 md:mb-4">Trusted by Innovators</h2>
          <div className="w-16 md:w-20 h-1 bg-[#00E0FF] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="glass-card-depth p-6 md:p-8 rounded-2xl md:rounded-3xl relative hover:-translate-y-2 transition-transform duration-500">
              <div className="flex gap-1 mb-4 md:mb-6 text-[#D5FF2F]">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-slate-600 mb-6 md:mb-8 italic leading-relaxed text-sm md:text-base">"{t.text}"</p>
              
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full p-1 bg-gradient-to-br from-[#00E0FF] to-[#8A2BE2]">
                  <img src={t.image} alt={t.name} className="w-full h-full rounded-full object-cover border-2 border-white" />
                </div>
                <div>
                  <h4 className="font-bold text-[#0A1B3F] text-sm">{t.name}</h4>
                  <p className="text-xs text-slate-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;