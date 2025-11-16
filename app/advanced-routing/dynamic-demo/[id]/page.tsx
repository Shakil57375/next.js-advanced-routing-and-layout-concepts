'use client'

import { useParams } from 'next/navigation'
import { Card } from '@/components/ui/card'

export default function DynamicDemo() {
  const params = useParams()
  const id = params.id as string

  // Mock product data
  const products: Record<string, any> = {
    '1': { name: 'Product 1', price: '$99', category: 'Electronics' },
    '2': { name: 'Product 2', price: '$149', category: 'Accessories' },
    '3': { name: 'Product 3', price: '$199', category: 'Premium' },
  }

  const product = products[id]

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Dynamic Single Segment: [id]</h2>
        <p className="text-foreground/70">
          This route matches a single path segment and passes it as a parameter
        </p>
      </div>

      {product ? (
        <Card className="p-6 bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
          <h3 className="font-bold mb-4 text-lg">{product.name}</h3>
          <div className="space-y-2 mb-4">
            <p><span className="font-semibold">Price:</span> {product.price}</p>
            <p><span className="font-semibold">Category:</span> {product.category}</p>
            <p><span className="font-semibold">ID:</span> {id}</p>
          </div>
          <p className="text-sm text-foreground/70">
            This data was fetched based on the [id] parameter from the URL.
          </p>
        </Card>
      ) : (
        <Card className="p-6 bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800">
          <p className="text-red-700 dark:text-red-300">
            Product with ID "{id}" not found. Try 1, 2, or 3.
          </p>
        </Card>
      )}

      <Card className="p-6">
        <h3 className="font-bold mb-4">Available Products</h3>
        <div className="space-y-2">
          {Object.entries(products).map(([key, product]) => (
            <a
              key={key}
              href={`/advanced-routing/dynamic-demo/${key}`}
              className="block p-3 border border-blue-200 dark:border-blue-800 rounded hover:bg-blue-50 dark:hover:bg-blue-950 transition"
            >
              <p className="font-semibold">{product.name}</p>
              <p className="text-sm text-foreground/70">{product.price}</p>
            </a>
          ))}
        </div>
      </Card>

      <Card className="p-6 bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
        <h3 className="font-bold mb-3">Route Pattern</h3>
        <code className="block bg-white dark:bg-black/30 p-4 rounded font-mono text-sm">
          app/advanced-routing/dynamic-demo/[id]/page.tsx
        </code>
        <p className="text-sm text-blue-700 dark:text-blue-300 mt-3">
          The [id] matches exactly one segment. Change the URL to see different products.
        </p>
      </Card>
    </div>
  )
}
