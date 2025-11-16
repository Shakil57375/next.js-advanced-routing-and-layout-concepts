import { Card } from '@/components/ui/card'

export default function BundleAnalysisOptimization() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Bundle Analysis</h2>
        <p className="text-foreground/70">
          Analyze and understand your production bundle
        </p>
      </div>

      <Card className="p-6">
        <h3 className="font-bold mb-4">Bundle Analysis Tools</h3>
        <div className="space-y-3">
          {[
            {
              name: 'next/bundle-analyzer',
              command: 'ANALYZE=true next build',
              features: 'Official Next.js tool, visual breakdown',
            },
            {
              name: 'webpack-bundle-analyzer',
              command: 'npm install --save-dev webpack-bundle-analyzer',
              features: 'Interactive treemap visualization',
            },
            {
              name: 'Vercel Analytics',
              command: 'Built into Vercel deployments',
              features: 'Real user metrics, automatic tracking',
            },
            {
              name: 'source-map-explorer',
              command: 'npm install --save-dev source-map-explorer',
              features: 'Source map analysis and comparison',
            },
          ].map((tool, idx) => (
            <Card key={idx} className="p-4 border border-green-200 dark:border-green-800">
              <p className="font-bold mb-1">{tool.name}</p>
              <code className="block bg-slate-100 dark:bg-slate-900 p-2 rounded text-xs font-mono mb-2">
                {tool.command}
              </code>
              <p className="text-sm text-green-700 dark:text-green-300">{tool.features}</p>
            </Card>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="font-bold mb-4">Key Bundle Metrics</h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left p-2 font-bold">Metric</th>
              <th className="text-left p-2 font-bold">Target</th>
              <th className="text-left p-2 font-bold">Tool</th>
            </tr>
          </thead>
          <tbody>
            {[
              { metric: 'Total JS', target: '< 150KB', tool: 'lighthouse' },
              { metric: 'Main Bundle', target: '< 100KB', tool: 'webpack-analyzer' },
              { metric: 'Chunks', target: '< 50KB each', tool: 'next build' },
              { metric: 'CSS', target: '< 20KB', tool: 'purgeCSS' },
            ].map((row) => (
              <tr key={row.metric} className="border-b border-border/50">
                <td className="p-2">{row.metric}</td>
                <td className="p-2 text-green-600 dark:text-green-400">{row.target}</td>
                <td className="p-2 text-foreground/60">{row.tool}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Card className="p-6 bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800">
        <h3 className="font-bold mb-3">Optimization Strategies</h3>
        <ol className="space-y-2 text-green-700 dark:text-green-300">
          <li className="flex gap-2">
            <span className="font-bold">1.</span>
            <span>Remove unused dependencies</span>
          </li>
          <li className="flex gap-2">
            <span className="font-bold">2.</span>
            <span>Lazy load heavy libraries</span>
          </li>
          <li className="flex gap-2">
            <span className="font-bold">3.</span>
            <span>Use tree-shaking compatible packages</span>
          </li>
          <li className="flex gap-2">
            <span className="font-bold">4.</span>
            <span>Split vendor and app code</span>
          </li>
          <li className="flex gap-2">
            <span className="font-bold">5.</span>
            <span>Monitor build size in CI/CD</span>
          </li>
        </ol>
      </Card>
    </div>
  )
}
