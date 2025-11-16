'use client'

import { useLanguage } from '@/hooks/use-language'
import { useState } from 'react'

export default function BeginnerPage() {
  const { t } = useLanguage()
  const [activeTab, setActiveTab] = useState<'explanation' | 'code' | 'demo'>('explanation')

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950 py-12 px-4">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-block px-4 py-1 rounded-full bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100 font-medium text-sm">
            Beginner Level 🟢
          </div>
          <h1 className="text-4xl font-bold text-foreground">{t('beginner.title')}</h1>
          <p className="text-foreground/70 text-lg">{t('beginner.description')}</p>
        </div>

        {/* What is Routing Section */}
        <div className="bg-white dark:bg-card rounded-xl shadow-lg p-8 space-y-6 border-l-4 border-green-500">
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-3">
              {t('beginner.whatIsRouting')}
            </h2>
            <div className="flex gap-6 items-center">
              <div className="text-6xl">🚪</div>
              <p className="text-foreground/80 text-lg leading-relaxed">
                {t('beginner.whatIsRoutingDesc')}
              </p>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-b border-border/40 flex gap-4 mt-8">
            {(['explanation', 'code', 'demo'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 font-medium transition ${
                  activeTab === tab
                    ? 'border-b-2 border-green-500 text-green-600'
                    : 'text-foreground/60 hover:text-foreground'
                }`}
              >
                {tab === 'explanation' && '📖 Explanation'}
                {tab === 'code' && '💻 Code'}
                {tab === 'demo' && '🎮 Interactive Demo'}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="min-h-64">
            {activeTab === 'explanation' && (
              <div className="space-y-4 text-foreground/80">
                <p className="text-lg leading-relaxed">
                  Imagine your website is a big hotel. Each room is a different page. When you visit a URL like <code className="bg-muted px-2 py-1 rounded">/about</code>, you're telling the hotel "take me to the About room".
                </p>
                <p className="text-lg leading-relaxed">
                  In a regular website, you need to manually create each page and tell the server where it is. But in Next.js, it's automatic! You just create a file, and it becomes a page.
                </p>
                <div className="bg-green-50 dark:bg-green-900/30 p-4 rounded-lg border border-green-200 dark:border-green-800">
                  <p className="font-bold text-green-900 dark:text-green-100 mb-2">💡 Pro Tip:</p>
                  <p>The file structure in Next.js becomes the URL path. So a file at <code className="bg-white dark:bg-black px-2 py-0.5 rounded text-sm">app/about/page.tsx</code> automatically becomes the <code className="bg-white dark:bg-black px-2 py-0.5 rounded text-sm">/about</code> page!</p>
                </div>
              </div>
            )}

            {activeTab === 'code' && (
              <div className="space-y-4">
                <div className="bg-slate-900 text-slate-100 p-6 rounded-lg overflow-x-auto">
                  <pre className="text-sm font-mono leading-relaxed">{`// app/page.tsx - This becomes the home page (/)
export default function Home() {
  return <h1>Welcome Home!</h1>
}

// app/about/page.tsx - This becomes /about
export default function About() {
  return <h1>About Us</h1>
}

// app/contact/page.tsx - This becomes /contact
export default function Contact() {
  return <h1>Contact Us</h1>
}`}</pre>
                </div>
                <p className="text-sm text-foreground/70">
                  No configuration needed! Just create a file and it becomes a page.
                </p>
              </div>
            )}

            {activeTab === 'demo' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { url: '/', title: 'Home', icon: '🏠' },
                    { url: '/about', title: 'About', icon: 'ℹ️' },
                    { url: '/contact', title: 'Contact', icon: '📧' },
                  ].map((page) => (
                    <a
                      key={page.url}
                      href={page.url}
                      className="p-6 bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900 dark:to-emerald-900 rounded-lg hover:shadow-lg transition text-center cursor-pointer"
                    >
                      <div className="text-4xl mb-3">{page.icon}</div>
                      <div className="font-bold text-foreground">{page.title}</div>
                      <div className="text-sm text-foreground/60 mt-2 font-mono">{page.url}</div>
                    </a>
                  ))}
                </div>
                <div className="p-4 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 rounded-lg">
                  <p className="text-sm text-foreground/70">
                    Click any of the pages above to navigate. Each URL corresponds to a file in the app directory!
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Static Routes Section */}
        <div className="bg-white dark:bg-card rounded-xl shadow-lg p-8 space-y-4 border-l-4 border-green-500">
          <h2 className="text-2xl font-bold text-foreground">
            {t('beginner.staticRoutes')}
          </h2>
          <p className="text-foreground/80 text-lg">
            {t('beginner.staticRoutesDesc')}
          </p>
          <div className="bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto">
            <pre className="text-sm font-mono">{`File: app/features/page.tsx
URL: /features (always the same)`}</pre>
          </div>
        </div>

        {/* File-Based Routing Section */}
        <div className="bg-white dark:bg-card rounded-xl shadow-lg p-8 space-y-4 border-l-4 border-green-500">
          <h2 className="text-2xl font-bold text-foreground">
            {t('beginner.fileBasedRouting')}
          </h2>
          <p className="text-foreground/80 text-lg">
            {t('beginner.fileBasedRoutingDesc')}
          </p>
          <div className="bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto text-sm font-mono">
            <pre>{`📁 app/
   📄 page.tsx           → /
   📁 about/
      📄 page.tsx        → /about
   📁 features/
      📄 page.tsx        → /features
   📁 pricing/
      📄 page.tsx        → /pricing`}</pre>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl p-8 text-center space-y-4">
          <h3 className="text-2xl font-bold">Ready for Intermediate?</h3>
          <p className="text-lg opacity-90">
            You've learned the basics! Now let's explore dynamic routes and more advanced patterns.
          </p>
          <a 
            href="/learn/intermediate"
            className="inline-block px-6 py-3 bg-white text-green-600 font-bold rounded-lg hover:bg-green-50 transition"
          >
            Next: Intermediate Level →
          </a>
        </div>
      </div>
    </div>
  )
}
