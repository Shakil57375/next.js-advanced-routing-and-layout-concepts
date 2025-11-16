import Link from 'next/link'

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="border-b border-border/40 sticky top-0 z-40 bg-background/80 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-6">
            <Link href="/blog" className="inline-block">
              <h1 className="text-2xl font-bold" style={{ color: '#d97706' }}>
                Knowledge Hub
              </h1>
              <p className="text-xs text-foreground/50 mt-1">Articles & Tutorials</p>
            </Link>
          </div>
          <nav className="flex gap-8 border-t border-border/40 py-4">
            <Link href="/blog" className="text-sm font-medium hover:underline" style={{ color: '#d97706' }}>
              Latest
            </Link>
            <Link href="/" className="text-sm text-foreground/70 hover:text-foreground transition">
              Back to Home
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t border-border/40 mt-16 py-8 bg-muted/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-foreground/50">
            Learn Next.js routing patterns through articles and tutorials
          </p>
        </div>
      </footer>
    </div>
  )
}
