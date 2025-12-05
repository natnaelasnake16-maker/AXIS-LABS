
import React from 'react';
import { CourseItem, ViewState } from '../types';
import { Play, Award, Star, Clock } from 'lucide-react';

interface LearnGrowProps {
  setView?: (view: ViewState) => void;
  setSelectedCourse?: (courseId: string) => void;
}

const LearnGrow: React.FC<LearnGrowProps> = ({ setView, setSelectedCourse }) => {
  const courses: CourseItem[] = [
    {
      id: 'c1',
      title: 'AI Agents: Foundations',
      level: 'Beginner',
      duration: '6 Modules',
      category: 'AI',
      thumbnail: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=600&auto=format&fit=crop',
      description: 'A comprehensive introduction to AI agents, their architecture, and real-world business applications.'
    },
    {
      id: 'c4',
      title: 'Workflow Automation: Concept to Production',
      level: 'Intermediate',
      duration: '6 Modules',
      category: 'Automation',
      thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=600&auto=format&fit=crop',
      description: 'Master the art of building scalable automated workflows using Zapier, Make, and AI agents.'
    },
    {
      id: 'c2',
      title: 'AI Agents: From Concept to Code',
      level: 'Advanced',
      duration: '10 Lessons',
      category: 'AI',
      thumbnail: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=600&auto=format&fit=crop',
      description: 'Build real, deployable AI agents using Python, LLMs, and agentic frameworks like Semantic Kernel.'
    },
    {
      id: 'c3',
      title: 'Startup Branding Speedrun',
      level: 'Beginner',
      duration: '1 Week',
      category: 'Design',
      thumbnail: 'https://images.unsplash.com/photo-1558655146-d09347e0c766?q=80&w=600&auto=format&fit=crop',
      description: 'Create a compelling brand identity and visual system in just 7 days.'
    }
  ];

  const handleCourseClick = (id: string) => {
    if (setSelectedCourse && setView) {
      setSelectedCourse(id);
      setView(ViewState.COURSE_DETAIL);
    }
  };

  return (
    <div className="py-16 md:py-24 px-4 md:px-6 bg-[#FDFDFD] relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[1000px] h-[600px] md:h-[1000px] bg-grid-tech opacity-30 pointer-events-none rounded-full mask-radial" />

      <div className="container mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0A1B3F]/5 border border-[#0A1B3F]/10 mb-4">
               <Award size={14} className="text-[#0A1B3F]" />
               <span className="text-[#0A1B3F] font-bold text-xs uppercase tracking-wider">Axis Academy</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-[#0A1B3F] mb-4">
              Certification Programs
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-sm md:text-base">
              Join a vetted network of high-performance builders. Acquire futuristic skills, pass the challenge, and unlock paid opportunities.
            </p>
        </div>

        {/* Course Catalog */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {courses.map((course) => (
            <div 
              key={course.id} 
              onClick={() => handleCourseClick(course.id)}
              className="group glass-card-depth p-3 md:p-4 rounded-3xl hover:-translate-y-2 transition-transform duration-300 cursor-pointer border border-[#0A1B3F]/10"
            >
              <div className="h-40 md:h-48 rounded-2xl overflow-hidden relative mb-4">
                <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-[#0A1B3F]/20 group-hover:bg-transparent transition-colors" />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-xs font-bold text-[#0A1B3F] flex items-center gap-1">
                   <Star size={10} className="fill-[#D5FF2F] text-[#D5FF2F]" /> {course.level}
                </div>
              </div>
              
              <div className="px-2 pb-2">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8A2BE2]">{course.category}</span>
                  <span className="text-xs text-slate-400 font-medium flex items-center gap-1"><Clock size={12}/> {course.duration}</span>
                </div>
                <h4 className="text-base md:text-lg font-bold text-[#0A1B3F] mb-4">{course.title}</h4>
                <div className="flex items-center justify-between">
                   <button className="w-8 h-8 rounded-full bg-[#0A1B3F] flex items-center justify-center text-white group-hover:bg-[#00E0FF] group-hover:text-[#0A1B3F] transition-colors">
                     <Play size={14} className="ml-0.5" />
                   </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default LearnGrow;
