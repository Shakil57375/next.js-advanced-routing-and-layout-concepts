'use client'

import { CatchAllInteractiveDemo } from '@/components/catchall-interactive-demo'
import { SuspenseLoadingDemo } from '@/components/suspense-loading-demo'
import { useState } from 'react'

export default function InteractiveIntermediate() {
  const [activeDemo, setActiveDemo] = useState<'catchall' | 'suspense'>('catchall')

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 py-12 px-4">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <h1 className="text-3xl font-bold text-foreground">Interactive Intermediate Demos</h1>
          <p className="text-foreground/70">
            Try these interactive examples to understand catch-all routes and Suspense boundaries
          </p>
        </div>

        {/* Demo Tabs */}
        <div className="bg-white dark:bg-card rounded-xl shadow-lg p-8 space-y-6">
          <div className="border-b border-border/40 flex gap-4">
            {(['catchall', 'suspense'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveDemo(tab)}
                className={`px-4 py-2 font-medium transition ${
                  activeDemo === tab
                    ? 'border-b-2 border-blue-500 text-blue-600'
                    : 'text-foreground/60 hover:text-foreground'
                }`}
              >
                {tab === 'catchall' && '🎯 Catch-All Routes'}
                {tab === 'suspense' && '⏳ Suspense Boundaries'}
              </button>
            ))}
          </div>

          {/* Demo Content */}
          <div>
            {activeDemo === 'catchall' && <CatchAllInteractiveDemo />}
            {activeDemo === 'suspense' && <SuspenseLoadingDemo />}
          </div>
        </div>

        {/* Back Button */}
        <div className="text-center">
          <a
            href="/learn/intermediate"
            className="inline-block px-6 py-3 border border-border rounded-lg hover:bg-muted transition"
          >
            ← Back to Intermediate
          </a>
        </div>
      </div>
    </div>
  )
}
