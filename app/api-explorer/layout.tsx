import Link from 'next/link'

export default function APIExplorerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen bg-background">
      <aside className="w-64 border-r border-border/40 overflow-y-auto bg-muted/30">
        <div className="p-6 border-b border-border/40">
          <Link href="/api-explorer" className="block">
            <h2 className="font-bold text-lg font-mono" style={{ color: '#0891b2' }}>
              API Explorer
            </h2>
            <p className="text-xs text-foreground/50">v1.0</p>
          </Link>
        </div>

        <nav className="p-4 space-y-1">
          <NavSection title="Getting Started">
            <NavLink href="/api-explorer" label="Overview" />
            <NavLink href="/api-explorer/quickstart" label="Quick Start" />
            <NavLink href="/api-explorer/authentication" label="Authentication" />
          </NavSection>

          <NavSection title="Resources">
            <NavLink href="/api-explorer/posts" label="Posts Endpoint" />
            <NavLink href="/api-explorer/users" label="Users Endpoint" />
            <NavLink href="/api-explorer/comments" label="Comments Endpoint" />
          </NavSection>

          <NavSection title="Guides">
            <NavLink href="/api-explorer/examples" label="Code Examples" />
            <NavLink href="/api-explorer/errors" label="Error Handling" />
            <NavLink href="/api-explorer/rate-limits" label="Rate Limits" />
          </NavSection>

          <div className="pt-4 mt-4 border-t border-border/40">
            <Link href="/" className="text-xs hover:underline text-foreground/60">Back to Home</Link>
          </div>
        </nav>
      </aside>

      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  )
}

function NavSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h3 className="text-xs font-bold uppercase text-foreground/50 mb-3 px-2">{title}</h3>
      <div className="space-y-1">
        {children}
      </div>
    </div>
  )
}

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="block px-3 py-2 rounded text-sm hover:bg-background transition text-foreground/70 hover:text-foreground"
    >
      {label}
    </Link>
  )
}
