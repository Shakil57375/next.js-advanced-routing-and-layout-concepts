'use client'

import { useState } from 'react'
import { useLanguage } from '@/hooks/use-language'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function RoutingPlayground() {
  const { t } = useLanguage()
  const [customPath, setCustomPath] = useState('docs/getting-started')

  const examples = [
    { label: 'Simple page', path: 'docs/home' },
    { label: 'Nested sections', path: 'docs/api/routes' },
    { label: 'Deep nesting', path: 'docs/advanced/patterns/catch-all' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold mb-2">🔗 Dynamic Routing Playground</h1>
          <p className="text-foreground/70">Try different URL patterns with [[...slug]]</p>
        </div>

        {/* Explanation */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-lg border-2 border-blue-200 dark:border-blue-800">
          <h2 className="text-lg font-bold mb-3">How it works:</h2>
          <p className="mb-3">Optional catch-all routes [[...slug]] match ZERO or more segments</p>
          <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded font-mono text-sm">
            app/docs/[[...slug]]/page.tsx
          </div>
        </div>

        {/* Interactive Examples */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Try Examples:</h2>
          <div className="grid gap-3">
            {examples.map((ex) => (
              <div key={ex.path} className="flex items-center gap-3 p-4 bg-white dark:bg-slate-900 rounded-lg border border-border hover:border-primary transition group">
                <code className="flex-1 font-mono text-sm">/docs/{ex.path}</code>
                <span className="text-sm text-foreground/60 group-hover:text-primary">{ex.label}</span>
                <Button size="sm">{t.common.tryNow}</Button>
              </div>
            ))}
          </div>
        </div>

        {/* Custom Input */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Create Custom Path:</h2>
          <div className="flex gap-2">
            <div className="flex-1 flex items-center gap-2 px-4 py-3 bg-white dark:bg-slate-900 rounded-lg border-2 border-border">
              <span className="text-foreground/60">/docs/</span>
              <Input
                value={customPath}
                onChange={(e) => setCustomPath(e.target.value)}
                placeholder="your/custom/path"
                className="border-0 p-0 focus:ring-0"
              />
            </div>
            <Button className="gap-2">
              🚀 Navigate to Path
            </Button>
          </div>
          <p className="text-sm text-foreground/60">Try: api/v1/users, blog/2024/january, or just leave it empty</p>
        </div>

        {/* Live Demo */}
        <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-8 rounded-xl border-2 border-primary/20">
          <h2 className="text-xl font-bold mb-4">Live Demo Path:</h2>
          <div className="bg-white dark:bg-slate-900 p-6 rounded-lg border-2 border-primary/30 font-mono text-center">
            <p className="text-foreground/60 mb-2">You would visit:</p>
            <p className="text-2xl font-bold text-primary">/docs/{customPath}</p>
            <p className="text-sm text-foreground/60 mt-4">The [[...slug]] route would catch all these segments</p>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex gap-4 justify-center pt-8">
          <Link href="/playground">
            <Button variant="outline">Back</Button>
          </Link>
          <Link href="/playground/state">
            <Button>Next Playground</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
