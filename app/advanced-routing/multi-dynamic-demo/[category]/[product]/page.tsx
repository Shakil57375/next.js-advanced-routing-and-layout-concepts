'use client'

import { useParams } from 'next/navigation'
import { Card } from '@/components/ui/card'
import Link from 'next/link'

export default function MultiDynamicDemo() {
  const params = useParams()
  const category = params.category as string
  const product = params.product as string

  const data: Record<string, Record<string, any>> = {
    electronics: {
      laptop: { name: 'Gaming Laptop', price: '$1299', specs: 'RTX 4090, 32GB RAM' },
      phone: { name: 'Flagship Phone', price: '$999', specs: '120Hz Display, 5G' },
      watch: { name: 'Smart Watch', price: '$399', specs: 'Always-on Display' },
    },
    accessories: {
      case: { name: 'Premium Case', price: '$49', specs: 'Titanium frame' },
      charger: { name: 'Fast Charger', price: '$79', specs: '100W PD' },
      cable: { name: 'USB-C Cable', price: '$19', specs: '6ft length' },
    },
    software: {
      pro: { name: 'Pro Suite', price: '$99/mo', specs: 'Full features' },
      basic: { name: 'Basic Plan', price: '$29/mo', specs: 'Essential tools' },
      enterprise: { name: 'Enterprise', price: 'Custom', specs: 'Unlimited' },
    },
  }

  const categoryData = data[category]
  const productData = categoryData?.[product]
  const categories = Object.keys(data)

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Multiple Dynamic Segments</h2>
        <p className="text-foreground/70">
          This route demonstrates combining multiple dynamic segments: [category]/[product]
        </p>
      </div>

      {/* Current Selection */}
      {productData ? (
        <Card className="p-6 bg-purple-50 dark:bg-purple-950 border-purple-200 dark:border-purple-800">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-2xl font-bold mb-2">{productData.name}</h3>
              <p className="text-sm text-purple-600 dark:text-purple-400">
                {category} → {product}
              </p>
            </div>
            <span className="text-2xl font-bold text-purple-600 dark:text-purple-400">
              {productData.price}
            </span>
          </div>
          <p><span className="font-semibold">Specs:</span> {productData.specs}</p>
        </Card>
      ) : (
        <Card className="p-6 bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800">
          <p className="text-red-700 dark:text-red-300">
            Product not found. Try selecting from the categories below.
          </p>
        </Card>
      )}

      {/* Navigation */}
      <div className="space-y-4">
        <h3 className="font-bold text-lg">Browse by Category</h3>
        <div className="space-y-3">
          {categories.map((cat) => (
            <div key={cat}>
              <p className="font-semibold capitalize mb-2 text-purple-700 dark:text-purple-300">
                {cat}
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {Object.keys(data[cat]).map((prod) => (
                  <Link
                    key={prod}
                    href={`/advanced-routing/multi-dynamic-demo/${cat}/${prod}`}
                    className={`p-3 rounded border transition ${
                      category === cat && product === prod
                        ? 'bg-purple-200 dark:bg-purple-800 border-purple-400 dark:border-purple-600'
                        : 'border-purple-200 dark:border-purple-800 hover:bg-purple-50 dark:hover:bg-purple-950'
                    }`}
                  >
                    <p className="text-sm font-semibold capitalize">{prod}</p>
                    <p className="text-xs text-foreground/60">{data[cat][prod].price}</p>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Card className="p-6 bg-purple-50 dark:bg-purple-950 border-purple-200 dark:border-purple-800">
        <h3 className="font-bold mb-3">Route Structure</h3>
        <code className="block bg-white dark:bg-black/30 p-4 rounded font-mono text-sm mb-3">
          app/advanced-routing/multi-dynamic-demo/[category]/[product]/page.tsx
        </code>
        <p className="text-sm text-purple-700 dark:text-purple-300">
          Each segment becomes a parameter: category = "{category}", product = "{product}"
        </p>
      </Card>
    </div>
  )
}
