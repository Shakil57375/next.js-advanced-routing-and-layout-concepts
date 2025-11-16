export const metadata = {
  title: 'Internationalization (i18n)',
  description: 'Multi-language support and locale routing',
}

export default function I18nLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950 dark:to-orange-950">
      <header className="border-b border-amber-200 dark:border-amber-800 bg-white/50 dark:bg-black/20 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-amber-900 dark:text-amber-100">
                Internationalization (i18n)
              </h1>
              <p className="text-sm text-amber-600 dark:text-amber-400 mt-1">
                Multi-language routing and localization
              </p>
            </div>
            <a href="/" className="text-amber-600 hover:text-amber-900 dark:text-amber-400 dark:hover:text-amber-200">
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
