'use client'

import Link from 'next/link'

const blogContent: Record<string, { title: string; author: string; date: string; content: string }> = {
  'getting-started': {
    title: 'Getting Started with Next.js 16',
    author: 'Sarah Chen',
    date: '2025-01-15',
    content: `Next.js 16 introduces powerful features for building modern applications...`
  },
  'route-groups-guide': {
    title: 'Complete Guide to Route Groups',
    author: 'Alex Rivera',
    date: '2025-01-10',
    content: `Route groups are a powerful Next.js feature that helps organize your application...`
  },
  'redux-state-management': {
    title: 'Redux State Management in Next.js',
    author: 'Jordan Lee',
    date: '2025-01-05',
    content: `Redux Persist automatically saves your application state to localStorage...`
  },
  'api-integration': {
    title: 'Fetching Data from APIs',
    author: 'Morgan Davis',
    date: '2024-12-28',
    content: `When building modern applications, you often need to fetch data from external APIs...`
  },
}

export default function BlogArticlePage({ params }: { params: { slug: string } }) {
  const article = blogContent[params.slug]

  if (!article) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12">
        <p>Article not found</p>
        <Link href="/blog" className="text-amber-600 hover:underline">Back to Blog</Link>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/blog" className="text-amber-600 hover:underline text-sm mb-6 inline-block">← Back to Articles</Link>
      
      <article>
        <header className="mb-8 pb-8 border-b border-border">
          <h1 className="text-4xl font-bold mb-4" style={{ color: '#d97706' }}>{article.title}</h1>
          <div className="flex items-center gap-4 text-sm text-foreground/60">
            <span>by {article.author}</span>
            <span>•</span>
            <span>{article.date}</span>
          </div>
        </header>

        <div className="prose dark:prose-invert max-w-none">
          <p className="text-lg leading-relaxed text-foreground/80">{article.content}</p>
          <p className="text-lg leading-relaxed text-foreground/80">This is a dynamic blog post created using the [slug] dynamic routing pattern. Replace this content with your actual article text.</p>
        </div>
      </article>
    </div>
  )
}
