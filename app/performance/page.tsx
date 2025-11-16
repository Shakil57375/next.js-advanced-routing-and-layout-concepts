'use client'

import { Card } from '@/components/ui/card'
import Link from 'next/link'

export default function PerformanceHome() {
  const topics = [
    {
      title: 'Image Optimization',
      description: 'Next/Image for automatic optimization and responsive loading',
      link: '/performance/images',
      icon: '🖼️',
    },
    {
      title: 'Font Optimization',
      description: 'Font subsetting, preloading, and system font stacks',
      link: '/performance/fonts',
      icon: '🔤',
    },
    {
      title: 'Code Splitting',
      description: 'Route-based and component-based code splitting',
      link: '/performance/code-splitting',
      icon: '✂️',
    },
    {
      title: 'Bundle Analysis',
      description: 'Analyze and reduce your production bundle size',
      link: '/performance/bundle-analysis',
      icon: '📊',
    },
  ]

  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold text-green-900 dark:text-green-100">
          Performance Optimization Strategies
        </h2>
        <p className="text-lg text-green-600 dark:text-green-400">
          Build fast, efficient applications with Next.js
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {topics.map((topic, idx) => (
          <Link key={idx} href={topic.link}>
            <Card className="h-full p-6 hover:shadow-lg hover:border-green-300 dark:hover:border-green-700 transition cursor-pointer">
              <div className="text-3xl mb-3">{topic.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-green-900 dark:text-green-100">
                {topic.title}
              </h3>
              <p className="text-green-600 dark:text-green-400">
                {topic.description}
              </p>
            </Card>
          </Link>
        ))}
      </div>

      <Card className="p-8 bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800">
        <h3 className="text-2xl font-bold mb-4 text-green-900 dark:text-green-100">
          Performance Metrics
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'FCP', desc: 'First Contentful Paint' },
            { label: 'LCP', desc: 'Largest Contentful Paint' },
            { label: 'CLS', desc: 'Cumulative Layout Shift' },
            { label: 'TTB', desc: 'Time to Interactive' },
          ].map((metric, idx) => (
            <div key={idx} className="p-4 bg-white dark:bg-black/30 rounded">
              <p className="font-bold text-green-900 dark:text-green-100">{metric.label}</p>
              <p className="text-xs text-green-600 dark:text-green-400 mt-1">{metric.desc}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
