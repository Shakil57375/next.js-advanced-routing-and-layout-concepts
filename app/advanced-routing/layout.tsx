export const metadata = {
  title: 'Advanced Routing Patterns',
  description: 'Master catch-all, optional catch-all, and dynamic routes',
}

export default function AdvancedRoutingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950">
      {/* Navigation Header */}
      <header className="border-b border-blue-200 dark:border-blue-800 bg-white/50 dark:bg-black/20 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                Advanced Routing Patterns
              </h1>
              <p className="text-sm text-blue-600 dark:text-blue-400 mt-1">
                Catch-all, optional catch-all, and dynamic route segments
              </p>
            </div>
            <a href="/" className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-200">
              ← Back Home
            </a>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {children}
      </div>
    </div>
  )
}
