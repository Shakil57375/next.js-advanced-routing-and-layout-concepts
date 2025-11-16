'use client'

import Link from 'next/link'

export default function DashboardHome() {
  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Dashboard Overview</h1>
        <p className="text-foreground/70">Welcome to the interactive learning platform</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <DemoCard 
          title="Posts from API"
          description="Fetch real data from JSONPlaceholder"
          href="/dashboard/posts"
          icon="📝"
        />
        <DemoCard 
          title="Users Directory"
          description="Browse user profiles and details"
          href="/dashboard/users"
          icon="👥"
        />
        <DemoCard 
          title="Redux Demo"
          description="Interactive state management showcase"
          href="/dashboard/state-demo"
          icon="🔄"
        />
      </div>

      <div>
        <h2 className="text-xl font-bold mb-4">Learning Concepts</h2>
        <div className="grid grid-cols-3 gap-4">
          <ConceptLink href="/dashboard/concepts/dynamic" title="Dynamic Routes" />
          <ConceptLink href="/dashboard/concepts/layouts" title="Nested Layouts" />
          <ConceptLink href="/dashboard/concepts/search" title="Search Parameters" />
        </div>
      </div>
    </div>
  )
}

function DemoCard({ title, description, href, icon }: any) {
  return (
    <Link href={href} className="p-6 bg-muted rounded-lg hover:bg-muted/80 transition border border-border">
      <div className="text-2xl mb-2">{icon}</div>
      <h3 className="font-bold mb-1">{title}</h3>
      <p className="text-sm text-foreground/70">{description}</p>
    </Link>
  )
}

function ConceptLink({ href, title }: any) {
  return (
    <Link href={href} className="p-4 bg-card rounded-lg hover:bg-card/80 transition border border-border text-center">
      <p className="font-medium text-sm">{title}</p>
    </Link>
  )
}
