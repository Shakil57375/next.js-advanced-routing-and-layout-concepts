'use client'

import { useState, useCallback } from 'react'
import { Card } from '@/components/ui/card'
import { UseClientInteractiveDemo } from '@/components/use-client-interactive-demo'

function InteractiveCounter() {
  const [count, setCount] = useState(0)
  const increment = useCallback(() => setCount(c => c + 1), [])

  return (
    <Card className="p-6 bg-purple-50 dark:bg-purple-950 border-purple-200 dark:border-purple-800">
      <h3 className="font-bold mb-4">Interactive Counter (use client)</h3>
      <div className="flex items-center gap-4">
        <button
          onClick={increment}
          className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 transition"
        >
          Increment
        </button>
        <span className="text-2xl font-bold">{count}</span>
      </div>
    </Card>
  )
}

function FormExample() {
  const [input, setInput] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <Card className="p-6">
      <h3 className="font-bold mb-4">Form Submission (use client)</h3>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter something..."
          className="w-full px-3 py-2 border border-border rounded"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Submit
        </button>
        {submitted && (
          <p className="text-green-600 dark:text-green-400">
            Submitted: {input}
          </p>
        )}
      </form>
    </Card>
  )
}

export default function UseClientDemo() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">use client Directive</h2>
        <p className="text-foreground/70">
          This page demonstrates client-side interactivity. Try the interactive examples below to see how state, hooks, and event handlers work.
        </p>
      </div>

      {/* Interactive Demos */}
      <UseClientInteractiveDemo />

      <Card className="p-6 bg-purple-50 dark:bg-purple-950 border-purple-200 dark:border-purple-800">
        <h3 className="font-bold mb-3">When to Use 'use client'</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <p className="font-semibold mb-2 text-purple-700 dark:text-purple-300">Use 'use client' for:</p>
            <ul className="space-y-1 text-sm text-purple-700 dark:text-purple-300">
              <li>✓ Event listeners (onClick, onChange)</li>
              <li>✓ State (useState, useReducer)</li>
              <li>✓ Effects (useEffect)</li>
              <li>✓ Context providers</li>
              <li>✓ Browser APIs</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold mb-2 text-purple-700 dark:text-purple-300">Keep as Server Component:</p>
            <ul className="space-y-1 text-sm text-purple-700 dark:text-purple-300">
              <li>✓ Direct database access</li>
              <li>✓ Keep secrets secure</li>
              <li>✓ Large dependencies</li>
              <li>✓ Read-only data fetching</li>
              <li>✓ Search & filtering</li>
            </ul>
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-slate-100 dark:bg-slate-900 font-mono text-sm overflow-x-auto">
        <p className="mb-3 font-bold">Component Architecture:</p>
        <pre>{`'use client'  // Only add at top of component

export function InteractiveComponent() {
  const [state, setState] = useState(0)
  
  return (
    <button onClick={() => setState(s => s + 1)}>
      Count: {state}
    </button>
  )
}`}</pre>
      </Card>
    </div>
  )
}
