'use client'

import { useLanguage } from '@/hooks/use-language'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function DocsHub() {
  const { mounted } = useLanguage()

  if (!mounted) return null

  const docSections = [
    {
      category: 'Fundamentals',
      icon: '📚',
      topics: [
        { title: 'What is Next.js?', desc: 'Framework basics' },
        { title: 'File-Based Routing', desc: 'How files become pages' },
        { title: 'Creating Pages', desc: 'Your first page' },
        { title: 'Layouts', desc: 'Shared UI structures' },
      ]
    },
    {
      category: 'Routing',
      icon: '🛣️',
      topics: [
        { title: 'Static Routes', desc: 'Fixed paths' },
        { title: 'Dynamic Routes', desc: '[id] patterns' },
        { title: 'Catch-All Routes', desc: '[...slug] patterns' },
        { title: 'Optional Catch-All', desc: '[[...slug]] optional' },
      ]
    },
    {
      category: 'State & Data',
      icon: '⚡',
      topics: [
        { title: 'useState Hook', desc: 'Component state' },
        { title: 'useReducer Hook', desc: 'Complex state' },
        { title: 'useEffect Hook', desc: 'Side effects' },
        { title: 'Custom Hooks', desc: 'Reusable logic' },
      ]
    },
    {
      category: 'Server Components',
      icon: '🖥️',
      topics: [
        { title: 'RSC Basics', desc: 'React Server Components' },
        { title: 'use client', desc: 'Interactive components' },
        { title: 'Server Actions', desc: 'Server functions' },
        { title: 'Data Fetching', desc: 'API integration' },
      ]
    },
    {
      category: 'Advanced',
      icon: '🚀',
      topics: [
        { title: 'Suspense', desc: 'Loading states' },
        { title: 'Middleware', desc: 'Request handling' },
        { title: 'Performance', desc: 'Optimization' },
        { title: 'Deployment', desc: 'Go live' },
      ]
    },
    {
      category: 'i18n',
      icon: '🌍',
      topics: [
        { title: 'Multi-Language', desc: 'Language support' },
        { title: 'Localization', desc: 'Regional content' },
        { title: 'Language Detection', desc: 'Auto-detect' },
        { title: 'Translations', desc: 'Manage content' },
      ]
    },
  ]

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold">Documentation Hub</h1>
          <p className="text-lg text-foreground/70">Complete reference guide for Next.js concepts</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {docSections.map((section, idx) => (
            <Card key={idx} className="hover:shadow-lg transition">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{section.icon}</span>
                  <CardTitle className="text-2xl">{section.category}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {section.topics.map((topic, i) => (
                    <button
                      key={i}
                      className="w-full text-left p-3 rounded-lg hover:bg-primary/10 transition border border-transparent hover:border-primary/50"
                    >
                      <h4 className="font-bold">{topic.title}</h4>
                      <p className="text-sm text-foreground/60">{topic.desc}</p>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-gradient-to-r from-primary/10 to-primary/5 p-8 rounded-xl border border-primary/20">
          <h2 className="text-2xl font-bold mb-6">Quick Navigation</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            <Link href="/learn/beginner"><Button className="w-full" variant="outline">Beginner</Button></Link>
            <Link href="/learn/intermediate"><Button className="w-full" variant="outline">Intermediate</Button></Link>
            <Link href="/learn/advanced"><Button className="w-full" variant="outline">Advanced</Button></Link>
            <Link href="/playground"><Button className="w-full" variant="outline">Playground</Button></Link>
          </div>
        </div>
      </div>
    </div>
  )
}
