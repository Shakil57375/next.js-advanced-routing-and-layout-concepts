// Reusable route group card component
import Link from 'next/link'

interface RouteGroupCardProps {
  name: string
  description: string
  href: string
  icon: string
  color: string
  features: string[]
}

export function RouteGroupCard({
  name,
  description,
  href,
  icon,
  color,
  features,
}: RouteGroupCardProps) {
  return (
    <Link href={href}>
      <div className="group p-6 border border-border rounded-lg hover:border-border/80 hover:shadow-lg transition h-full cursor-pointer">
        <div className="flex items-start justify-between mb-3">
          <span className="text-4xl">{icon}</span>
          <span className="text-xs font-bold uppercase px-2 py-1 rounded" style={{ backgroundColor: color, color: 'white' }}>
            Explore
          </span>
        </div>
        <h3 className="text-lg font-bold mb-2 group-hover:underline" style={{ color }}>
          {name}
        </h3>
        <p className="text-sm text-foreground/70 mb-4">{description}</p>
        <div className="space-y-1">
          {features.map((feature, idx) => (
            <div key={idx} className="text-xs text-foreground/60 flex items-start gap-2">
              <span className="mt-1" style={{ color }}>✓</span>
              {feature}
            </div>
          ))}
        </div>
      </div>
    </Link>
  )
}
