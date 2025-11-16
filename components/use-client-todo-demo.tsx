'use client'

import { useReducer, useState } from 'react'

interface Todo {
  id: number
  text: string
  completed: boolean
}

interface TodoAction {
  type: 'ADD' | 'TOGGLE' | 'DELETE'
  payload?: any
}

function todoReducer(state: Todo[], action: TodoAction): Todo[] {
  switch (action.type) {
    case 'ADD':
      return [
        ...state,
        {
          id: Date.now(),
          text: action.payload,
          completed: false,
        },
      ]
    case 'TOGGLE':
      return state.map((todo) =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    case 'DELETE':
      return state.filter((todo) => todo.id !== action.payload)
    default:
      return state
  }
}

export function UseClientTodoDemo() {
  const [todos, dispatch] = useReducer(todoReducer, [
    { id: 1, text: 'Learn Next.js routing', completed: false },
    { id: 2, text: 'Master dynamic routes', completed: false },
    { id: 3, text: 'Build a full project', completed: false },
  ])
  const [input, setInput] = useState('')
  const [count, setCount] = useState(0)

  const handleAddTodo = () => {
    if (input.trim()) {
      dispatch({ type: 'ADD', payload: input })
      setInput('')
    }
  }

  const completedCount = todos.filter((t) => t.completed).length

  return (
    <div className="space-y-6">
      {/* Counter Demo */}
      <div className="bg-gradient-to-r from-pink-100 to-rose-100 dark:from-pink-900/30 dark:to-rose-900/30 p-6 rounded-lg space-y-3">
        <p className="font-bold text-foreground">Click Counter (useState)</p>
        <div className="flex items-center gap-4">
          <div className="text-4xl font-bold text-pink-600">{count}</div>
          <button
            onClick={() => setCount(count + 1)}
            className="px-6 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition font-medium"
          >
            Increment
          </button>
          <button
            onClick={() => setCount(0)}
            className="px-6 py-2 bg-pink-200 dark:bg-pink-900 text-foreground rounded-lg hover:opacity-80 transition font-medium"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Todo List */}
      <div className="space-y-3">
        <p className="font-bold text-foreground">Todo List (useReducer)</p>
        
        {/* Input */}
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddTodo()}
            placeholder="Add a new task..."
            className="flex-1 px-4 py-2 border border-border rounded-lg bg-background text-foreground"
          />
          <button
            onClick={handleAddTodo}
            className="px-6 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition font-medium"
          >
            Add
          </button>
        </div>

        {/* Progress */}
        <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
          <p className="text-sm text-foreground/70">
            Completed: <span className="font-bold">{completedCount}</span> of{' '}
            <span className="font-bold">{todos.length}</span>
          </p>
          <div className="w-full bg-blue-200 dark:bg-blue-900 rounded-full h-2 mt-2 overflow-hidden">
            <div
              className="h-full bg-blue-500 transition-all"
              style={{ width: `${(completedCount / todos.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Todos */}
        <div className="space-y-2">
          {todos.map((todo) => (
            <div
              key={todo.id}
              className="flex items-center gap-3 p-3 border border-border rounded-lg bg-background hover:border-border/80 transition"
            >
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => dispatch({ type: 'TOGGLE', payload: todo.id })}
                className="w-5 h-5 cursor-pointer"
              />
              <span
                className={`flex-1 ${
                  todo.completed
                    ? 'line-through text-foreground/50'
                    : 'text-foreground'
                }`}
              >
                {todo.text}
              </span>
              <button
                onClick={() => dispatch({ type: 'DELETE', payload: todo.id })}
                className="px-3 py-1 text-sm bg-destructive/10 text-destructive hover:bg-destructive/20 rounded transition"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Code Example */}
      <div className="bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto">
        <pre className="text-xs font-mono">{`'use client'

import { useReducer, useState } from 'react'

export default function TodoApp() {
  const [todos, dispatch] = useReducer(todoReducer, [])
  const [count, setCount] = useState(0)
  
  return (
    <div>
      <button onClick={() => setCount(c => c + 1)}>
        Count: {count}
      </button>
      {todos.map(todo => (
        <div key={todo.id}>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => dispatch({type: 'TOGGLE', payload: todo.id})}
          />
          {todo.text}
        </div>
      ))}
    </div>
  )
}`}</pre>
      </div>
    </div>
  )
}
