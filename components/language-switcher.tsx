'use client'

import { useState } from 'react'
import { translations } from '@/lib/i18n/translations'

export function LanguageSwitcher() {
  const [language, setLanguage] = useState<string>('en')

  const languages = Object.keys(translations)
  const flags: Record<string, string> = {
    en: '🇬🇧',
    es: '🇪🇸',
    fr: '🇫🇷',
    de: '🇩🇪',
    ja: '🇯🇵',
    zh: '🇨🇳',
  }

  return (
    <div className="space-y-6">
      {/* Language Selector */}
      <div className="p-6 border border-amber-200 dark:border-amber-800 rounded-lg bg-amber-50 dark:bg-amber-950">
        <p className="font-semibold mb-4">{translations[language].selectLanguage}</p>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
          {languages.map((lang) => (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              className={`p-3 rounded font-semibold transition-all ${
                language === lang
                  ? 'bg-amber-600 text-white shadow-lg'
                  : 'bg-white dark:bg-black/40 hover:bg-amber-100 dark:hover:bg-amber-900'
              }`}
            >
              <div className="text-xl mb-1">{flags[lang]}</div>
              <div className="text-xs">{lang.toUpperCase()}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Translation Display */}
      <div className="space-y-4">
        <div className="p-6 border border-amber-300 dark:border-amber-700 rounded-lg bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950 dark:to-orange-950">
          <p className="text-sm font-mono text-amber-600 dark:text-amber-400 mb-2">
            Current Language: <span className="font-bold">{language.toUpperCase()}</span>
          </p>
          <h3 className="text-2xl font-bold text-amber-900 dark:text-amber-100 mb-2">
            {translations[language].welcome}
          </h3>
          <p className="text-amber-700 dark:text-amber-300">
            {translations[language].description}
          </p>
        </div>

        {/* Key Phrases */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {['hello', 'about', 'features', 'contact'].map((key) => (
            <div key={key} className="p-4 border border-amber-200 dark:border-amber-800 rounded">
              <p className="text-xs font-mono text-foreground/50 mb-1">{key}</p>
              <p className="font-semibold text-amber-900 dark:text-amber-100">
                {translations[language][key as keyof typeof translations['en']]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
