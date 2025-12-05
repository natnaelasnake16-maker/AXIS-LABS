
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface ProgressData {
  [courseId: string]: {
    completedModules: number[]; // Array of module indices
    completedChapters: string[]; // Array of chapter IDs or indices "moduleIdx-chapterIdx"
    progress: number; // Percentage 0-100
    lastAccessed: string; // Timestamp
  }
}

interface ProgressContextType {
  progress: ProgressData;
  markChapterComplete: (courseId: string, moduleIdx: number, chapterIdx: number, totalChapters: number) => void;
  getCourseProgress: (courseId: string) => number;
  isChapterCompleted: (courseId: string, moduleIdx: number, chapterIdx: number) => boolean;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<ProgressData>({});

  // Load from local storage
  useEffect(() => {
    const stored = localStorage.getItem('axis_progress');
    if (stored) {
      try {
        setProgress(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse progress", e);
      }
    }
  }, []);

  const saveProgress = (newProgress: ProgressData) => {
    setProgress(newProgress);
    localStorage.setItem('axis_progress', JSON.stringify(newProgress));
  };

  const markChapterComplete = (courseId: string, moduleIdx: number, chapterIdx: number, totalChapters: number) => {
    const current = progress[courseId] || { completedModules: [], completedChapters: [], progress: 0, lastAccessed: '' };
    const chapterId = `${moduleIdx}-${chapterIdx}`;
    
    if (!current.completedChapters.includes(chapterId)) {
      const newCompletedChapters = [...current.completedChapters, chapterId];
      // Simple calc: percent = completed / total * 100
      // We need total chapters for the WHOLE course to be accurate, but passed param helps simple calc
      // For now, let's assume totalChapters passed is accurate for the whole course or handle locally
      
      const newPercent = Math.min(100, Math.round((newCompletedChapters.length / totalChapters) * 100));
      
      const updatedEntry = {
        ...current,
        completedChapters: newCompletedChapters,
        progress: newPercent,
        lastAccessed: new Date().toISOString()
      };

      saveProgress({ ...progress, [courseId]: updatedEntry });
    }
  };

  const getCourseProgress = (courseId: string) => {
    return progress[courseId]?.progress || 0;
  };

  const isChapterCompleted = (courseId: string, moduleIdx: number, chapterIdx: number) => {
    const id = `${moduleIdx}-${chapterIdx}`;
    return progress[courseId]?.completedChapters.includes(id) || false;
  };

  return (
    <ProgressContext.Provider value={{ progress, markChapterComplete, getCourseProgress, isChapterCompleted }}>
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (context === undefined) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};
