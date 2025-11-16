'use client'

import { useState, useReducer } from 'react'
import { useLanguage } from '@/hooks/use-language'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function StatePlayground() {
  const { t } = useLanguage()
  
  // useState example
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')

  // useReducer example
  const [todo, dispatchTodo] = useReducer((state: any, action: any) => {
    switch (action.type) {
      case 'ADD':
        return [...state, { id: Date.now(), text: action.payload }]
      case 'REMOVE':
        return state.filter((t: any) => t.id !== action.payload)
      default:
        return state
    }
  }, [])

  const [todoInput, setTodoInput] = useState('')

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold mb-2">⚡ State Management Playground</h1>
          <p className="text-foreground/70">Interactive examples of useState and useReducer</p>
        </div>

        {/* useState Examples */}
        <Card>
          <CardHeader>
            <CardTitle>useState - Simple State</CardTitle>
            <CardDescription>Learn how to store and update values</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Counter */}
            <div className="space-y-3">
              <h3 className="font-bold">Counter Example:</h3>
              <div className="p-6 bg-background rounded-lg border-2 border-border text-center space-y-4">
                <div className="text-5xl font-bold text-primary">{count}</div>
                <div className="flex gap-2 justify-center">
                  <Button onClick={() => setCount(count - 1)} variant="outline">-</Button>
                  <Button onClick={() => setCount(0)} variant="outline">Reset</Button>
                  <Button onClick={() => setCount(count + 1)}>+</Button>
                </div>
              </div>
            </div>

            {/* Name Input */}
            <div className="space-y-3">
              <h3 className="font-bold">Form Input Example:</h3>
              <div className="space-y-3">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Type your name..."
                  className="w-full px-4 py-2 rounded-lg border-2 border-border focus:border-primary focus:outline-none"
                />
                {name && <p className="text-lg">Hello, <span className="font-bold text-primary">{name}</span>! 👋</p>}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* useReducer Example */}
        <Card>
          <CardHeader>
            <CardTitle>useReducer - Complex State</CardTitle>
            <CardDescription>Perfect for managing multiple related values</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <h3 className="font-bold">Todo List Example:</h3>
              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  value={todoInput}
                  onChange={(e) => setTodoInput(e.target.value)}
                  placeholder="Add a new todo..."
                  className="flex-1 px-4 py-2 rounded-lg border-2 border-border focus:border-primary focus:outline-none"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && todoInput) {
                      dispatchTodo({ type: 'ADD', payload: todoInput })
                      setTodoInput('')
                    }
                  }}
                />
                <Button onClick={() => {
                  if (todoInput) {
                    dispatchTodo({ type: 'ADD', payload: todoInput })
                    setTodoInput('')
                  }
                }}>
                  Add
                </Button>
              </div>

              <div className="space-y-2">
                {todo.length === 0 ? (
                  <p className="text-foreground/50 text-center py-8">No todos yet. Add one above!</p>
                ) : (
                  todo.map((item: any) => (
                    <div key={item.id} className="flex items-center justify-between p-3 bg-background rounded-lg border border-border hover:border-primary/50 transition">
                      <span>{item.text}</span>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => dispatchTodo({ type: 'REMOVE', payload: item.id })}
                      >
                        Remove
                      </Button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Code Explanation */}
        <Card>
          <CardHeader>
            <CardTitle>Code Explanation</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h4 className="font-bold mb-2">useState Syntax:</h4>
                <pre className="bg-background p-4 rounded-lg overflow-auto text-sm">
{`const [value, setValue] = useState(initialValue)

// In the example above:
const [count, setCount] = useState(0)

// count = 0 (initial value)
// setCount = function to update it
// setCount(1) → count becomes 1`}
                </pre>
              </div>
              <div>
                <h4 className="font-bold mb-2">useReducer Syntax:</h4>
                <pre className="bg-background p-4 rounded-lg overflow-auto text-sm">
{`const [state, dispatch] = useReducer(reducer, initialState)

// reducer function handles different action types
function reducer(state, action) {
  switch(action.type) {
    case 'ADD':
      return [...state, action.payload]
    default:
      return state
  }
}`}
                </pre>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex gap-4 justify-center pt-8">
          <Link href="/playground/routing">
            <Button variant="outline">Previous</Button>
          </Link>
          <Link href="/playground/server-client">
            <Button>Next Playground</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
