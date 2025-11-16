'use client'

import { useState, useEffect } from 'react'
import { LANGUAGES, type Language } from '@/lib/i18n/config'

export function LanguageSelector() {
  const [language, setLanguage] = useState<Language>('en')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem('language') as Language
    if (saved && saved in LANGUAGES) {
      setLanguage(saved)
    }
  }, [])

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem('language', lang)
    window.dispatchEvent(new CustomEvent('language-change', { detail: { language: lang } }))
  }

  if (!mounted) return null

  return (
    <div className="flex gap-2 items-center">
      {Object.entries(LANGUAGES).map(([key, { flag, name }]) => (
        <button
          key={key}
          onClick={() => handleLanguageChange(key as Language)}
          className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
            language === key
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted hover:bg-muted/80'
          }`}
          title={name}
        >
          {flag}
        </button>
      ))}
    </div>
  )
}
