'use client'

import { Card } from '@/components/ui/card'
import { LanguageSwitcher } from '@/components/language-switcher'
import Link from 'next/link'

export default function I18nHome() {
  const strategies = [
    {
      name: 'Sub-path routing',
      example: '/en/about, /es/about',
      pros: 'SEO friendly, easy to manage',
      cons: 'More routes to maintain',
    },
    {
      name: 'Sub-domain',
      example: 'en.example.com, es.example.com',
      pros: 'Clean URLs per language',
      cons: 'Complex DNS setup',
    },
    {
      name: 'Dynamic segments',
      example: '/[locale]/pages',
      pros: 'DRY code, flexible routing',
      cons: 'Requires middleware',
    },
  ]

  const languages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'es', name: 'Spanish', flag: '🇪🇸' },
    { code: 'fr', name: 'French', flag: '🇫🇷' },
    { code: 'de', name: 'German', flag: '🇩🇪' },
    { code: 'ja', name: 'Japanese', flag: '🇯🇵' },
    { code: 'zh', name: 'Chinese', flag: '🇨🇳' },
  ]

  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold text-amber-900 dark:text-amber-100">
          Internationalization (i18n)
        </h2>
        <p className="text-lg text-amber-600 dark:text-amber-400">
          Build global applications with multi-language support
        </p>
      </div>

      {/* Interactive Language Switcher */}
      <LanguageSwitcher />

      {/* Routing Strategies */}
      <div>
        <h3 className="text-2xl font-bold mb-4">Routing Strategies</h3>
        <div className="space-y-4">
          {strategies.map((strategy, idx) => (
            <Card key={idx} className="p-6">
              <h4 className="font-bold mb-2">{strategy.name}</h4>
              <div className="bg-amber-50 dark:bg-amber-950 p-3 rounded font-mono text-sm mb-3">
                {strategy.example}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-semibold text-amber-700 dark:text-amber-300">Pros</p>
                  <p className="text-sm text-amber-600 dark:text-amber-400">{strategy.pros}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-red-700 dark:text-red-300">Cons</p>
                  <p className="text-sm text-red-600 dark:text-red-400">{strategy.cons}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Supported Languages */}
      <Card className="p-6">
        <h3 className="font-bold mb-4">Supported Languages</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {languages.map((lang) => (
            <div key={lang.code} className="p-4 border border-amber-200 dark:border-amber-800 rounded">
              <div className="text-3xl mb-2">{lang.flag}</div>
              <p className="font-semibold">{lang.name}</p>
              <p className="text-sm text-foreground/50">/{lang.code}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Implementation Guide */}
      <Card className="p-6 bg-amber-50 dark:bg-amber-950 border-amber-200 dark:border-amber-800">
        <h3 className="font-bold mb-3">Implementation Approach</h3>
        <ol className="space-y-3 text-amber-700 dark:text-amber-300">
          <li className="flex gap-3">
            <span className="font-bold">1.</span>
            <span>Define supported locales in configuration</span>
          </li>
          <li className="flex gap-3">
            <span className="font-bold">2.</span>
            <span>Create route structure with [locale] dynamic segment</span>
          </li>
          <li className="flex gap-3">
            <span className="font-bold">3.</span>
            <span>Add middleware to detect and redirect to appropriate locale</span>
          </li>
          <li className="flex gap-3">
            <span className="font-bold">4.</span>
            <span>Create translation files for each language</span>
          </li>
          <li className="flex gap-3">
            <span className="font-bold">5.</span>
            <span>Implement language switcher component</span>
          </li>
        </ol>
      </Card>

      {/* Libraries */}
      <Card className="p-6">
        <h3 className="font-bold mb-4">Popular i18n Libraries</h3>
        <div className="space-y-3">
          {[
            { name: 'next-intl', desc: 'Official Next.js i18n solution', badge: 'Recommended' },
            { name: 'i18next', desc: 'Industry standard i18n framework', badge: 'Popular' },
            { name: 'react-i18next', desc: 'React bindings for i18next', badge: 'Popular' },
            { name: 'Lingui.js', desc: 'Lightweight i18n for JavaScript', badge: 'Minimal' },
          ].map((lib) => (
            <div key={lib.name} className="p-4 border border-amber-200 dark:border-amber-800 rounded flex justify-between items-start">
              <div>
                <p className="font-semibold">{lib.name}</p>
                <p className="text-sm text-foreground/70">{lib.desc}</p>
              </div>
              <span className="text-xs bg-amber-200 dark:bg-amber-800 px-2 py-1 rounded">
                {lib.badge}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
