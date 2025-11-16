'use client'

import { useLanguage } from '@/hooks/use-language'
import { useState } from 'react'

export default function IntermediatePage() {
  const { t } = useLanguage()
  const [activeTab, setActiveTab] = useState<'explanation' | 'code' | 'demo'>('explanation')
  const [dynamicId, setDynamicId] = useState('123')
  const [catchAllPath, setCatchAllPath] = useState('docs/routing/dynamic')

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 py-12 px-4">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-block px-4 py-1 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 font-medium text-sm">
            Intermediate Level 🔵
          </div>
          <h1 className="text-4xl font-bold text-foreground">{t('intermediate.title')}</h1>
          <p className="text-foreground/70 text-lg">{t('intermediate.description')}</p>
        </div>

        {/* Dynamic Routes */}
        <div className="bg-white dark:bg-card rounded-xl shadow-lg p-8 space-y-6 border-l-4 border-blue-500">
          <h2 className="text-2xl font-bold text-foreground">
            {t('intermediate.dynamicRoutes')}
          </h2>
          <p className="text-foreground/80">{t('intermediate.dynamicRoutesDesc')}</p>

          <div className="border-b border-border/40 flex gap-4">
            {(['explanation', 'code', 'demo'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 font-medium transition ${
                  activeTab === tab
                    ? 'border-b-2 border-blue-500 text-blue-600'
                    : 'text-foreground/60 hover:text-foreground'
                }`}
              >
                {tab === 'explanation' && '📖 Explanation'}
                {tab === 'code' && '💻 Code'}
                {tab === 'demo' && '🎮 Demo'}
              </button>
            ))}
          </div>

          <div className="min-h-64">
            {activeTab === 'explanation' && (
              <div className="space-y-4 text-foreground/80">
                <p className="text-lg leading-relaxed">
                  Dynamic routes are like templates. Instead of creating a separate file for every product, you create ONE template that works for any product ID.
                </p>
                <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-lg border border-blue-200 dark:border-blue-800 space-y-2">
                  <p className="font-bold text-blue-900 dark:text-blue-100">🎯 How it works:</p>
                  <ul className="list-disc list-inside space-y-1 text-blue-900 dark:text-blue-100">
                    <li>/products/1 → shows product with ID 1</li>
                    <li>/products/99 → shows product with ID 99</li>
                    <li>/products/999 → shows product with ID 999</li>
                    <li>All use the SAME file!</li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'code' && (
              <div className="space-y-4">
                <div className="bg-slate-900 text-slate-100 p-6 rounded-lg overflow-x-auto">
                  <pre className="text-sm font-mono leading-relaxed">{`// app/products/[id]/page.tsx
export default function ProductPage({ params }) {
  const { id } = params
  
  return (
    <div>
      <h1>Product #{id}</h1>
      <p>This page works for ANY product ID!</p>
    </div>
  )
}

// File structure:
// app/products/[id]/page.tsx
// 
// URLs that match:
// /products/1    → id = "1"
// /products/123  → id = "123"
// /products/abc  → id = "abc"`}</pre>
                </div>
              </div>
            )}

            {activeTab === 'demo' && (
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="block">
                    <span className="font-bold text-foreground mb-2 block">Try different product IDs:</span>
                    <input
                      type="text"
                      value={dynamicId}
                      onChange={(e) => setDynamicId(e.target.value)}
                      className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground"
                      placeholder="Enter a product ID"
                    />
                  </label>
                  <a
                    href={`/dashboard/posts/${dynamicId}`}
                    className="inline-block px-6 py-2 bg-blue-500 text-white font-bold rounded-lg hover:bg-blue-600 transition"
                  >
                    View Product {dynamicId}
                  </a>
                </div>
                <div className="p-4 bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-800 rounded-lg">
                  <p className="text-sm text-foreground/70">
                    The same page template handles all product IDs. Try entering different numbers!
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Catch-All Routes */}
        <div className="bg-white dark:bg-card rounded-xl shadow-lg p-8 space-y-4 border-l-4 border-indigo-500">
          <h2 className="text-2xl font-bold text-foreground">
            {t('intermediate.catchAllRoutes')}
          </h2>
          <p className="text-foreground/80">{t('intermediate.catchAllRoutesDesc')}</p>
          
          <div className="bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto">
            <pre className="text-sm font-mono">{`// app/docs/[...slug]/page.tsx
// Catches ANY path under /docs/

/docs/guide              → ["guide"]
/docs/setup/install      → ["setup", "install"]
/docs/api/routes/dynamic → ["api", "routes", "dynamic"]`}</pre>
          </div>
        </div>

        {/* Optional Catch-All */}
        <div className="bg-white dark:bg-card rounded-xl shadow-lg p-8 space-y-4 border-l-4 border-indigo-500">
          <h2 className="text-2xl font-bold text-foreground">
            {t('intermediate.optionalCatchAll')}
          </h2>
          <p className="text-foreground/80">{t('intermediate.optionalCatchAllDesc')}</p>
          
          <div className="bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto">
            <pre className="text-sm font-mono">{`// app/blog/[[...slug]]/page.tsx
// Works WITH or WITHOUT path

/blog              → slug is undefined (shows all posts)
/blog/my-first-post → slug = ["my-first-post"]
/blog/2024/react   → slug = ["2024", "react"]`}</pre>
          </div>
        </div>

        {/* Suspense */}
        <div className="bg-white dark:bg-card rounded-xl shadow-lg p-8 space-y-4 border-l-4 border-indigo-500">
          <h2 className="text-2xl font-bold text-foreground">
            {t('intermediate.suspense')}
          </h2>
          <p className="text-foreground/80">{t('intermediate.suspenseDesc')}</p>
          
          <div className="bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto">
            <pre className="text-sm font-mono">{`import { Suspense } from 'react'

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SlowComponent />
    </Suspense>
  )
}`}</pre>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl p-8 text-center space-y-4">
          <h3 className="text-2xl font-bold">Ready for Advanced?</h3>
          <p className="text-lg opacity-90">
            You've mastered dynamic routing! Time to learn server components and advanced patterns.
          </p>
          <a 
            href="/learn/advanced"
            className="inline-block px-6 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition"
          >
            Next: Advanced Level →
          </a>
        </div>
      </div>
    </div>
  )
}
