'use client'

import { useParams, useRouter } from 'next/navigation'
import { Card } from '@/components/ui/card'
import { useState } from 'react'

export default function OptionalCatchAllDemo() {
  const params = useParams()
  const router = useRouter()
  const slug = (params.slug as string[]) || []
  const [customPath, setCustomPath] = useState('')
  
  const hasSegments = slug && slug.length > 0
  const currentPath = slug.join('/')

  const handleNavigate = () => {
    if (customPath.trim()) {
      router.push(`/advanced-routing/optional-catchall-demo/${customPath}`)
      setCustomPath('')
    }
  }

  const presetPaths = [
    { path: '', label: 'Base Path (Home)' },
    { path: 'docs', label: 'Single Segment' },
    { path: 'docs/routing', label: 'Two Segments' },
    { path: 'docs/routing/dynamic', label: 'Three Segments' },
    { path: 'docs/routing/dynamic/advanced', label: 'Four Segments' },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Optional Catch-all: [[...slug]]</h2>
        <p className="text-foreground/70">
          This route matches the base path AND any number of segments. Navigate to different paths to see the dynamic behavior.
        </p>
      </div>

      {/* Current Route Status */}
      <Card className={`p-6 ${
        hasSegments 
          ? 'bg-indigo-50 dark:bg-indigo-950 border-indigo-200 dark:border-indigo-800' 
          : 'bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800'
      }`}>
        <h3 className="font-bold mb-3">Current Route</h3>
        {hasSegments ? (
          <div className="space-y-2">
            <p className="font-mono text-indigo-700 dark:text-indigo-300">
              /advanced-routing/optional-catchall-demo/{currentPath}
            </p>
            <div className="flex flex-wrap gap-2">
              {slug.map((segment, idx) => (
                <span key={idx} className="px-2 py-1 bg-indigo-200 dark:bg-indigo-800 rounded font-mono text-sm">
                  {segment}
                </span>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-green-700 dark:text-green-300 font-mono">
            /advanced-routing/optional-catchall-demo/
          </p>
        )}
      </Card>

      {/* Interactive Navigation */}
      <Card className="p-6 space-y-4">
        <h3 className="font-bold">Navigate to Custom Path</h3>
        <div className="flex gap-2">
          <input
            type="text"
            value={customPath}
            onChange={(e) => setCustomPath(e.target.value)}
            placeholder="e.g., intro/routing/advanced"
            className="flex-1 px-3 py-2 border border-border rounded bg-background"
            onKeyDown={(e) => e.key === 'Enter' && handleNavigate()}
          />
          <button
            onClick={handleNavigate}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          >
            Go
          </button>
        </div>
      </Card>

      {/* Preset Navigation */}
      <Card className="p-6">
        <h3 className="font-bold mb-4">Quick Navigation</h3>
        <div className="space-y-2">
          {presetPaths.map((item) => (
            <button
              key={item.path}
              onClick={() => router.push(
                item.path 
                  ? `/advanced-routing/optional-catchall-demo/${item.path}`
                  : '/advanced-routing/optional-catchall-demo/'
              )}
              className={`w-full text-left p-3 rounded border transition ${
                currentPath === item.path
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-950'
                  : 'border-border hover:border-blue-300'
              }`}
            >
              <p className="font-semibold">{item.label}</p>
              <p className="text-xs text-foreground/50 font-mono">
                /advanced-routing/optional-catchall-demo/{item.path}
              </p>
            </button>
          ))}
        </div>
      </Card>

      {/* Breadcrumb Navigation */}
      {hasSegments && (
        <Card className="p-6">
          <h3 className="font-bold mb-3">Breadcrumb Trail</h3>
          <div className="flex flex-wrap items-center gap-2 font-mono text-sm">
            <button 
              onClick={() => router.push('/advanced-routing/optional-catchall-demo/')}
              className="text-blue-600 hover:underline dark:text-blue-400"
            >
              Home
            </button>
            {slug.map((segment, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="text-foreground/50">/</span>
                <button
                  onClick={() => router.push(`/advanced-routing/optional-catchall-demo/${slug.slice(0, idx + 1).join('/')}`)}
                  className="text-blue-600 hover:underline dark:text-blue-400"
                >
                  {segment}
                </button>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Use Cases */}
      <Card className="p-6 bg-indigo-50 dark:bg-indigo-950 border-indigo-200 dark:border-indigo-800">
        <h3 className="font-bold mb-3">Perfect Use Cases</h3>
        <ul className="space-y-2 text-indigo-700 dark:text-indigo-300">
          <li>✓ Documentation sites (works at root and with sections)</li>
          <li>✓ Blog with optional category/tag filtering</li>
          <li>✓ Knowledge bases with collapsible sections</li>
          <li>✓ Multi-level navigation that works at base path</li>
        </ul>
      </Card>

      {/* Route Pattern */}
      <Card className="p-6 bg-slate-100 dark:bg-slate-900">
        <h3 className="font-bold mb-3">Route Pattern</h3>
        <div className="font-mono text-sm bg-white dark:bg-black/30 p-4 rounded overflow-x-auto">
          <p>app/</p>
          <p className="ml-4">advanced-routing/</p>
          <p className="ml-8">optional-catchall-demo/</p>
          <p className="ml-12 text-blue-600 dark:text-blue-400">[[...slug]]/  ← Optional catch-all</p>
          <p className="ml-16">page.tsx</p>
        </div>
      </Card>
    </div>
  )
}
