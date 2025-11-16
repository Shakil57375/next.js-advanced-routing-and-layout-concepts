// Features showcase page
export default function FeaturesPage() {
  const features = [
    {
      title: 'Route Groups',
      description: 'Organize routes without affecting URL structure using (groupName) convention',
      details: ['Multiple layouts per app', 'Clean URL structure', 'Logical organization']
    },
    {
      title: 'Dynamic Routes',
      description: 'Create flexible routing with [id] and [slug] parameters',
      details: ['Single parameters', 'Multiple parameters', 'Catch-all routes']
    },
    {
      title: 'Redux State',
      description: 'Manage complex application state with Redux Toolkit',
      details: ['Type-safe reducers', 'Thunk middleware', 'Time-travel debugging']
    },
    {
      title: 'Persistence',
      description: 'Automatically save and restore state with Redux Persist',
      details: ['LocalStorage integration', 'Automatic hydration', 'Configurable storage']
    },
    {
      title: 'API Integration',
      description: 'Fetch and manage data with real JSONPlaceholder API',
      details: ['Real data fetching', 'Error handling', 'Loading states']
    },
    {
      title: 'Responsive Design',
      description: 'Mobile-first design that works on all screen sizes',
      details: ['Tailwind CSS', 'Semantic tokens', 'Accessible components']
    },
  ]

  return (
    <div className="py-12 space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Features</h1>
        <p className="text-lg text-foreground/70">
          Explore the comprehensive feature set built into this learning platform
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, idx) => (
          <div key={idx} className="p-6 border border-border rounded-lg hover:border-border/80 hover:shadow-md transition">
            <h3 className="font-bold text-lg mb-2" style={{ color: 'var(--marketing-primary)' }}>{feature.title}</h3>
            <p className="text-foreground/70 text-sm mb-4">{feature.description}</p>
            <ul className="space-y-2">
              {feature.details.map((detail, i) => (
                <li key={i} className="text-sm text-foreground/60 flex items-start gap-2">
                  <span className="text-xs mt-1" style={{ color: 'var(--marketing-primary)' }}>✓</span>
                  {detail}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
