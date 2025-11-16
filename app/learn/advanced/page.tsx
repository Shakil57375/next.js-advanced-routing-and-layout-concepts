'use client'

import { useLanguage } from '@/hooks/use-language'
import { useState } from 'react'

export default function AdvancedPage() {
  const { t } = useLanguage()
  const [activeTab, setActiveTab] = useState<'rsc' | 'useClient' | 'middleware'>('rsc')

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 py-12 px-4">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-block px-4 py-1 rounded-full bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-100 font-medium text-sm">
            Advanced Level 🟣
          </div>
          <h1 className="text-4xl font-bold text-foreground">{t('advanced.title')}</h1>
          <p className="text-foreground/70 text-lg">{t('advanced.description')}</p>
        </div>

        {/* Tabs */}
        <div className="bg-white dark:bg-card rounded-xl shadow-lg p-8 space-y-6">
          <div className="border-b border-border/40 flex gap-4 flex-wrap">
            {(['rsc', 'useClient', 'middleware'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 font-medium transition ${
                  activeTab === tab
                    ? 'border-b-2 border-purple-500 text-purple-600'
                    : 'text-foreground/60 hover:text-foreground'
                }`}
              >
                {tab === 'rsc' && '⚙️ Server Components'}
                {tab === 'useClient' && '💻 Use Client'}
                {tab === 'middleware' && '🔒 Middleware'}
              </button>
            ))}
          </div>

          {/* RSC Section */}
          {activeTab === 'rsc' && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">{t('advanced.serverComponents')}</h2>
              <p className="text-foreground/80">{t('advanced.serverComponentsDesc')}</p>
              
              <div className="bg-purple-50 dark:bg-purple-900/30 p-4 rounded-lg border border-purple-200 dark:border-purple-800 space-y-2">
                <p className="font-bold text-purple-900 dark:text-purple-100">🎯 Why use Server Components?</p>
                <ul className="list-disc list-inside space-y-1 text-purple-900 dark:text-purple-100 text-sm">
                  <li>Run code directly on the server (no JavaScript sent to browser)</li>
                  <li>Direct database access without APIs</li>
                  <li>Hide sensitive information</li>
                  <li>Faster page loads</li>
                </ul>
              </div>

              <div className="bg-slate-900 text-slate-100 p-6 rounded-lg overflow-x-auto">
                <pre className="text-sm font-mono leading-relaxed">{`// Server Component (default)
// This runs ONLY on the server
export default async function UserProfile() {
  const user = await db.user.findById(123)
  
  return <h1>{user.name}</h1>
}

// Client Component
// This runs in the browser
'use client'

export function Counter() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>
}`}</pre>
              </div>
            </div>
          )}

          {/* Use Client Section */}
          {activeTab === 'useClient' && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">When to Use "use client"</h2>
              <p className="text-foreground/80">
                Client components are needed for interactivity: clicks, typing, state changes.
              </p>
              
              <div className="bg-indigo-50 dark:bg-indigo-900/30 p-4 rounded-lg border border-indigo-200 dark:border-indigo-800 space-y-2">
                <p className="font-bold text-indigo-900 dark:text-indigo-100">✅ Use Client Components For:</p>
                <ul className="list-disc list-inside space-y-1 text-indigo-900 dark:text-indigo-100 text-sm">
                  <li>Event listeners (onClick, onChange, etc.)</li>
                  <li>State management (useState, useReducer)</li>
                  <li>Hooks (useEffect, useContext)</li>
                  <li>Interactive features</li>
                </ul>
              </div>

              <div className="bg-slate-900 text-slate-100 p-6 rounded-lg overflow-x-auto">
                <pre className="text-sm font-mono leading-relaxed">{`'use client'

import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  )
}`}</pre>
              </div>
            </div>
          )}

          {/* Middleware Section */}
          {activeTab === 'middleware' && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">{t('advanced.middleware')}</h2>
              <p className="text-foreground/80">{t('advanced.middlewareDesc')}</p>
              
              <div className="bg-pink-50 dark:bg-pink-900/30 p-4 rounded-lg border border-pink-200 dark:border-pink-800 space-y-2">
                <p className="font-bold text-pink-900 dark:text-pink-100">🎯 Middleware Use Cases:</p>
                <ul className="list-disc list-inside space-y-1 text-pink-900 dark:text-pink-100 text-sm">
                  <li>Check if user is logged in</li>
                  <li>Redirect to login if accessing protected route</li>
                  <li>Add headers to responses</li>
                  <li>Modify requests before they reach handlers</li>
                </ul>
              </div>

              <div className="bg-slate-900 text-slate-100 p-6 rounded-lg overflow-x-auto">
                <pre className="text-sm font-mono leading-relaxed">{`// middleware.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const token = request.cookies.get('auth')?.value
  
  if (!token && request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/login', request.url))
  }
}

export const config = {
  matcher: ['/dashboard/:path*', '/admin/:path*'],
}`}</pre>
              </div>
            </div>
          )}
        </div>

        {/* Internationalization */}
        <div className="bg-white dark:bg-card rounded-xl shadow-lg p-8 space-y-4 border-l-4 border-pink-500">
          <h2 className="text-2xl font-bold text-foreground">{t('advanced.i18n')}</h2>
          <p className="text-foreground/80">{t('advanced.i18nDesc')}</p>
          
          <div className="bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto">
            <pre className="text-sm font-mono">{`// Support multiple languages
/en/about    → English
/fr/about    → Français
/zh/about    → 中文
/es/about    → Español

// Check app/learn/intermediate for language switcher`}</pre>
          </div>
        </div>

        {/* Performance */}
        <div className="bg-white dark:bg-card rounded-xl shadow-lg p-8 space-y-4 border-l-4 border-pink-500">
          <h2 className="text-2xl font-bold text-foreground">{t('advanced.performance')}</h2>
          <p className="text-foreground/80">{t('advanced.performanceDesc')}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-green-50 dark:bg-green-900/30 p-4 rounded-lg">
              <p className="font-bold text-green-900 dark:text-green-100 mb-2">Image Optimization</p>
              <p className="text-sm text-green-800 dark:text-green-200">Use next/image for automatic optimization</p>
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-lg">
              <p className="font-bold text-blue-900 dark:text-blue-100 mb-2">Code Splitting</p>
              <p className="text-sm text-blue-800 dark:text-blue-200">Lazy load components with dynamic import</p>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/30 p-4 rounded-lg">
              <p className="font-bold text-purple-900 dark:text-purple-100 mb-2">Font Optimization</p>
              <p className="text-sm text-purple-800 dark:text-purple-200">Use next/font for faster font loading</p>
            </div>
            <div className="bg-pink-50 dark:bg-pink-900/30 p-4 rounded-lg">
              <p className="font-bold text-pink-900 dark:text-pink-100 mb-2">Caching</p>
              <p className="text-sm text-pink-800 dark:text-pink-200">Cache data and pages strategically</p>
            </div>
          </div>
        </div>

        {/* Completion */}
        <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white rounded-xl p-8 text-center space-y-4">
          <h3 className="text-2xl font-bold">Congratulations! 🎉</h3>
          <p className="text-lg opacity-90">
            You've learned Next.js from beginner to advanced! You now understand routing, server components, middleware, and performance optimization.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a 
              href="/dashboard"
              className="inline-block px-6 py-3 bg-white text-purple-600 font-bold rounded-lg hover:bg-purple-50 transition"
            >
              Explore Dashboard →
            </a>
            <a 
              href="/"
              className="inline-block px-6 py-3 border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition"
            >
              Back to Home
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
