import React from 'react';
import { CourseItem, ViewState } from '../types';
import { ArrowLeft, CheckCircle, Clock, BookOpen, User, Play, Star, ChevronDown, Lock, Award } from 'lucide-react';

interface CourseDetailProps {
  course: CourseItem;
  onBack: () => void;
  setView: (view: ViewState) => void;
}

const CourseDetail: React.FC<CourseDetailProps> = ({ course, onBack, setView }) => {
  // Theme based on category
  const getTheme = () => {
    switch (course.category) {
      case 'AI': return { bg: 'from-[#00E0FF]/10', accent: 'text-[#00E0FF]', border: 'border-[#00E0FF]/30', glow: 'shadow-[#00E0FF]/20' };
      case 'Business': return { bg: 'from-[#0A1B3F]/10', accent: 'text-[#0A1B3F]', border: 'border-[#0A1B3F]/30', glow: 'shadow-[#0A1B3F]/20' };
      case 'Design': return { bg: 'from-[#8A2BE2]/10', accent: 'text-[#8A2BE2]', border: 'border-[#8A2BE2]/30', glow: 'shadow-[#8A2BE2]/20' };
      default: return { bg: 'from-slate-100', accent: 'text-slate-700', border: 'border-slate-200', glow: 'shadow-slate-200' };
    }
  };

  const theme = getTheme();

  return (
    <div className="min-h-screen bg-[#FDFDFD] pt-24 pb-20 animate-in fade-in slide-in-from-bottom-5 duration-500">
      
      {/* Back Nav */}
      <div className="container mx-auto px-4 md:px-6 mb-8">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-[#0A1B3F] transition-colors font-medium text-sm"
        >
          <ArrowLeft size={16} /> Back to Academy
        </button>
      </div>

      {/* Hero Section */}
      <div className="container mx-auto px-4 md:px-6 mb-16 md:mb-24">
        <div className={`glass-premium p-8 md:p-12 rounded-[2.5rem] relative overflow-hidden border ${theme.border}`}>
           <div className={`absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl ${theme.bg} to-transparent rounded-full blur-[80px] pointer-events-none`} />
           
           <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
             <div>
               <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-100 shadow-sm text-xs font-bold uppercase tracking-wider mb-6 ${theme.accent}`}>
                 {course.category} Track
               </div>
               <h1 className="text-4xl md:text-6xl font-bold text-[#0A1B3F] mb-6 leading-tight">
                 {course.title}
               </h1>
               <p className="text-lg text-slate-500 mb-8 leading-relaxed max-w-xl">
                 {course.description || "Master the fundamental skills required to build scalable systems in this comprehensive certification program."}
               </p>
               
               <div className="flex flex-wrap gap-4 mb-10">
                 <div className="flex items-center gap-2 text-sm font-bold text-[#0A1B3F] bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-100">
                   <Clock size={16} className={theme.accent} /> {course.duration}
                 </div>
                 <div className="flex items-center gap-2 text-sm font-bold text-[#0A1B3F] bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-100">
                   <Star size={16} className="text-[#D5FF2F] fill-[#D5FF2F]" /> {course.level}
                 </div>
                 <div className="flex items-center gap-2 text-sm font-bold text-[#0A1B3F] bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-100">
                   <Award size={16} className={theme.accent} /> Certification
                 </div>
               </div>

               <button 
                 onClick={() => setView(ViewState.LEARNING_PORTAL)}
                 className={`px-8 py-4 bg-[#0A1B3F] text-white rounded-xl font-bold text-lg hover:shadow-xl hover:scale-105 transition-all flex items-center gap-3 ${theme.glow}`}
               >
                 Enroll Now <Play size={20} fill="currentColor" />
               </button>
             </div>

             <div className="relative h-[300px] md:h-[400px] rounded-3xl overflow-hidden shadow-2xl shadow-indigo-900/10 group">
               <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
               <div className="absolute inset-0 bg-gradient-to-t from-[#0A1B3F]/60 to-transparent flex items-end p-8">
                 <div className="bg-white/90 backdrop-blur-md p-4 rounded-2xl flex items-center gap-4">
                   <div className="w-12 h-12 rounded-full bg-[#0A1B3F] flex items-center justify-center text-white">
                      <User size={20} />
                   </div>
                   <div>
                     <p className="text-xs text-slate-500 font-bold uppercase">Instructor</p>
                     <p className="font-bold text-[#0A1B3F]">Dr. Alex Vahn</p>
                   </div>
                 </div>
               </div>
             </div>
           </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="container mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-12">
          
          {/* About */}
          <section>
            <h3 className="text-2xl font-bold text-[#0A1B3F] mb-6 flex items-center gap-3">
              <BookOpen className={theme.accent} /> About this Course
            </h3>
            <div className="glass-premium p-8 rounded-3xl text-slate-600 leading-relaxed space-y-4">
              <p>
                In today's rapidly evolving digital landscape, understanding {course.title} is no longer optional—it's essential. 
                This course is designed to take you from foundational concepts to practical application in just {course.duration}.
              </p>
              <p>
                You will work on real-world projects, use industry-standard tools, and receive direct feedback on your work.
                By the end, you will be ready to deploy your own solutions.
              </p>
            </div>
          </section>

          {/* Curriculum */}
          <section>
             <h3 className="text-2xl font-bold text-[#0A1B3F] mb-6">Curriculum Overview</h3>
             <div className="space-y-4">
               {(course.modules || [
                 { title: 'Introduction & Fundamentals', desc: 'Core concepts and setup.' },
                 { title: 'Building the Architecture', desc: 'Structuring your first project.' },
                 { title: 'Advanced Implementation', desc: 'Connecting APIs and data flows.' },
                 { title: 'Final Capstone Project', desc: 'Deploy and present your work.' }
               ]).map((mod, i) => (
                 <div key={i} className="glass-card-depth p-5 rounded-2xl group cursor-pointer hover:border-[#00E0FF]/30 transition-all">
                   <div className="flex justify-between items-center">
                     <div className="flex items-center gap-4">
                       <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${i === 0 ? 'bg-[#00E0FF] text-[#0A1B3F]' : 'bg-slate-100 text-slate-400'}`}>
                         {i + 1}
                       </div>
                       <div>
                         <h4 className="font-bold text-[#0A1B3F] group-hover:text-[#00E0FF] transition-colors">{mod.title}</h4>
                         <p className="text-sm text-slate-500">{mod.desc}</p>
                       </div>
                     </div>
                     <div className="text-slate-300">
                       {i === 0 ? <CheckCircle size={20} className="text-[#00E0FF]" /> : <Lock size={18} />}
                     </div>
                   </div>
                 </div>
               ))}
             </div>
          </section>

        </div>

        {/* Sidebar */}
        <div className="space-y-8">
           <div className="glass-premium p-6 rounded-3xl sticky top-24">
             <h4 className="font-bold text-[#0A1B3F] mb-4">What you'll learn</h4>
             <ul className="space-y-3">
               {[
                 'Architect scalable systems',
                 'Integrate 3rd party APIs',
                 'Debug complex workflows',
                 'Deploy to production',
                 'Security best practices'
               ].map((item, i) => (
                 <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                   <CheckCircle size={16} className={`shrink-0 mt-0.5 ${theme.accent}`} />
                   {item}
                 </li>
               ))}
             </ul>
           </div>
        </div>

      </div>

    </div>
  );
};

export default CourseDetail;