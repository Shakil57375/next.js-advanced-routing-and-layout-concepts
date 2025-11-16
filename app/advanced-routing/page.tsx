'use client'

import { Card } from '@/components/ui/card'
import Link from 'next/link'

export default function AdvancedRoutingHome() {
  const patterns = [
    {
      title: 'Catch-all Routes: [...slug]',
      description: 'Capture multiple path segments in a single route',
      example: 'docs/[...slug]',
      uses: 'Documentation sites, breadcrumb navigation, fallback routes',
      link: '/advanced-routing/catchall-demo',
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Optional Catch-all: [[...slug]]',
      description: 'Catch-all route that also matches the base path',
      example: 'docs/[[...slug]]',
      uses: 'Home page that can accept optional segments',
      link: '/advanced-routing/optional-catchall-demo',
      color: 'from-indigo-500 to-indigo-600',
    },
    {
      title: 'Dynamic Single Segments: [id]',
      description: 'Match single path segments dynamically',
      example: 'products/[id]',
      uses: 'Product pages, user profiles, detail views',
      link: '/advanced-routing/dynamic-demo',
      color: 'from-purple-500 to-purple-600',
    },
    {
      title: 'Multiple Dynamic Segments',
      description: 'Combine multiple dynamic segments in one route',
      example: '[category]/[product]/[id]',
      uses: 'Complex hierarchical routes',
      link: '/advanced-routing/multi-dynamic-demo',
      color: 'from-pink-500 to-pink-600',
    },
  ]

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold text-blue-900 dark:text-blue-100">
          Advanced Dynamic Routing
        </h2>
        <p className="text-lg text-blue-600 dark:text-blue-400 max-w-2xl mx-auto">
          Master advanced routing patterns to build flexible and scalable Next.js applications
        </p>
      </div>

      {/* Pattern Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {patterns.map((pattern, idx) => (
          <Link key={idx} href={pattern.link}>
            <Card className="h-full p-6 hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-700 transition cursor-pointer">
              <div className={`w-full h-2 rounded-t-lg bg-gradient-to-r ${pattern.color} mb-4`}></div>
              
              <h3 className="text-xl font-bold mb-2 text-blue-900 dark:text-blue-100">
                {pattern.title}
              </h3>
              
              <p className="text-blue-600 dark:text-blue-400 mb-4">
                {pattern.description}
              </p>

              <div className="bg-blue-50 dark:bg-blue-950 p-3 rounded mb-4 font-mono text-sm">
                {pattern.example}
              </div>

              <p className="text-sm text-blue-700 dark:text-blue-300">
                <span className="font-semibold">Uses:</span> {pattern.uses}
              </p>
            </Card>
          </Link>
        ))}
      </div>

      {/* Best Practices */}
      <Card className="p-8 bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
        <h3 className="text-2xl font-bold mb-4 text-blue-900 dark:text-blue-100">
          Best Practices
        </h3>
        <ul className="space-y-3 text-blue-700 dark:text-blue-300">
          <li className="flex gap-3">
            <span className="text-blue-500">✓</span>
            <span>Use specific routes before catch-all routes in your file structure</span>
          </li>
          <li className="flex gap-3">
            <span className="text-blue-500">✓</span>
            <span>Validate and sanitize route parameters from params</span>
          </li>
          <li className="flex gap-3">
            <span className="text-blue-500">✓</span>
            <span>Use optional catch-all for routes that work at base path and with segments</span>
          </li>
          <li className="flex gap-3">
            <span className="text-blue-500">✓</span>
            <span>Consider performance when matching complex path structures</span>
          </li>
        </ul>
      </Card>
    </div>
  )
}
