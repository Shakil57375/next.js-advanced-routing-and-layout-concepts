import { Card } from '@/components/ui/card'

export default function ImagesOptimization() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Image Optimization with Next/Image</h2>
        <p className="text-foreground/70">
          Use Next.js Image component for automatic optimization
        </p>
      </div>

      <Card className="p-6">
        <h3 className="font-bold mb-4">Key Features</h3>
        <ul className="space-y-3 text-foreground/70">
          <li className="flex gap-3">
            <span className="text-green-600">✓</span>
            <span><strong>Responsive:</strong> Automatically serves correctly sized images</span>
          </li>
          <li className="flex gap-3">
            <span className="text-green-600">✓</span>
            <span><strong>Lazy Loading:</strong> Images load only when entering viewport</span>
          </li>
          <li className="flex gap-3">
            <span className="text-green-600">✓</span>
            <span><strong>Format Optimization:</strong> Serves modern formats like WebP</span>
          </li>
          <li className="flex gap-3">
            <span className="text-green-600">✓</span>
            <span><strong>Blur Placeholder:</strong> Smooth loading with placeholder</span>
          </li>
          <li className="flex gap-3">
            <span className="text-green-600">✓</span>
            <span><strong>CLS Prevention:</strong> Prevents layout shift during load</span>
          </li>
        </ul>
      </Card>

      <Card className="p-6 bg-slate-100 dark:bg-slate-900 font-mono text-sm overflow-x-auto">
        <p className="mb-3 font-bold">Usage Pattern:</p>
        <pre>{`import Image from 'next/image'

export default function Hero() {
  return (
    <Image
      src="/hero.jpg"
      alt="Hero image"
      width={1200}
      height={600}
      priority
      placeholder="blur"
    />
  )
}`}</pre>
      </Card>

      <Card className="p-6 bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800">
        <h3 className="font-bold mb-3">Best Practices</h3>
        <ul className="space-y-2 text-green-700 dark:text-green-300">
          <li>✓ Always specify width and height to prevent layout shift</li>
          <li>✓ Use priority=true for above-the-fold images</li>
          <li>✓ Use sizes prop for responsive images</li>
          <li>✓ Optimize source images before uploading</li>
          <li>✓ Use WebP or AVIF formats when possible</li>
        </ul>
      </Card>
    </div>
  )
}
