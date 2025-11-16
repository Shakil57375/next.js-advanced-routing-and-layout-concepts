'use client'

import { useState } from 'react'

export function CatchAllInteractiveDemo() {
  const [customPath, setCustomPath] = useState('docs/routing/advanced')
  const [pathHistory, setPathHistory] = useState<string[]>([])

  const presetPaths = [
    'docs',
    'docs/routing',
    'docs/routing/dynamic',
    'docs/routing/catch-all',
    'docs/api/reference',
    'docs/api/examples/posts',
    'guides/nextjs/deployment',
    'blog/2024/react/hooks',
  ]

  const handleNavigate = (path: string) => {
    setPathHistory([...pathHistory, path])
    setCustomPath(path)
  }

  const segments = customPath.split('/').filter(Boolean)

  return (
    <div className="space-y-6">
      {/* Path Input */}
      <div className="space-y-3">
        <label className="block">
          <span className="font-bold text-foreground mb-2 block">Create a custom path:</span>
          <input
            type="text"
            value={customPath}
            onChange={(e) => setCustomPath(e.target.value)}
            className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground"
            placeholder="e.g., docs/routing/dynamic"
          />
        </label>
        <p className="text-sm text-foreground/60">
          Try: {presetPaths.slice(0, 3).join(', ')}
        </p>
      </div>

      {/* Visual Path Display */}
      <div className="bg-muted p-4 rounded-lg space-y-3">
        <p className="font-bold text-foreground">URL Path:</p>
        <div className="bg-background p-3 rounded border border-border font-mono text-sm">
          /docs/[[...slug]]/ <span className="text-amber-600">{customPath}</span>
        </div>
      </div>

      {/* Path Segments */}
      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg space-y-3">
        <p className="font-bold text-foreground">Parsed Segments:</p>
        {segments.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {segments.map((segment, idx) => (
              <div
                key={idx}
                className="px-3 py-1 bg-blue-500 text-white rounded-full text-sm font-mono"
              >
                {segment}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-foreground/60 text-sm">
            (empty - matches base /docs)
          </div>
        )}
      </div>

      {/* Preset Paths */}
      <div className="space-y-2">
        <p className="font-bold text-foreground">Try these preset paths:</p>
        <div className="grid grid-cols-2 gap-2">
          {presetPaths.map((path) => (
            <button
              key={path}
              onClick={() => handleNavigate(path)}
              className="text-left px-3 py-2 bg-muted hover:bg-muted/80 rounded border border-border text-sm font-mono transition"
            >
              /{path}
            </button>
          ))}
        </div>
      </div>

      {/* Navigation History */}
      {pathHistory.length > 0 && (
        <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg space-y-3">
          <p className="font-bold text-foreground">Navigation History:</p>
          <div className="space-y-1">
            {pathHistory.slice(-5).map((path, idx) => (
              <div key={idx} className="text-sm text-foreground/70 font-mono">
                /{path}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Code Example */}
      <div className="bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto">
        <pre className="text-xs font-mono">{`// app/docs/[[...slug]]/page.tsx
export default function DocsPage({ params }) {
  const slug = params.slug || []
  
  if (slug.length === 0) {
    return <h1>All Documentation</h1>
  }
  
  return (
    <div>
      <h1>{slug.join(' > ')}</h1>
      <p>Showing content for: {slug.join('/')}</p>
    </div>
  )
}`}</pre>
      </div>
    </div>
  )
}
