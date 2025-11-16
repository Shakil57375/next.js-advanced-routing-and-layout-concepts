'use client'

import { useParams } from 'next/navigation'
import { Card } from '@/components/ui/card'

export default function CatchAllDemo() {
  const params = useParams()
  const slug = (params.slug as string[]) || []

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Advanced Routing', href: '/advanced-routing' },
    ...slug.map((item, idx) => ({
      label: item,
      href: `/advanced-routing/catchall-demo/${slug.slice(0, idx + 1).join('/')}`,
    })),
  ]

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Catch-all Routes: [...slug]</h2>
        <p className="text-foreground/70">
          This route matches any number of path segments and provides them as an array
        </p>
      </div>

      {/* Route Info */}
      <Card className="p-6 bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
        <h3 className="font-bold mb-3">Current Route Parameters</h3>
        <div className="font-mono text-sm bg-white dark:bg-black/30 p-4 rounded">
          <p className="text-blue-600 dark:text-blue-400">slug: {JSON.stringify(slug)}</p>
          <p className="text-blue-600 dark:text-blue-400 mt-2">Segments count: {slug.length}</p>
        </div>
      </Card>

      {/* Breadcrumbs */}
      <div>
        <h3 className="font-bold mb-3">Breadcrumb Navigation</h3>
        <div className="flex items-center gap-2 flex-wrap">
          {breadcrumbs.map((crumb, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <a href={crumb.href} className="text-blue-600 hover:underline dark:text-blue-400">
                {crumb.label}
              </a>
              {idx < breadcrumbs.length - 1 && (
                <span className="text-foreground/50">/</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Examples */}
      <Card className="p-6">
        <h3 className="font-bold mb-4">Try These Paths</h3>
        <ul className="space-y-2">
          {[
            '/advanced-routing/catchall-demo/docs',
            '/advanced-routing/catchall-demo/docs/routing',
            '/advanced-routing/catchall-demo/docs/routing/dynamic',
            '/advanced-routing/catchall-demo/a/b/c/d/e/f',
          ].map((path) => (
            <li key={path}>
              <a href={path} className="text-blue-600 hover:underline dark:text-blue-400 font-mono text-sm">
                {path}
              </a>
            </li>
          ))}
        </ul>
      </Card>

      {/* Code Example */}
      <Card className="p-6">
        <h3 className="font-bold mb-3">File Structure</h3>
        <div className="bg-slate-100 dark:bg-slate-900 p-4 rounded font-mono text-sm overflow-x-auto">
          {`app/
  advanced-routing/
    catchall-demo/
      [...slug]/
        page.tsx  ← You are here`}
        </div>
      </Card>
    </div>
  )
}
