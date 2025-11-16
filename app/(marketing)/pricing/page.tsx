// Pricing plans page
export default function PricingPage() {
  const plans = [
    {
      name: 'Starter',
      price: 'Free',
      description: 'Perfect for learning',
      features: ['All examples included', 'Local storage only', 'Redux Persist demo', 'Dark/Light theme']
    },
    {
      name: 'Pro',
      price: '$29',
      description: 'For development',
      features: ['All starter features', 'API integration', 'User management', 'Admin analytics', 'Priority support'],
      highlighted: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For production',
      features: ['All pro features', 'Custom deployment', 'Advanced analytics', 'Team collaboration', 'SLA support']
    },
  ]

  return (
    <div className="py-12 space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-4xl font-bold">Pricing Plans</h1>
        <p className="text-lg text-foreground/70">
          Choose the perfect plan for your learning journey
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, idx) => (
          <div 
            key={idx} 
            className={`p-8 rounded-lg border transition ${
              plan.highlighted 
                ? 'border-2 shadow-lg scale-105' 
                : 'border border-border hover:border-border/80'
            }`}
            style={{ borderColor: plan.highlighted ? 'var(--marketing-primary)' : undefined }}
          >
            <h3 className="font-bold text-2xl mb-2">{plan.name}</h3>
            <div className="text-3xl font-bold mb-2" style={{ color: 'var(--marketing-primary)' }}>
              {plan.price}
            </div>
            <p className="text-foreground/70 text-sm mb-6">{plan.description}</p>
            <button 
              className="w-full py-2 rounded-lg font-medium text-white mb-8 transition hover:opacity-90"
              style={{ backgroundColor: plan.highlighted ? 'var(--marketing-primary)' : undefined }}
            >
              {plan.highlighted ? 'Get Started' : 'Learn More'}
            </button>
            <ul className="space-y-3">
              {plan.features.map((feature, i) => (
                <li key={i} className="text-sm text-foreground/70 flex items-start gap-2">
                  <span className="text-xs mt-1" style={{ color: 'var(--marketing-primary)' }}>✓</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
