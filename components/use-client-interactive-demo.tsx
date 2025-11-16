'use client'

import { useState, useCallback, useReducer } from 'react'
import { Card } from '@/components/ui/card'

interface TodoItem {
  id: number
  text: string
  completed: boolean
}

type TodoAction = 
  | { type: 'ADD'; text: string }
  | { type: 'TOGGLE'; id: number }
  | { type: 'DELETE'; id: number }
  | { type: 'CLEAR' }

function todoReducer(state: TodoItem[], action: TodoAction): TodoItem[] {
  switch (action.type) {
    case 'ADD':
      return [...state, { id: Date.now(), text: action.text, completed: false }]
    case 'TOGGLE':
      return state.map(item => item.id === action.id ? { ...item, completed: !item.completed } : item)
    case 'DELETE':
      return state.filter(item => item.id !== action.id)
    case 'CLEAR':
      return state.filter(item => !item.completed)
    default:
      return state
  }
}

export function UseClientInteractiveDemo() {
  const [input, setInput] = useState('')
  const [todos, dispatch] = useReducer(todoReducer, [])
  const [clickCount, setClickCount] = useState(0)
  const [toggle, setToggle] = useState(false)

  const handleAddTodo = useCallback((e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim()) {
      dispatch({ type: 'ADD', text: input })
      setInput('')
    }
  }, [input])

  const completedCount = todos.filter(t => t.completed).length

  return (
    <div className="space-y-6">
      {/* Interactive Counter */}
      <Card className="p-6 bg-purple-50 dark:bg-purple-950 border-purple-200 dark:border-purple-800">
        <h3 className="font-bold mb-4">Interactive Counter</h3>
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => setClickCount(c => c + 1)}
            className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 transition"
          >
            Click Me
          </button>
          <span className="text-3xl font-bold text-purple-600 dark:text-purple-400">
            {clickCount}
          </span>
          <button
            onClick={() => setClickCount(0)}
            className="px-4 py-2 bg-gray-300 dark:bg-gray-700 rounded hover:opacity-80 transition text-sm"
          >
            Reset
          </button>
        </div>
        <p className="text-sm text-purple-600 dark:text-purple-400">
          Demonstrates useState hook - state persists during interaction
        </p>
      </Card>

      {/* Toggle Demo */}
      <Card className="p-6">
        <h3 className="font-bold mb-4">Toggle State</h3>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setToggle(!toggle)}
            className={`px-4 py-2 rounded font-semibold transition ${
              toggle
                ? 'bg-green-600 text-white'
                : 'bg-red-600 text-white'
            }`}
          >
            {toggle ? 'ON' : 'OFF'}
          </button>
          <span className={`text-lg font-mono ${toggle ? 'text-green-600' : 'text-red-600'}`}>
            {toggle ? 'true' : 'false'}
          </span>
        </div>
      </Card>

      {/* Todo List - Reducer Pattern */}
      <Card className="p-6 space-y-4">
        <h3 className="font-bold">Todo List (useReducer)</h3>
        
        <form onSubmit={handleAddTodo} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add a new todo..."
            className="flex-1 px-3 py-2 border border-border rounded bg-background"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          >
            Add
          </button>
        </form>

        <div className="space-y-2">
          {todos.length === 0 ? (
            <p className="text-sm text-foreground/50">No todos yet. Add one above!</p>
          ) : (
            <>
              {todos.map(todo => (
                <div key={todo.id} className="flex items-center gap-3 p-2 border border-border rounded bg-muted/50">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => dispatch({ type: 'TOGGLE', id: todo.id })}
                    className="w-4 h-4 cursor-pointer"
                  />
                  <span className={`flex-1 ${todo.completed ? 'line-through text-foreground/50' : ''}`}>
                    {todo.text}
                  </span>
                  <button
                    onClick={() => dispatch({ type: 'DELETE', id: todo.id })}
                    className="text-red-600 hover:text-red-700 dark:text-red-400 text-sm font-semibold"
                  >
                    Delete
                  </button>
                </div>
              ))}
              <div className="flex justify-between text-sm text-foreground/70 pt-2 border-t border-border">
                <span>{todos.length} total · {completedCount} completed</span>
                {completedCount > 0 && (
                  <button
                    onClick={() => dispatch({ type: 'CLEAR' })}
                    className="text-blue-600 hover:underline dark:text-blue-400"
                  >
                    Clear completed
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </Card>

      {/* Key Concepts */}
      <Card className="p-6 bg-purple-50 dark:bg-purple-950 border-purple-200 dark:border-purple-800">
        <h3 className="font-bold mb-3">Hooks Used in This Demo</h3>
        <ul className="space-y-2 text-purple-700 dark:text-purple-300">
          <li>useState - Simple state management (counter, toggle)</li>
          <li>useReducer - Complex state logic (todo list)</li>
          <li>useCallback - Optimize event handlers and memoization</li>
        </ul>
      </Card>
    </div>
  )
}
