// Marketing route group layout - blue modern theme
import Link from 'next/link'

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col min-h-screen" style={{ '--marketing-primary': 'var(--marketing-primary)' } as React.CSSProperties}>
      {/* Navigation Header */}
      <header className="border-b border-border/40 sticky top-0 z-50 bg-background/80 backdrop-blur-sm">
        <nav className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-xl font-bold" style={{ color: 'var(--marketing-primary)' }}>
              Route Groups
            </Link>
            <div className="flex items-center gap-6">
              <Link href="/features" className="text-sm text-foreground/70 hover:text-foreground transition">
                Features
              </Link>
              <Link href="/pricing" className="text-sm text-foreground/70 hover:text-foreground transition">
                Pricing
              </Link>
              <Link href="/docs" className="text-sm text-foreground/70 hover:text-foreground transition">
                Docs
              </Link>
              <Link href="/examples" className="text-sm text-foreground/70 hover:text-foreground transition">
                Examples
              </Link>
              <Link 
                href="/dashboard" 
                className="px-4 py-2 rounded-lg text-sm font-medium text-white transition"
                style={{ backgroundColor: 'var(--marketing-primary)' }}
              >
                Dashboard
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 mt-12 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li><Link href="#" className="hover:text-foreground transition">Features</Link></li>
                <li><Link href="#" className="hover:text-foreground transition">Pricing</Link></li>
                <li><Link href="#" className="hover:text-foreground transition">Security</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li><Link href="#" className="hover:text-foreground transition">Documentation</Link></li>
                <li><Link href="#" className="hover:text-foreground transition">Examples</Link></li>
                <li><Link href="#" className="hover:text-foreground transition">Guides</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li><Link href="#" className="hover:text-foreground transition">About</Link></li>
                <li><Link href="#" className="hover:text-foreground transition">Blog</Link></li>
                <li><Link href="#" className="hover:text-foreground transition">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li><Link href="#" className="hover:text-foreground transition">Privacy</Link></li>
                <li><Link href="#" className="hover:text-foreground transition">Terms</Link></li>
                <li><Link href="#" className="hover:text-foreground transition">License</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border/40 pt-8 text-center text-sm text-foreground/50">
            <p>&copy; 2025 Next.js Route Groups Demo. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
