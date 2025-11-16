'use client'

import { Card } from '@/components/ui/card'
import Link from 'next/link'

export default function ServerComponentsHome() {
  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold text-purple-900 dark:text-purple-100">
          React Server Components Deep Dive
        </h2>
        <p className="text-lg text-purple-600 dark:text-purple-400">
          Master the boundaries between server and client rendering
        </p>
      </div>

      {/* Comparison Table */}
      <Card className="p-6 overflow-x-auto">
        <h3 className="font-bold mb-4">Server vs Client Components</h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-purple-200 dark:border-purple-800">
              <th className="text-left p-3 font-bold">Capability</th>
              <th className="text-center p-3 font-bold">Server</th>
              <th className="text-center p-3 font-bold">Client</th>
            </tr>
          </thead>
          <tbody>
            {[
              { feature: 'Access backend directly', server: true, client: false },
              { feature: 'Keep sensitive data secure', server: true, client: false },
              { feature: 'Use heavy dependencies', server: true, client: false },
              { feature: 'Use hooks (useState, etc)', server: false, client: true },
              { feature: 'Event listeners', server: false, client: true },
              { feature: 'Effects & lifecycle', server: false, client: true },
              { feature: 'Context providers', server: false, client: true },
            ].map((row) => (
              <tr key={row.feature} className="border-b border-purple-100 dark:border-purple-900">
                <td className="p-3">{row.feature}</td>
                <td className="text-center p-3">{row.server ? '✓' : '✗'}</td>
                <td className="text-center p-3">{row.client ? '✓' : '✗'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Pattern Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link href="/server-components/rsc-demo">
          <Card className="h-full p-6 hover:shadow-lg transition cursor-pointer">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mb-4">
              <span className="text-xl">⚙️</span>
            </div>
            <h3 className="font-bold mb-2">RSC Patterns</h3>
            <p className="text-sm text-purple-600 dark:text-purple-400">
              Server Component patterns and data fetching
            </p>
          </Card>
        </Link>

        <Link href="/server-components/suspense-demo">
          <Card className="h-full p-6 hover:shadow-lg transition cursor-pointer">
            <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900 rounded-lg flex items-center justify-center mb-4">
              <span className="text-xl">⏳</span>
            </div>
            <h3 className="font-bold mb-2">Suspense Boundaries</h3>
            <p className="text-sm text-pink-600 dark:text-pink-400">
              Loading states and concurrent rendering
            </p>
          </Card>
        </Link>

        <Link href="/server-components/use-client-demo">
          <Card className="h-full p-6 hover:shadow-lg transition cursor-pointer">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mb-4">
              <span className="text-xl">🖱️</span>
            </div>
            <h3 className="font-bold mb-2">use client Boundaries</h3>
            <p className="text-sm text-purple-600 dark:text-purple-400">
              Interactive components and hooks
            </p>
          </Card>
        </Link>
      </div>

      {/* Best Practices */}
      <Card className="p-8 bg-purple-50 dark:bg-purple-950 border-purple-200 dark:border-purple-800">
        <h3 className="text-xl font-bold mb-4">Best Practices</h3>
        <ul className="space-y-3 text-purple-700 dark:text-purple-300">
          <li className="flex gap-3">
            <span>✓</span>
            <span>Keep Server Components by default, add use client only when needed</span>
          </li>
          <li className="flex gap-3">
            <span>✓</span>
            <span>Move use client boundaries as deep as possible in the component tree</span>
          </li>
          <li className="flex gap-3">
            <span>✓</span>
            <span>Use Suspense for loading states and data fetching</span>
          </li>
          <li className="flex gap-3">
            <span>✓</span>
            <span>Avoid fetching in useEffect - use RSCs or Server Actions</span>
          </li>
        </ul>
      </Card>
    </div>
  )
}
