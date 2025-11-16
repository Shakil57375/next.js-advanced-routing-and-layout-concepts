'use client'

import { useLanguage } from '@/hooks/use-language'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function PlaygroundHub() {
  const { mounted } = useLanguage()

  if (!mounted) return null

  const playgrounds = [
    {
      id: 'routing',
      title: 'Dynamic Routing',
      description: 'Try [id] and [...slug] patterns interactively',
      icon: '🔗',
      href: '/dashboard/posts/1',
    },
    {
      id: 'state',
      title: 'State Management',
      description: 'Interactive useState and useReducer examples',
      icon: '⚡',
      href: '/dashboard',
    },
    {
      id: 'forms',
      title: 'Form Handling',
      description: 'Build and validate forms like a pro',
      icon: '📝',
      href: '/dashboard/posts',
    },
    {
      id: 'api',
      title: 'API Integration',
      description: 'Fetch and display real API data',
      icon: '🌐',
      href: '/admin',
    },
  ]

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold">Interactive Playgrounds</h1>
          <p className="text-lg text-foreground/70">Learn by doing - try examples and experiment</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {playgrounds.map((playground) => (
            <Link
              key={playground.id}
              href={playground.href}
              className="p-6 rounded-xl border-2 border-border hover:border-primary hover:shadow-xl transition group"
            >
              <div className="text-4xl mb-3">{playground.icon}</div>
              <h3 className="text-xl font-bold group-hover:text-primary transition">{playground.title}</h3>
              <p className="text-foreground/60 mt-2 mb-4">{playground.description}</p>
              <Button size="sm" className="w-full">Try It</Button>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
