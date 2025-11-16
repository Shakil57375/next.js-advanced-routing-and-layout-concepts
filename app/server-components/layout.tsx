export const metadata = {
  title: 'Server Components vs Client Components',
  description: 'Understanding the boundaries and best practices',
}

export default function ServerComponentsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950">
      <header className="border-b border-purple-200 dark:border-purple-800 bg-white/50 dark:bg-black/20 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-purple-900 dark:text-purple-100">
                Server vs Client Components
              </h1>
              <p className="text-sm text-purple-600 dark:text-purple-400 mt-1">
                Understanding RSC boundaries, Suspense, and use client
              </p>
            </div>
            <a href="/" className="text-purple-600 hover:text-purple-900 dark:text-purple-400 dark:hover:text-purple-200">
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
