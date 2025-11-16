import { Suspense } from 'react'
import { Card } from '@/components/ui/card'

export const revalidate = 60

async function UsersList() {
  await new Promise(resolve => setTimeout(resolve, 1000))
  const users = [
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin' },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'Editor' },
    { id: 3, name: 'Carol Davis', email: 'carol@example.com', role: 'Viewer' },
  ]
  
  return (
    <div className="space-y-2">
      {users.map(user => (
        <div key={user.id} className="p-3 border border-purple-200 dark:border-purple-800 rounded bg-purple-50/50 dark:bg-purple-950/50">
          <p className="font-semibold text-purple-900 dark:text-purple-100">{user.name}</p>
          <p className="text-sm text-purple-700 dark:text-purple-400">{user.email}</p>
          <span className="inline-block text-xs mt-1 px-2 py-1 bg-purple-200 dark:bg-purple-800 rounded">
            {user.role}
          </span>
        </div>
      ))}
    </div>
  )
}

async function DatabaseStats() {
  await new Promise(resolve => setTimeout(resolve, 800))
  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded text-center">
        <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">2,547</p>
        <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">Total Users</p>
      </div>
      <div className="p-4 bg-green-50 dark:bg-green-950 rounded text-center">
        <p className="text-2xl font-bold text-green-600 dark:text-green-400">1,893</p>
        <p className="text-xs text-green-600 dark:text-green-400 mt-1">Active Today</p>
      </div>
      <div className="p-4 bg-orange-50 dark:bg-orange-950 rounded text-center">
        <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">324</p>
        <p className="text-xs text-orange-600 dark:text-orange-400 mt-1">New This Week</p>
      </div>
    </div>
  )
}

function LoadingStats() {
  return (
    <div className="grid grid-cols-3 gap-4">
      {[1, 2, 3].map(i => (
        <div key={i} className="p-4 bg-gray-200 dark:bg-gray-800 rounded animate-pulse h-20" />
      ))}
    </div>
  )
}

export default function RSCDemo() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">RSC (React Server Components)</h2>
        <p className="text-foreground/70">
          This page is a Server Component. It directly fetches data and securely executes on the server.
        </p>
      </div>

      {/* Database Stats with Suspense */}
      <Card className="p-6">
        <h3 className="font-bold mb-4">Database Statistics</h3>
        <Suspense fallback={<LoadingStats />}>
          <DatabaseStats />
        </Suspense>
      </Card>

      {/* Users List with Suspense */}
      <Card className="p-6">
        <h3 className="font-bold mb-4">Users from Database</h3>
        <Suspense fallback={
          <div className="space-y-2">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-16 bg-gray-200 dark:bg-gray-800 rounded animate-pulse" />
            ))}
          </div>
        }>
          <UsersList />
        </Suspense>
      </Card>

      {/* Benefits */}
      <Card className="p-6 bg-purple-50 dark:bg-purple-950 border-purple-200 dark:border-purple-800">
        <h3 className="font-bold mb-3">RSC Advantages</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <ul className="space-y-2 text-purple-700 dark:text-purple-300">
            <li>✓ Direct database access</li>
            <li>✓ Secure API keys server-only</li>
            <li>✓ Large dependencies stay server-side</li>
            <li>✓ Zero JavaScript for data fetching</li>
          </ul>
          <ul className="space-y-2 text-purple-700 dark:text-purple-300">
            <li>✓ Automatic code elimination</li>
            <li>✓ Reduced bundle size</li>
            <li>✓ Works with Suspense & streaming</li>
            <li>✓ Built-in ISR support</li>
          </ul>
        </div>
      </Card>

      {/* ISR Explanation */}
      <Card className="p-6 bg-slate-100 dark:bg-slate-900">
        <h3 className="font-bold mb-3">Incremental Static Regeneration (ISR)</h3>
        <code className="block bg-white dark:bg-black/30 p-3 rounded font-mono text-sm mb-3">
          export const revalidate = 60 {`// Revalidate every 60 seconds`}
        </code>
        <p className="text-sm text-foreground/70">
          This page is pre-rendered at build time and automatically revalidated every 60 seconds. Perfect for data that updates occasionally.
        </p>
      </Card>

      {/* RSC vs Client Pattern */}
      <Card className="p-6">
        <h3 className="font-bold mb-3">Server Component Pattern</h3>
        <div className="bg-slate-100 dark:bg-slate-900 p-4 rounded font-mono text-sm overflow-x-auto">
          <pre>{`// No 'use client' directive
// This is a Server Component by default

export default async function Page() {
  // Direct database access on server
  const data = await db.query.users.findMany()
  
  // Can use Suspense for streaming
  return (
    <Suspense fallback={<Loading />}>
      <DataDisplay data={data} />
    </Suspense>
  )
}`}</pre>
        </div>
      </Card>
    </div>
  )
}
