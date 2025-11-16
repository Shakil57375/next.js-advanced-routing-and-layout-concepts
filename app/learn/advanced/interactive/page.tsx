'use client'

import { UseClientTodoDemo } from '@/components/use-client-todo-demo'
import { useState } from 'react'

export default function InteractiveAdvanced() {
  const [showRSCExplanation, setShowRSCExplanation] = useState(true)

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 py-12 px-4">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <h1 className="text-3xl font-bold text-foreground">Interactive Advanced Demos</h1>
          <p className="text-foreground/70">
            Experience use client interactivity and state management patterns
          </p>
        </div>

        {/* RSC vs Client */}
        <div className="bg-white dark:bg-card rounded-xl shadow-lg p-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Server vs Client Components</h2>
            <button
              onClick={() => setShowRSCExplanation(!showRSCExplanation)}
              className="px-4 py-2 text-sm border border-border rounded-lg hover:bg-muted transition"
            >
              {showRSCExplanation ? 'Hide' : 'Show'} Explanation
            </button>
          </div>

          {showRSCExplanation && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-800">
                <p className="font-bold text-green-900 dark:text-green-100 mb-3">Server Component</p>
                <ul className="text-sm space-y-1 text-green-800 dark:text-green-200">
                  <li>✓ Runs on server only</li>
                  <li>✓ Direct DB access</li>
                  <li>✓ No JavaScript sent</li>
                  <li>✓ Secrets are safe</li>
                  <li>✗ No hooks (useState, useEffect)</li>
                  <li>✗ No event listeners</li>
                </ul>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                <p className="font-bold text-blue-900 dark:text-blue-100 mb-3">Client Component</p>
                <ul className="text-sm space-y-1 text-blue-800 dark:text-blue-200">
                  <li>✓ Runs in browser</li>
                  <li>✓ useState, useEffect</li>
                  <li>✓ Event listeners</li>
                  <li>✓ Interactive</li>
                  <li>✗ No direct DB access</li>
                  <li>✗ More JavaScript</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Use Client Demo */}
        <div className="bg-white dark:bg-card rounded-xl shadow-lg p-8 space-y-6">
          <h2 className="text-2xl font-bold">Try "use client" in Action</h2>
          <UseClientTodoDemo />
        </div>

        {/* Back Button */}
        <div className="text-center">
          <a
            href="/learn/advanced"
            className="inline-block px-6 py-3 border border-border rounded-lg hover:bg-muted transition"
          >
            ← Back to Advanced
          </a>
        </div>
      </div>
    </div>
  )
}
