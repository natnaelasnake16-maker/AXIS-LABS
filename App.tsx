
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesHub from './components/ServicesHub';
import LearnGrow from './components/LearnGrow';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AiAssistant from './components/AiAssistant';
import Testimonials from './components/Testimonials';
import CourseDetail from './components/CourseDetail';
import LearningPortal from './components/LearningPortal';
import About from './components/About';
import Auth from './components/Auth';
import Profile from './components/Profile';
import AdminDashboard from './components/AdminDashboard';
import Legal from './components/Legal';
import ErrorBoundary from './components/ErrorBoundary';
import { ViewState, CourseItem } from './types';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ProgressProvider } from './contexts/ProgressContext';

// Inner App Component to use Context
const AxisApp: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.HOME);
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const { user, isAuthenticated, isAdmin } = useAuth();

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Simple SEO / Metadata update
    let title = "AXIS LABS | Build. Automate. Scale.";
    if (currentView === ViewState.SERVICES) title = "Services | Axis Labs";
    if (currentView === ViewState.LEARN) title = "Academy | Axis Labs";
    if (currentView === ViewState.SIGN_IN) title = "Login | Axis Labs";
    document.title = title;
    
  }, [currentView]);

  // Route Guard Logic
  useEffect(() => {
    if (currentView === ViewState.PROFILE && !isAuthenticated) {
      setCurrentView(ViewState.SIGN_IN);
    }
    if (currentView === ViewState.ADMIN && !isAdmin) {
      setCurrentView(ViewState.HOME);
    }
  }, [currentView, isAuthenticated, isAdmin]);

  // Course Data (Single Source of Truth)
  const COURSES: CourseItem[] = [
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

  const getSelectedCourse = (): CourseItem => {
    return COURSES.find(c => c.id === selectedCourseId) || COURSES[0];
  };

  const renderView = () => {
    switch (currentView) {
      case ViewState.HOME:
        return (
          <>
            <Hero setView={setCurrentView} />
            <ServicesHub setView={setCurrentView} />
            <LearnGrow setView={setCurrentView} setSelectedCourse={setSelectedCourseId} />
            <Testimonials />
            <Contact />
          </>
        );
      case ViewState.SERVICES:
        return <ServicesHub setView={setCurrentView} />;
      case ViewState.LEARN:
      case ViewState.COMMUNITY: 
        return <LearnGrow setView={setCurrentView} setSelectedCourse={setSelectedCourseId} />;
      case ViewState.CONTACT:
        return <Contact />;
      case ViewState.ABOUT:
        return <About setView={setCurrentView} />;
      case ViewState.COURSE_DETAIL:
        return <CourseDetail course={getSelectedCourse()} onBack={() => setCurrentView(ViewState.LEARN)} setView={setCurrentView} />;
      case ViewState.LEARNING_PORTAL:
        return isAuthenticated ? (
          <LearningPortal course={getSelectedCourse()} setView={setCurrentView} />
        ) : (
          <Auth initialMode={ViewState.SIGN_IN} setView={setCurrentView} />
        );
      case ViewState.SIGN_IN:
        return <Auth initialMode={ViewState.SIGN_IN} setView={setCurrentView} />;
      case ViewState.SIGN_UP:
        return <Auth initialMode={ViewState.SIGN_UP} setView={setCurrentView} />;
      case ViewState.PROFILE:
        return <Profile setView={setCurrentView} />;
      case ViewState.ADMIN:
        return isAdmin ? <AdminDashboard setView={setCurrentView} /> : <Hero setView={setCurrentView} />;
      // Legal Pages (Mock ViewStates or handled here if enum extended, otherwise generic fallback)
      default:
        // Handle explicit enum cases if added later, for now fallback to Home
        return <Hero setView={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-[#0A1B3F] selection:bg-[#00E0FF] selection:text-[#0A1B3F] overflow-hidden relative font-sans">
      {/* Show Navbar on all pages except Learning Portal (Immersive) and Admin */}
      {currentView !== ViewState.LEARNING_PORTAL && currentView !== ViewState.ADMIN && (
         <Navbar currentView={currentView} setView={setCurrentView} />
      )}
      
      <main className="relative z-10">
        <ErrorBoundary>
          {renderView()}
        </ErrorBoundary>
      </main>

      {/* Hide Footer on Auth/Learning/Profile/Admin pages */}
      {currentView !== ViewState.COURSE_DETAIL && currentView !== ViewState.LEARNING_PORTAL && currentView !== ViewState.ABOUT && currentView !== ViewState.SIGN_IN && currentView !== ViewState.SIGN_UP && currentView !== ViewState.PROFILE && currentView !== ViewState.ADMIN && (
         <Footer setView={setCurrentView} />
      )}
      
      {/* Hide Assistant on Auth/Profile/Admin pages */}
      {currentView !== ViewState.SIGN_IN && currentView !== ViewState.SIGN_UP && currentView !== ViewState.PROFILE && currentView !== ViewState.ADMIN && (
         <AiAssistant />
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <ProgressProvider>
        <AxisApp />
      </ProgressProvider>
    </AuthProvider>
  );
}

export default App;
