
// Mock Authentication Service
import { ViewState } from '../types';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'developer' | 'founder' | 'ceo' | 'admin';
  avatar?: string;
  joined: string;
}

const MOCK_USERS: User[] = [
  {
    id: 'u1',
    name: 'Alex Chen',
    email: 'alex@example.com',
    role: 'developer',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop',
    joined: 'March 2025'
  },
  {
    id: 'admin1',
    name: 'System Admin',
    email: 'admin@axislabs.com',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop',
    joined: 'Jan 2024'
  }
];

export const login = async (email: string, password: string): Promise<User> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simple mock validation
      if (password.length < 6) {
        reject(new Error('Password must be at least 6 characters'));
        return;
      }
      
      const user = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (user) {
        resolve(user);
      } else {
        // For demo purposes, create a session for any valid email if not found in mock DB
        if (email.includes('@')) {
             resolve({
                id: `u${Date.now()}`,
                name: email.split('@')[0],
                email: email,
                role: 'student', // Default role
                joined: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
             });
        } else {
            reject(new Error('Invalid email or password'));
        }
      }
    }, 1000);
  });
};

export const register = async (data: { name: string; email: string; password: string; role: string }): Promise<User> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (data.password.length < 6) {
        reject(new Error('Password too weak'));
        return;
      }
      if (!data.email.includes('@')) {
        reject(new Error('Invalid email'));
        return;
      }
      
      resolve({
        id: `u${Date.now()}`,
        name: data.name,
        email: data.email,
        role: data.role as any,
        joined: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
      });
    }, 1000);
  });
};
