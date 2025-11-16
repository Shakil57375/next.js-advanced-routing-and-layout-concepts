// Multilingual configuration with support for 4 languages
export const LANGUAGES = {
  en: { name: 'English', flag: '🇬🇧', code: 'en' },
  fr: { name: 'Français', flag: '🇫🇷', code: 'fr' },
  zh: { name: '中文', flag: '🇨🇳', code: 'zh' },
  es: { name: 'Español', flag: '🇪🇸', code: 'es' },
} as const

export type Language = keyof typeof LANGUAGES

export const DEFAULT_LANGUAGE: Language = 'en'
