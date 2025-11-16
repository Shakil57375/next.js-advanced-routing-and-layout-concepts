import { Card } from '@/components/ui/card'

export default function FontsOptimization() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Font Optimization</h2>
        <p className="text-foreground/70">
          Optimize web fonts for performance and visual stability
        </p>
      </div>

      <Card className="p-6">
        <h3 className="font-bold mb-4">Font Strategies</h3>
        <div className="space-y-4">
          {[
            {
              strategy: 'System Font Stack',
              pros: 'Fastest, no downloads',
              cons: 'Less unique branding',
              code: 'font-family: system-ui, -apple-system',
            },
            {
              strategy: 'Next/Font Google',
              pros: 'Automatic subsetting, optimization',
              cons: 'External dependency',
              code: "const geist = Geist({ subsets: ['latin'] })",
            },
            {
              strategy: 'Self-Hosted',
              pros: 'Full control, GDPR compliant',
              cons: 'Manual optimization',
              code: '@font-face { src: url("/fonts/custom.woff2") }',
            },
          ].map((item, idx) => (
            <Card key={idx} className="p-4 border border-green-200 dark:border-green-800">
              <h4 className="font-bold mb-2">{item.strategy}</h4>
              <div className="grid grid-cols-2 gap-4 mb-3 text-sm">
                <div>
                  <span className="text-green-700 dark:text-green-300">✓ {item.pros}</span>
                </div>
                <div>
                  <span className="text-red-700 dark:text-red-300">✗ {item.cons}</span>
                </div>
              </div>
              <code className="block bg-slate-100 dark:bg-slate-900 p-2 rounded text-xs font-mono">
                {item.code}
              </code>
            </Card>
          ))}
        </div>
      </Card>

      <Card className="p-6 bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800">
        <h3 className="font-bold mb-3">Best Practices</h3>
        <ul className="space-y-2 text-green-700 dark:text-green-300">
          <li>✓ Use only necessary font weights (400, 600, 700)</li>
          <li>✓ Subset fonts to only used characters</li>
          <li>✓ Preload critical fonts in head</li>
          <li>✓ Use font-display: swap to avoid blank text</li>
          <li>✓ Use WOFF2 format for modern browsers</li>
          <li>✓ Limit number of font families to 2-3 max</li>
        </ul>
      </Card>

      <Card className="p-6 bg-slate-100 dark:bg-slate-900 font-mono text-sm overflow-x-auto">
        <p className="mb-3 font-bold">Implementation Pattern:</p>
        <pre>{`import { Geist, Geist_Mono } from 'next/font/google'

const geist = Geist({ 
  subsets: ['latin'],
  weight: ['400', '600', '700'],
})

const geistMono = Geist_Mono({ 
  subsets: ['latin'],
})

export default function RootLayout() {
  return (
    <html>
      <body className={geist.className}>
        {/* Content */}
      </body>
    </html>
  )
}`}</pre>
      </Card>
    </div>
  )
}
