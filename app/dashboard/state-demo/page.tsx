'use client'

import { useState } from 'react'
import { useAppDispatch, useAppSelector } from '@/lib/hooks'
import { toggleSidebar } from '@/lib/store/ui-slice'

export default function StateDemoPage() {
  const [count, setCount] = useState(0)
  const sidebarOpen = useAppSelector(state => state.ui.sidebarOpen)
  const dispatch = useAppDispatch()

  return (
    <div className="p-8 max-w-3xl">
      <h1 className="text-3xl font-bold mb-4">Redux State Demo</h1>
      <p className="text-foreground/70 mb-6">Interactive demonstration of state management</p>

      <div className="space-y-6">
        <div className="bg-muted p-6 rounded-lg border border-border">
          <h3 className="font-bold mb-4">Local State Example</h3>
          <div className="flex items-center gap-4">
            <span className="text-2xl font-bold">{count}</span>
            <button onClick={() => setCount(c => c + 1)} className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">
              Increment
            </button>
            <button onClick={() => setCount(c => c - 1)} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
              Decrement
            </button>
            <button onClick={() => setCount(0)} className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
              Reset
            </button>
          </div>
          <p className="text-xs text-foreground/50 mt-4">This state resets on page refresh (local useState)</p>
        </div>

        <div className="bg-muted p-6 rounded-lg border border-border">
          <h3 className="font-bold mb-4">Redux State Example</h3>
          <div className="space-y-3">
            <div className="text-sm">
              <span className="text-foreground/50">Sidebar Status:</span> {sidebarOpen ? 'Open' : 'Closed'}
            </div>
            <button 
              onClick={() => dispatch(toggleSidebar())} 
              className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
            >
              Toggle Sidebar
            </button>
            <p className="text-xs text-foreground/50">This state persists in localStorage via Redux Persist</p>
          </div>
        </div>

        <ConceptBox 
          title="Redux Persist" 
          content="The sidebar state uses Redux Persist to automatically save to localStorage. Close this tab and reopen - the sidebar state is preserved!" 
        />

        <ConceptBox 
          title="State Management Comparison" 
          content="Local state (count) is useful for temporary UI. Redux state (sidebar) persists and syncs across the app." 
        />
      </div>
    </div>
  )
}

function ConceptBox({ title, content }: { title: string; content: string }) {
  return (
    <div className="bg-card p-6 rounded-lg border border-border">
      <h3 className="font-bold mb-2">{title}</h3>
      <p className="text-sm text-foreground/70">{content}</p>
    </div>
  )
}
