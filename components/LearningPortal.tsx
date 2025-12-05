
import React, { useState, useEffect } from 'react';
import { ViewState, CourseItem } from '../types';
import { ArrowLeft, Play, CheckCircle, Lock, Menu, ChevronRight, Code, FileText, Video, Award } from 'lucide-react';
import { useProgress } from '../contexts/ProgressContext';

interface LearningPortalProps {
  course: CourseItem;
  setView: (view: ViewState) => void;
}

// Curriculum Data Structure
const CURRICULUM_DATA: Record<string, any> = {
  // Foundations Course
  'c1': {
    title: 'AI Agents: Foundations',
    modules: [
      {
        title: 'Introduction to AI Agents',
        chapters: [
          { title: 'What Are AI Agents?', duration: '10m', type: 'video' },
          { title: 'What Can AI Agents Do Today?', duration: '15m', type: 'video' },
          { title: 'The Modern AI Landscape', duration: '12m', type: 'text' },
          { title: 'Real-World Opportunities', duration: '8m', type: 'text' },
          { title: 'Course Roadmap', duration: '5m', type: 'text' }
        ]
      },
      {
        title: 'Core Concepts & Architecture',
        chapters: [
          { title: 'The Anatomy of an AI Agent', duration: '20m', type: 'video' },
          { title: 'Prompt Engineering Simplified', duration: '25m', type: 'lab' },
          { title: 'Agent Workflows', duration: '15m', type: 'video' },
          { title: 'Inputs & Outputs', duration: '10m', type: 'text' },
          { title: 'Choosing the Right Tools', duration: '15m', type: 'text' }
        ]
      },
      {
        title: 'Building with ChatGPT',
        chapters: [
          { title: 'Introduction to ChatGPT Agents', duration: '15m', type: 'video' },
          { title: 'Building Your First AI Agent', duration: '30m', type: 'lab' },
          { title: 'Creating a Multi-Step Agent', duration: '20m', type: 'video' },
          { title: 'Adding External Tools', duration: '25m', type: 'lab' },
          { title: 'Testing & Debugging', duration: '20m', type: 'lab' }
        ]
      }
    ]
  },
  // Advanced Course
  'c2': {
    title: 'AI Agents: From Concept to Code',
    modules: [
      {
        title: 'Fundamentals & Components',
        chapters: [
          { title: 'Agent Architecture Deep Dive', duration: '20m', type: 'video' },
          { title: 'Environment Setup (Python/Jupyter)', duration: '30m', type: 'lab' },
          { title: 'Building a Simple Decision Agent', duration: '45m', type: 'code' }
        ]
      },
      {
        title: 'Agentic Frameworks',
        chapters: [
          { title: 'Semantic Kernel vs AutoGen', duration: '25m', type: 'video' },
          { title: 'Framework Selection Strategy', duration: '15m', type: 'text' },
          { title: 'Initializing Your First Framework Agent', duration: '40m', type: 'code' }
        ]
      }
    ]
  },
  // Workflow Automation (Specific Curriculum)
  'c4': {
    title: 'Workflow Automation: From Concept to Production',
    modules: [
      {
        title: 'Introduction to Workflow Automation',
        chapters: [
          { title: 'What is Workflow Automation?', duration: '10m', type: 'video' },
          { title: 'Workflow Use Cases Today', duration: '15m', type: 'text' },
          { title: 'Modern Automation Landscape', duration: '12m', type: 'video' },
          { title: 'Real-World Opportunities', duration: '10m', type: 'text' },
          { title: 'Course Roadmap', duration: '5m', type: 'text' }
        ]
      },
      {
        title: 'Core Concepts & Workflow Architecture',
        chapters: [
          { title: 'Workflow Anatomy (Trigger/Action)', duration: '20m', type: 'video' },
          { title: 'Workflow Design Patterns', duration: '25m', type: 'text' },
          { title: 'Inputs & Outputs (Forms/API)', duration: '15m', type: 'lab' },
          { title: 'Tool Selection Strategy', duration: '15m', type: 'text' },
          { title: 'Security & Reliability', duration: '20m', type: 'text' }
        ]
      },
      {
        title: 'Building with Zapier & Make',
        chapters: [
          { title: 'Introduction to Zapier & Make', duration: '25m', type: 'video' },
          { title: 'Building Your First Workflow', duration: '35m', type: 'lab' },
          { title: 'Multi-Step Workflows & Logic', duration: '30m', type: 'lab' },
          { title: 'Integrating External Tools', duration: '25m', type: 'lab' },
          { title: 'Debugging & Optimizing', duration: '20m', type: 'text' }
        ]
      },
      {
        title: 'Integrating AI & Automation Tools',
        chapters: [
          { title: 'AI in Workflow Automation', duration: '25m', type: 'video' },
          { title: 'AI Tools Integration (Gemini/ChatGPT)', duration: '30m', type: 'lab' },
          { title: 'Combining Multiple Tools', duration: '40m', type: 'lab' },
          { title: 'Practical Workflow Projects', duration: '45m', type: 'project' }
        ]
      },
      {
        title: 'Testing, Monitoring & Deployment',
        chapters: [
          { title: 'Testing Workflows', duration: '30m', type: 'text' },
          { title: 'Monitoring & Logging', duration: '20m', type: 'video' },
          { title: 'Deployment Strategies', duration: '25m', type: 'text' },
          { title: 'Optimization & Maintenance', duration: '20m', type: 'text' },
          { title: 'Final Project', duration: '120m', type: 'project' }
        ]
      },
      {
        title: 'Careers & Business',
        chapters: [
          { title: 'Freelance Workflow Projects', duration: '25m', type: 'text' },
          { title: 'Workflow Solutions for Companies', duration: '20m', type: 'video' },
          { title: 'Startup Workflow Ideas', duration: '15m', type: 'text' },
          { title: 'Portfolio & Certification', duration: '30m', type: 'project' }
        ]
      }
    ]
  },
  // Placeholder for Startup Branding
  'c3': {
    title: 'Startup Branding Speedrun',
    modules: [
        {
            title: 'Foundations of Brand',
            chapters: [
                { title: 'Brand Identity 101', duration: '15m', type: 'video'},
                { title: 'Visual Systems', duration: '20m', type: 'text'}
            ]
        }
    ]
  }
};

const LearningPortal: React.FC<LearningPortalProps> = ({ course, setView }) => {
  const [currentModule, setCurrentModule] = useState(0);
  const [currentChapter, setCurrentChapter] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  const { markChapterComplete, isChapterCompleted, getCourseProgress } = useProgress();

  // Use the course ID to fetch specific curriculum, fallback to c1 only if ID is totally missing from map
  const curriculum = CURRICULUM_DATA[course.id] || CURRICULUM_DATA['c1'];
  
  // Flatten modules to count total chapters for percentage calc
  const totalChapters = curriculum.modules.reduce((acc: number, mod: any) => acc + mod.chapters.length, 0);

  // Safe access to chapter data
  const activeModule = curriculum.modules[currentModule];
  const activeChapterData = activeModule ? activeModule.chapters[currentChapter] : { title: 'Loading...', type: 'text', duration: '' };

  const handleNext = () => {
    // Mark current as complete
    markChapterComplete(course.id, currentModule, currentChapter, totalChapters);

    if (currentChapter < curriculum.modules[currentModule].chapters.length - 1) {
      setCurrentChapter(currentChapter + 1);
    } else if (currentModule < curriculum.modules.length - 1) {
      setCurrentModule(currentModule + 1);
      setCurrentChapter(0);
    }
  };

  const percentComplete = getCourseProgress(course.id);

  return (
    <div className="min-h-screen bg-[#FDFDFD] flex flex-col font-sans animate-in fade-in duration-500">
      
      {/* Top Bar */}
      <div className="h-16 border-b border-slate-200 bg-white/80 backdrop-blur-md flex items-center justify-between px-4 md:px-6 fixed top-0 w-full z-50">
        <div className="flex items-center gap-4">
          <button onClick={() => setView(ViewState.LEARN)} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500">
            <ArrowLeft size={20} />
          </button>
          <div className="h-6 w-px bg-slate-300 mx-2 hidden md:block" />
          <h1 className="font-bold text-[#0A1B3F] text-sm md:text-base truncate max-w-[200px] md:max-w-none">
            {curriculum.title}
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 text-xs font-bold text-[#0A1B3F]">
            <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden">
               <div className="h-full bg-[#00E0FF] transition-all duration-500" style={{ width: `${percentComplete}%` }} />
            </div>
            {percentComplete}% COMPLETE
          </div>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden p-2 text-[#0A1B3F]">
            <Menu size={24} />
          </button>
        </div>
      </div>

      <div className="flex pt-16 h-screen">
        
        {/* Sidebar Navigation */}
        <div className={`
          fixed md:relative z-40 w-80 h-full bg-white border-r border-slate-200 overflow-y-auto transition-transform duration-300
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0 md:w-0 md:opacity-0 md:overflow-hidden'}
        `}>
          <div className="p-6">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Course Map</h2>
            <div className="space-y-6">
              {curriculum.modules.map((mod: any, mIdx: number) => (
                <div key={mIdx}>
                  <h3 className="font-bold text-[#0A1B3F] text-sm mb-3 flex items-center gap-2">
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${mIdx < currentModule ? 'bg-[#00E0FF] text-white' : 'bg-slate-100 text-slate-500'}`}>
                      {mIdx < currentModule ? <CheckCircle size={12} /> : mIdx + 1}
                    </span>
                    {mod.title}
                  </h3>
                  <div className="space-y-1 ml-2 border-l-2 border-slate-100 pl-4">
                    {mod.chapters.map((chap: any, cIdx: number) => {
                      const isActive = mIdx === currentModule && cIdx === currentChapter;
                      const isCompleted = isChapterCompleted(course.id, mIdx, cIdx);
                      
                      return (
                        <button
                          key={cIdx}
                          onClick={() => {
                            setCurrentModule(mIdx);
                            setCurrentChapter(cIdx);
                            if (window.innerWidth < 768) setSidebarOpen(false);
                          }}
                          className={`w-full text-left py-2 px-3 rounded-lg text-sm transition-all flex items-center gap-3 ${
                            isActive 
                              ? 'bg-[#0A1B3F] text-white font-medium shadow-md' 
                              : 'text-slate-500 hover:bg-slate-50 hover:text-[#0A1B3F]'
                          }`}
                        >
                          {isCompleted ? (
                            <CheckCircle size={14} className="text-[#00E0FF]" />
                          ) : (
                            <div className={`w-3.5 h-3.5 rounded-full border-2 ${isActive ? 'border-[#00E0FF]' : 'border-slate-300'}`} />
                          )}
                          <span className="truncate">{chap.title}</span>
                          {chap.type === 'video' && <Video size={12} className="ml-auto opacity-50" />}
                          {chap.type === 'lab' && <Code size={12} className="ml-auto opacity-50" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto bg-[#FDFDFD] relative">
           <button 
             onClick={() => setSidebarOpen(!sidebarOpen)}
             className="hidden md:flex absolute top-4 left-4 z-30 p-2 bg-white rounded-lg shadow-sm border border-slate-200 text-slate-500 hover:text-[#0A1B3F]"
           >
             {sidebarOpen ? <ArrowLeft size={16} /> : <Menu size={16} />}
           </button>

           <div className="max-w-4xl mx-auto p-6 md:p-12 pb-32">
             
             {/* Header */}
             <div className="mb-8 animate-in slide-in-from-bottom-4 duration-500">
               <div className="flex items-center gap-2 text-[#00E0FF] font-bold text-xs uppercase tracking-wider mb-2">
                 {activeChapterData.type === 'video' && <><Video size={14} /> Video Lesson</>}
                 {activeChapterData.type === 'lab' && <><Code size={14} /> Hands-on Lab</>}
                 {activeChapterData.type === 'text' && <><FileText size={14} /> Reading</>}
                 {activeChapterData.type === 'project' && <><Award size={14} /> Capstone Project</>}
                 <span className="text-slate-300">•</span>
                 <span>{activeChapterData.duration}</span>
               </div>
               <h1 className="text-3xl md:text-4xl font-bold text-[#0A1B3F]">{activeChapterData.title}</h1>
             </div>

             {/* Dynamic Content Placeholder */}
             <div className="space-y-8 animate-in slide-in-from-bottom-8 duration-700 delay-100">
               
               {/* Video Player Style */}
               <div className="aspect-video bg-[#050A20] rounded-2xl relative group overflow-hidden shadow-2xl shadow-indigo-900/20">
                 <div className="absolute inset-0 flex items-center justify-center">
                   <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform cursor-pointer border border-white/20">
                     <Play size={32} className="text-white ml-1" fill="currentColor" />
                   </div>
                 </div>
                 <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent">
                   <p className="text-white font-medium">Preview: {activeChapterData.title}</p>
                 </div>
               </div>

               {/* Text Content */}
               <div className="prose prose-lg prose-slate max-w-none">
                 <p className="lead">
                   Welcome to <strong>{activeChapterData.title}</strong>. In this module, we will explore the key concepts and techniques required to master this topic.
                 </p>
                 <p>
                   This curriculum is designed to be modular and practical. You will learn by doing, with hands-on labs and real-world project examples integrated directly into the workflow.
                 </p>
                 
                 <div className="not-prose my-8">
                    <div className="glass-premium p-6 rounded-2xl border-l-4 border-[#00E0FF]">
                      <h4 className="font-bold text-[#0A1B3F] mb-2 flex items-center gap-2">
                        <CheckCircle size={18} className="text-[#00E0FF]" /> Key Takeaways
                      </h4>
                      <ul className="space-y-2 text-sm text-slate-600 font-medium">
                        <li>• Understand the core architectural principles</li>
                        <li>• Learn to select the right tools for the job</li>
                        <li>• Build scalable and maintainable solutions</li>
                      </ul>
                    </div>
                 </div>

                 <h3>Next Steps</h3>
                 <p>
                   Watch the video above, then proceed to the hands-on lab where we will put these concepts into practice.
                 </p>
               </div>

             </div>

             {/* Bottom Nav */}
             <div className="mt-16 flex justify-between items-center pt-8 border-t border-slate-200">
               <button 
                 disabled={currentModule === 0 && currentChapter === 0}
                 onClick={() => {
                    if (currentChapter > 0) {
                        setCurrentChapter(currentChapter - 1);
                    } else if (currentModule > 0) {
                        setCurrentModule(currentModule - 1);
                        // Go to last chapter of prev module
                        setCurrentChapter(curriculum.modules[currentModule - 1].chapters.length - 1);
                    }
                 }}
                 className="text-slate-500 font-bold text-sm hover:text-[#0A1B3F] disabled:opacity-30 flex items-center gap-2"
               >
                 Previous
               </button>
               <button 
                 onClick={handleNext}
                 className="bg-[#0A1B3F] text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:bg-[#8A2BE2] transition-all flex items-center gap-2 group"
               >
                 Mark Complete & Next <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
               </button>
             </div>

           </div>
        </div>

      </div>
    </div>
  );
};

export default LearningPortal;
