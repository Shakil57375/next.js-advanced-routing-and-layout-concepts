import { Card } from '@/components/ui/card'

export default function CodeSplittingOptimization() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Code Splitting</h2>
        <p className="text-foreground/70">
          Automatically split code at route and component boundaries
        </p>
      </div>

      <Card className="p-6">
        <h3 className="font-bold mb-4">Types of Code Splitting</h3>
        <div className="space-y-4">
          {[
            {
              type: 'Route-based Splitting',
              description: 'Automatic per route via App Router',
              benefit: 'Each page only loads its code',
              example: '/dashboard code ≠ /blog code',
            },
            {
              type: 'Component-based Splitting',
              description: 'Dynamic imports with React.lazy/Suspense',
              benefit: 'Load components on demand',
              example: 'Modals, sidebars, etc only loaded when needed',
            },
            {
              type: 'Vendor Splitting',
              description: 'Separate third-party libraries',
              benefit: 'Cache vendors independently from app',
              example: 'React vendor code cached longer',
            },
          ].map((item, idx) => (
            <Card key={idx} className="p-4 border border-green-200 dark:border-green-800">
              <h4 className="font-bold mb-2">{item.type}</h4>
              <p className="text-sm text-foreground/70 mb-2">{item.description}</p>
              <p className="text-sm text-green-700 dark:text-green-300 mb-1">
                <span className="font-semibold">Benefit:</span> {item.benefit}
              </p>
              <p className="text-xs bg-slate-100 dark:bg-slate-900 p-2 rounded font-mono">
                {item.example}
              </p>
            </Card>
          ))}
        </div>
      </Card>

      <Card className="p-6 bg-slate-100 dark:bg-slate-900 font-mono text-sm overflow-x-auto">
        <p className="mb-3 font-bold">Dynamic Import Pattern:</p>
        <pre>{`// Load component on demand
const HeavyComponent = dynamic(
  () => import('@/components/heavy'),
  { 
    loading: () => <LoadingSpinner />,
    ssr: false, // Optional: disable SSR
  }
)

export default function Page() {
  return <HeavyComponent />
}`}</pre>
      </Card>

      <Card className="p-6 bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800">
        <h3 className="font-bold mb-3">Measurement & Monitoring</h3>
        <ul className="space-y-2 text-green-700 dark:text-green-300">
          <li>✓ Use Bundle Analyzer to identify large modules</li>
          <li>✓ Monitor First Contentful Paint (FCP)</li>
          <li>✓ Check JavaScript execution time</li>
          <li>✓ Compare bundle sizes between builds</li>
          <li>✓ Use npm/yarn analyze commands</li>
        </ul>
      </Card>
    </div>
  )
}
