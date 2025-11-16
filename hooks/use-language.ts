'use client';

import { useState, useEffect, useCallback } from 'react';
import { dictionary } from '@/lib/i18n/dictionary';
import type { Language } from '@/lib/i18n/config';

export function useLanguage() {
  const [language, setLanguage] = useState<Language>('en');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('language') as Language | null;
    if (saved) setLanguage(saved);

    const handleLanguageChange = (e: Event) => {
      const event = e as CustomEvent<{ language: Language }>;
      setLanguage(event.detail.language);
    };

    window.addEventListener('language-change', handleLanguageChange);
    return () =>
      window.removeEventListener('language-change', handleLanguageChange);
  }, []);

  const switchLanguage = useCallback((newLanguage: Language) => {
    setLanguage(newLanguage);
    localStorage.setItem('language', newLanguage);

    // Dispatch event to notify all listeners
    if (typeof window !== 'undefined') {
      const event = new CustomEvent('language-change', {
        detail: { language: newLanguage },
      });
      window.dispatchEvent(event);
    }
  }, []);

  const t = (key: string) => {
    const keys = key.split('.');
    let value: any = dictionary[language];

    for (const k of keys) {
      value = value?.[k];
    }

    return value || key;
  };

  return { language, t, mounted, switchLanguage };
}
