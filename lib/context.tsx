'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, translations } from './i18n';

export interface UserData {
  fullName: string;
  nickname: string;
  phone: string;
  email: string;
  isLoggedIn: boolean;
}

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (path: string) => string;
  user: UserData;
  setUser: (userData: Partial<UserData>) => void;
  logout: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

const defaultUser: UserData = {
  fullName: '',
  nickname: '',
  phone: '',
  email: '',
  isLoggedIn: false,
};

const defaultContextValue: LanguageContextType = {
  language: 'en',
  setLanguage: () => {},
  t: (path: string) => path,
  user: defaultUser,
  setUser: () => {},
  logout: () => {},
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');
  const [user, setUserState] = useState<UserData>(defaultUser);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Load from localStorage if available
    try {
      const savedLanguage = localStorage.getItem('wakasafe-language') as Language;
      if (savedLanguage && ['en', 'ig', 'pid'].includes(savedLanguage)) {
        setLanguageState(savedLanguage);
      }
      
      const savedUser = localStorage.getItem('wakasafe-user');
      if (savedUser) {
        setUserState(JSON.parse(savedUser));
      }
    } catch (e) {
      // localStorage not available, use default
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('wakasafe-language', lang);
    } catch (e) {
      // localStorage not available
    }
  };

  const setUser = (userData: Partial<UserData>) => {
    const updatedUser = { ...user, ...userData };
    setUserState(updatedUser);
    try {
      localStorage.setItem('wakasafe-user', JSON.stringify(updatedUser));
    } catch (e) {
      // localStorage not available
    }
  };

  const logout = () => {
    setUserState(defaultUser);
    try {
      localStorage.removeItem('wakasafe-user');
    } catch (e) {
      // localStorage not available
    }
  };

  const t = (path: string): string => {
    const keys = path.split('.');
    let current: any = translations[language];

    for (const key of keys) {
      if (current && typeof current === 'object' && key in current) {
        current = current[key];
      } else {
        return path; // Return path if translation not found
      }
    }

    return typeof current === 'string' ? current : path;
  };

  const contextValue = mounted ? { language, setLanguage, t, user, setUser, logout } : defaultContextValue;

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    return defaultContextValue;
  }
  return context;
}
