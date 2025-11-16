'use client'

import { Suspense } from 'react'
import { Card } from '@/components/ui/card'

// Simulated async components
async function SlowDatabase() {
  await new Promise(resolve => setTimeout(resolve, 2000))
  return (
    <div className="text-green-700 dark:text-green-300">
      <p className="font-mono text-sm">✓ Database query complete</p>
      <p className="text-xs mt-1">Retrieved 5 users in 2000ms</p>
    </div>
  )
}

async function FastCache() {
  await new Promise(resolve => setTimeout(resolve, 500))
  return (
    <div className="text-blue-700 dark:text-blue-300">
      <p className="font-mono text-sm">✓ Cache hit</p>
      <p className="text-xs mt-1">Retrieved from cache in 500ms</p>
    </div>
  )
}

async function ExternalAPI() {
  await new Promise(resolve => setTimeout(resolve, 1500))
  return (
    <div className="text-indigo-700 dark:text-indigo-300">
      <p className="font-mono text-sm">✓ API response received</p>
      <p className="text-xs mt-1">Third-party API call completed in 1500ms</p>
    </div>
  )
}

function LoadingSpinner() {
  return (
    <div className="flex items-center gap-2">
      <div className="animate-spin">⏳</div>
      <span className="text-sm">Loading...</span>
    </div>
  )
}

export default function SuspenseDemo() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Suspense Boundaries</h2>
        <p className="text-foreground/70">
          Suspense lets you display fallback UI while async components load. Try refreshing to see loading states.
        </p>
      </div>

      {/* Fast Loading Example */}
      <Card className="p-6">
        <h3 className="font-bold mb-4">Fast Data (500ms)</h3>
        <Suspense fallback={<LoadingSpinner />}>
          <FastCache />
        </Suspense>
      </Card>

      {/* Medium Loading Example */}
      <Card className="p-6">
        <h3 className="font-bold mb-4">External API (1500ms)</h3>
        <Suspense fallback={<LoadingSpinner />}>
          <ExternalAPI />
        </Suspense>
      </Card>

      {/* Slow Loading Example */}
      <Card className="p-6">
        <h3 className="font-bold mb-4">Database Query (2000ms)</h3>
        <Suspense fallback={<LoadingSpinner />}>
          <SlowDatabase />
        </Suspense>
      </Card>

      {/* Streaming Pattern */}
      <Card className="p-6">
        <h3 className="font-bold mb-4">Streaming Multiple Resources</h3>
        <p className="text-sm text-foreground/70 mb-4">
          Each resource loads independently - fast ones appear first:
        </p>
        <div className="space-y-3">
          <div className="border border-blue-200 dark:border-blue-800 p-3 rounded">
            <Suspense fallback={<LoadingSpinner />}>
              <FastCache />
            </Suspense>
          </div>
          <div className="border border-indigo-200 dark:border-indigo-800 p-3 rounded">
            <Suspense fallback={<LoadingSpinner />}>
              <ExternalAPI />
            </Suspense>
          </div>
          <div className="border border-green-200 dark:border-green-800 p-3 rounded">
            <Suspense fallback={<LoadingSpinner />}>
              <SlowDatabase />
            </Suspense>
          </div>
        </div>
      </Card>

      {/* Best Practices */}
      <Card className="p-6 bg-purple-50 dark:bg-purple-950 border-purple-200 dark:border-purple-800">
        <h3 className="font-bold mb-3">Suspense Benefits</h3>
        <ul className="space-y-2 text-purple-700 dark:text-purple-300">
          <li>✓ Progressive HTML streaming</li>
          <li>✓ Granular loading states per section</li>
          <li>✓ Faster perceived performance</li>
          <li>✓ Works seamlessly with Server Components</li>
          <li>✓ Better UX with partial content</li>
        </ul>
      </Card>

      <Card className="p-6 bg-slate-100 dark:bg-slate-900 font-mono text-sm overflow-x-auto">
        <p className="mb-3 font-bold">Common Pattern:</p>
        <pre>{`<Suspense fallback={<LoadingSpinner />}>
  <AsyncServerComponent />
</Suspense>

// Component automatically suspends during load
async function AsyncServerComponent() {
  const data = await fetchData()
  return <div>{data}</div>
}`}</pre>
      </Card>
    </div>
  )
}
