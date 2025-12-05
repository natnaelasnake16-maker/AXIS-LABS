
import React from 'react';

export enum ViewState {
  HOME = 'HOME',
  SERVICES = 'SERVICES',
  LEARN = 'LEARN',
  COMMUNITY = 'COMMUNITY',
  CONTACT = 'CONTACT',
  COURSE_DETAIL = 'COURSE_DETAIL',
  LEARNING_PORTAL = 'LEARNING_PORTAL',
  ABOUT = 'ABOUT',
  SIGN_IN = 'SIGN_IN',
  SIGN_UP = 'SIGN_UP',
  PROFILE = 'PROFILE',
  ADMIN = 'ADMIN'
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  category: 'STARTUP' | 'ERP' | 'AI' | 'AUTOMATION';
  features: string[];
}

export interface CourseItem {
  id: string;
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  category: string;
  thumbnail: string;
  description?: string;
  modules?: { title: string; desc: string }[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}
