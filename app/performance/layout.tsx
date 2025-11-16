export const metadata = {
  title: 'Performance Optimization',
  description: 'Images, fonts, code splitting, and bundle analysis',
}

export default function PerformanceLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950">
      <header className="border-b border-green-200 dark:border-green-800 bg-white/50 dark:bg-black/20 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-green-900 dark:text-green-100">
                Performance Optimization
              </h1>
              <p className="text-sm text-green-600 dark:text-green-400 mt-1">
                Images, fonts, code splitting, and bundle analysis
              </p>
            </div>
            <a href="/" className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-200">
              ← Back Home
            </a>
          </div>
        </div>
      </header>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {children}
      </div>
    </div>
  )
}
