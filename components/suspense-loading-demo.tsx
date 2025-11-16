'use client'

import { useState } from 'react'

export function SuspenseLoadingDemo() {
  const [isLoading, setIsLoading] = useState(false)
  const [data, setData] = useState<any>(null)
  const [loadTime, setLoadTime] = useState<number>(0)

  const simulateDataFetch = async (duration: number) => {
    setIsLoading(true)
    setData(null)
    const start = Date.now()

    await new Promise((resolve) => setTimeout(resolve, duration))

    const end = Date.now()
    setLoadTime(end - start)
    setData({
      id: Math.random(),
      fetchedAt: new Date().toLocaleTimeString(),
      duration,
    })
    setIsLoading(false)
  }

  return (
    <div className="space-y-6">
      {/* Speed Selection */}
      <div className="space-y-3">
        <p className="font-bold text-foreground">Simulate different load times:</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {[
            { label: 'Fast (500ms)', time: 500 },
            { label: 'Normal (1s)', time: 1000 },
            { label: 'Slow (2s)', time: 2000 },
            { label: 'Very Slow (3s)', time: 3000 },
          ].map(({ label, time }) => (
            <button
              key={time}
              onClick={() => simulateDataFetch(time)}
              disabled={isLoading}
              className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition text-sm font-medium"
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="bg-amber-50 dark:bg-amber-900/20 p-6 rounded-lg border border-amber-200 dark:border-amber-800 space-y-3">
          <p className="font-bold text-foreground">⏳ Loading...</p>
          <div className="w-full bg-amber-200 dark:bg-amber-900 rounded-full h-2 overflow-hidden">
            <div className="h-full bg-amber-500 animate-pulse"></div>
          </div>
          <p className="text-sm text-foreground/70">
            This is where Suspense shows the fallback UI while data is being fetched
          </p>
        </div>
      )}

      {/* Success State */}
      {!isLoading && data && (
        <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg border border-green-200 dark:border-green-800 space-y-3">
          <p className="font-bold text-foreground">✅ Data Loaded!</p>
          <div className="space-y-2 text-sm">
            <p className="text-foreground/70">
              Loaded in: <span className="font-mono font-bold text-green-600">{loadTime}ms</span>
            </p>
            <p className="text-foreground/70">
              Fetched at: <span className="font-mono">{data.fetchedAt}</span>
            </p>
          </div>
        </div>
      )}

      {/* Idle State */}
      {!isLoading && !data && (
        <div className="bg-slate-50 dark:bg-slate-900/20 p-6 rounded-lg border border-slate-200 dark:border-slate-800">
          <p className="text-foreground/60 text-center">Click a button above to simulate loading</p>
        </div>
      )}

      {/* Code Example */}
      <div className="bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto">
        <pre className="text-xs font-mono">{`import { Suspense } from 'react'

async function SlowData() {
  await new Promise(r => setTimeout(r, 2000))
  return <div>Data loaded!</div>
}

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SlowData />
    </Suspense>
  )
}`}</pre>
      </div>
    </div>
  )
}
