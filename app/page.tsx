// Global home page - central hub for entire project
'use client'

import { RouteGroupCard } from '@/components/route-group-card'
import { ConceptBox } from '@/components/concept-box'

export default function GlobalHome() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-5xl sm:text-6xl font-bold text-balance">
            Next.js Route Groups Masterclass
          </h1>
          <p className="text-xl text-foreground/70 text-balance max-w-2xl mx-auto">
            Learn advanced routing patterns, Redux state management, and dynamic layouts through interactive examples. 
            5 completely different route groups with unique designs showcasing real-world patterns.
          </p>
          <div className="pt-4 flex gap-4 justify-center">
            <a 
              href="/dashboard" 
              className="px-6 py-3 rounded-lg font-medium text-white bg-primary hover:opacity-90 transition"
            >
              Explore Dashboard
            </a>
            <a 
              href="/features" 
              className="px-6 py-3 rounded-lg font-medium border border-border hover:bg-muted transition"
            >
              View Features
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Route Groups', value: '5' },
            { label: 'Pages', value: '20+' },
            { label: 'Concepts', value: '8' },
            { label: 'Examples', value: '50+' },
          ].map((stat, idx) => (
            <div key={idx} className="p-4 border border-border rounded-lg text-center">
              <p className="text-2xl font-bold mb-1">{stat.value}</p>
              <p className="text-xs text-foreground/60">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Route Groups Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div>
          <h2 className="text-3xl font-bold mb-2 text-center">5 Route Groups</h2>
          <p className="text-foreground/70 text-center mb-8">
            Each group demonstrates different layout patterns and features
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <RouteGroupCard
            name="Marketing"
            description="Public-facing documentation and marketing pages"
            href="/"
            icon="🚀"
            color="var(--marketing-primary)"
            features={[
              'Static routes & navigation',
              'Dynamic marketing pages',
              'Responsive layouts',
              'Feature showcase',
            ]}
          />
          <RouteGroupCard
            name="Dashboard"
            description="Interactive learning platform with sidebar navigation"
            href="/dashboard"
            icon="📊"
            color="var(--dashboard-primary)"
            features={[
              'Redux state management',
              'API integration (RTK Query)',
              'Dynamic routes [id]',
              'Sidebar layout pattern',
            ]}
          />
          <RouteGroupCard
            name="Admin"
            description="Dark theme analytics dashboard for management"
            href="/admin"
            icon="⚙️"
            color="var(--admin-primary)"
            features={[
              'Analytics dashboard',
              'Top navigation layout',
              'User management tables',
              'Dark theme design',
            ]}
          />
          <RouteGroupCard
            name="Blog"
            description="Article-focused layout with warm design"
            href="/blog"
            icon="📝"
            color="var(--blog-primary)"
            features={[
              'Article listing',
              'Dynamic blog routes',
              'Responsive typography',
              'Category filtering',
            ]}
          />
          <RouteGroupCard
            name="API Explorer"
            description="Code-focused API documentation and guides"
            href="/api-explorer"
            icon="🔧"
            color="var(--api-primary)"
            features={[
              'API documentation',
              'Code examples',
              'Error handling guide',
              'Technical references',
            ]}
          />
          <RouteGroupCard
            name="Learning Center"
            description="Comprehensive guides and tutorials"
            href="/docs"
            icon="📚"
            color="var(--marketing-primary)"
            features={[
              'Routing concepts',
              'State management',
              'Best practices',
              'Performance tips',
            ]}
          />
        </div>
      </section>

      {/* Key Concepts */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">Key Concepts Covered</h2>
          <p className="text-foreground/70">
            Master essential Next.js patterns and best practices
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ConceptBox
            title="Route Groups"
            description="Organize routes without affecting URLs"
            details={[
              'Group routes logically with (groupName)',
              'Multiple layouts per application',
              'Clean code organization',
              'Different designs per section',
            ]}
            color="var(--marketing-primary)"
          />
          <ConceptBox
            title="Dynamic Routes"
            description="Create flexible URLs with parameters"
            details={[
              'Single parameters with [id]',
              'Catch-all routes with [...slug]',
              'Optional catch-all [[...slug]]',
              'Access params in components',
            ]}
            color="var(--dashboard-primary)"
          />
          <ConceptBox
            title="Redux & Persistence"
            description="Manage complex state predictably"
            details={[
              'Redux Toolkit slices',
              'Automatic localStorage persistence',
              'Time-travel debugging',
              'Type-safe hooks',
            ]}
            color="var(--admin-primary)"
          />
          <ConceptBox
            title="API Integration"
            description="Fetch and manage external data"
            details={[
              'JSONPlaceholder API examples',
              'Error handling patterns',
              'Loading states',
              'Real-world data flow',
            ]}
            color="var(--blog-primary)"
          />
          <ConceptBox
            title="Nested Layouts"
            description="Compose layouts for complex apps"
            details={[
              'Layout hierarchy and nesting',
              'Preserve UI during navigation',
              'Shared layouts',
              'Performance optimization',
            ]}
            color="var(--api-primary)"
          />
          <ConceptBox
            title="Design Systems"
            description="Build cohesive visual experiences"
            details={[
              'Semantic design tokens',
              'Route-specific themes',
              'Responsive layouts',
              'Dark mode support',
            ]}
            color="var(--marketing-primary)"
          />
        </div>
      </section>

      {/* Learning Path */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">Recommended Learning Path</h2>
          <p className="text-foreground/70">
            Follow this sequence for optimal learning
          </p>
        </div>

        <div className="space-y-3">
          {[
            {
              step: 1,
              title: 'Start with Marketing',
              description: 'Understand route groups and static routes',
              link: '/',
            },
            {
              step: 2,
              title: 'Explore Dashboard',
              description: 'Learn Redux, dynamic routes, and API integration',
              link: '/dashboard',
            },
            {
              step: 3,
              title: 'Check Admin Panel',
              description: 'See how different layouts work for same data',
              link: '/admin',
            },
            {
              step: 4,
              title: 'Read Blog Articles',
              description: 'Deep dives into concepts with examples',
              link: '/blog',
            },
            {
              step: 5,
              title: 'Study API Docs',
              description: 'Learn API patterns and best practices',
              link: '/api-explorer',
            },
          ].map((item) => (
            <a 
              key={item.step} 
              href={item.link}
              className="p-6 border border-border rounded-lg hover:border-border/80 hover:shadow-md transition cursor-pointer group"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  {item.step}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold group-hover:underline">{item.title}</h3>
                  <p className="text-sm text-foreground/70 mt-1">{item.description}</p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Features Highlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 border-t border-border/40 mt-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">What You'll Learn</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { icon: '🗂️', title: 'Route Organization', desc: 'Structure complex apps with route groups' },
            { icon: '🔀', title: 'Dynamic Routing', desc: 'Create flexible URLs with parameters' },
            { icon: '⚡', title: 'State Management', desc: 'Master Redux with persistence' },
            { icon: '🔗', title: 'API Integration', desc: 'Fetch and manage data effectively' },
            { icon: '📐', title: 'Layout Patterns', desc: 'Build reusable layout hierarchies' },
            { icon: '🎨', title: 'Design Systems', desc: 'Create cohesive visual themes' },
            { icon: '📱', title: 'Responsive Design', desc: 'Mobile-first with Tailwind' },
            { icon: '🚀', title: 'Best Practices', desc: 'Production-ready patterns' },
          ].map((feature, idx) => (
            <div key={idx} className="p-6 border border-border rounded-lg">
              <div className="text-3xl mb-3">{feature.icon}</div>
              <h3 className="font-bold mb-2">{feature.title}</h3>
              <p className="text-sm text-foreground/70">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-primary/10 border border-primary/20 rounded-lg p-12 text-center space-y-4">
          <h2 className="text-2xl font-bold">Ready to Master Route Groups?</h2>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            Dive into any route group to start learning. Each section builds on fundamental concepts while 
            demonstrating unique patterns and real-world scenarios.
          </p>
          <div className="pt-4 flex gap-4 justify-center">
            <a href="/dashboard" className="px-6 py-3 rounded-lg font-medium text-white bg-primary hover:opacity-90 transition">
              Go to Dashboard
            </a>
            <a href="/docs" className="px-6 py-3 rounded-lg font-medium border border-border hover:bg-muted transition">
              Read Docs
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 mt-12 py-8 px-4 text-center text-sm text-foreground/50">
        <p>Next.js Route Groups Masterclass • Learn by doing • Real examples • Production patterns</p>
      </footer>
    </div>
  )
}
