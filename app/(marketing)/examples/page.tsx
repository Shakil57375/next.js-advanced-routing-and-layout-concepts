// Real-world examples page
export default function ExamplesPage() {
  const examples = [
    {
      name: 'Multi-Layout Application',
      description: 'See how route groups enable different layouts for different sections',
      path: '/dashboard'
    },
    {
      name: 'Redux State Persistence',
      description: 'Watch state persist across page reloads automatically',
      path: '/dashboard'
    },
    {
      name: 'Dynamic Route Parameters',
      description: 'Navigate to dynamic post and user detail pages',
      path: '/dashboard/posts'
    },
    {
      name: 'API Data Fetching',
      description: 'See real data from JSONPlaceholder API in action',
      path: '/dashboard/users'
    },
    {
      name: 'Dark Theme Analytics',
      description: 'Explore the admin dashboard with dark theme design',
      path: '/admin'
    },
    {
      name: 'Responsive Layouts',
      description: 'Test on mobile, tablet, and desktop screens',
      path: '/dashboard'
    },
  ]

  return (
    <div className="py-12 space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-4xl font-bold">Real-World Examples</h1>
        <p className="text-lg text-foreground/70">
          Interactive demonstrations of advanced Next.js patterns
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {examples.map((example, idx) => (
          <a 
            key={idx}
            href={example.path}
            className="p-6 border border-border rounded-lg hover:border-border/80 hover:shadow-md transition"
          >
            <h3 className="font-bold text-lg mb-2" style={{ color: 'var(--marketing-primary)' }}>
              {example.name}
            </h3>
            <p className="text-foreground/70 text-sm">{example.description}</p>
            <div className="mt-4 flex items-center gap-2 text-sm font-medium" style={{ color: 'var(--marketing-primary)' }}>
              Try it →
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}
