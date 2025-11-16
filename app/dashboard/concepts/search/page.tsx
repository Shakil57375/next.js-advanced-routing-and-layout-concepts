'use client'

import { useSearchParams } from 'next/navigation'

export default function SearchParamsPage() {
  const searchParams = useSearchParams()
  const query = searchParams.get('q') || ''
  const sort = searchParams.get('sort') || 'recent'

  return (
    <div className="p-8 max-w-3xl">
      <h1 className="text-3xl font-bold mb-4">Search Parameters</h1>
      <p className="text-foreground/70 mb-6">Query strings allow filtering and state via URLs</p>

      <div className="space-y-6">
        <ConceptBox 
          title="What are Search Parameters?" 
          content="Search parameters are query strings in URLs: ?key=value. They're separate from route segments and don't affect code structure." 
        />
        
        <ConceptBox 
          title="useSearchParams Hook" 
          content="Use useSearchParams() to read query parameters in client components. It's reactive, so components update when parameters change." 
        />
        
        <ConceptBox 
          title="URL State" 
          content="Search parameters keep UI state in the URL, allowing bookmarks and sharing. Example: /dashboard/concepts/search?q=nextjs&sort=popular" 
        />

        <div className="bg-muted p-6 rounded-lg border border-border">
          <h3 className="font-bold mb-2">Current Parameters</h3>
          <div className="space-y-2 text-sm">
            <div><span className="text-foreground/50">Query (q):</span> {query || 'none'}</div>
            <div><span className="text-foreground/50">Sort:</span> {sort}</div>
          </div>
          <div className="mt-4 space-y-2">
            <p className="text-xs text-foreground/50">Try these URLs:</p>
            <a href="?q=nextjs&sort=popular" className="block text-indigo-600 hover:underline text-xs">?q=nextjs&sort=popular</a>
            <a href="?q=react&sort=trending" className="block text-indigo-600 hover:underline text-xs">?q=react&sort=trending</a>
          </div>
        </div>
      </div>
    </div>
  )
}

function ConceptBox({ title, content }: { title: string; content: string }) {
  return (
    <div className="bg-muted p-6 rounded-lg border border-border">
      <h3 className="font-bold mb-2">{title}</h3>
      <p className="text-sm text-foreground/70">{content}</p>
    </div>
  )
}
