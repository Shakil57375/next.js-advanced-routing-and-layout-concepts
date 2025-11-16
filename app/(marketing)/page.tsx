'use client'

import { useLanguage } from '@/hooks/use-language'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function Home() {
  const { t, mounted } = useLanguage()

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-8">
        <div className="text-center space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 className="text-5xl sm:text-7xl font-black bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            {t('home.title')}
          </h1>
          <p className="text-xl text-foreground/70 text-balance max-w-3xl mx-auto leading-relaxed">
            {t('home.subtitle')}
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/learn">
              <Button size="lg" className="gap-2 bg-gradient-to-r from-primary to-primary/80">
                🚀 Start Learning
              </Button>
            </Link>
            <Link href="/docs">
              <Button size="lg" variant="outline">
                📖 Documentation
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-12">
          {[
            { icon: '📚', label: 'Learning Levels', value: '3' },
            { icon: '🌍', label: 'Languages', value: '4' },
            { icon: '💻', label: 'Interactive Demos', value: '10+' },
            { icon: '⭐', label: 'Code Examples', value: '50+' },
          ].map((stat, i) => (
            <div 
              key={i}
              className="p-6 rounded-xl border border-border/40 bg-card hover:border-primary/20 hover:shadow-lg transition hover:scale-105"
            >
              <div className="text-4xl mb-2">{stat.icon}</div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-foreground/60">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Learning Paths */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12">
        <div className="text-center space-y-2">
          <h2 className="text-4xl font-bold">Learning Paths</h2>
          <p className="text-foreground/60">Choose your level and start mastering Next.js</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { level: 'Beginner', color: 'from-green-500 to-emerald-600', icon: '🌱', desc: 'Perfect for newcomers', href: '/learn/beginner' },
            { level: 'Intermediate', color: 'from-blue-500 to-indigo-600', icon: '🎓', desc: 'Build real projects', href: '/learn/intermediate' },
            { level: 'Advanced', color: 'from-purple-500 to-pink-600', icon: '🚀', desc: 'Expert techniques', href: '/learn/advanced' },
          ].map((path, i) => (
            <Link 
              key={i}
              href={path.href}
              className="group p-8 rounded-2xl border-2 border-border/40 hover:border-primary hover:shadow-xl transition bg-card hover:bg-primary/5"
            >
              <div className={`text-5xl mb-4 bg-gradient-to-br ${path.color} bg-clip-text text-transparent`}>
                {path.icon}
              </div>
              <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition">{path.level}</h3>
              <p className="text-foreground/60">{path.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Features Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12 border-t border-border/40">
        <div className="text-center space-y-2">
          <h2 className="text-4xl font-bold">What You'll Learn</h2>
          <p className="text-foreground/60">Comprehensive coverage of Next.js frontend concepts</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: '📁', title: 'File-Based Routing', desc: 'Automatic route creation from files' },
            { icon: '🔗', title: 'Dynamic Routes', desc: '[id] parameters and [...slug] patterns' },
            { icon: '⚡', title: 'State Management', desc: 'useState, useReducer, and custom hooks' },
            { icon: '🖥️', title: 'Server Components', desc: 'RSC fundamentals and use client' },
            { icon: '⏳', title: 'Suspense & Streaming', desc: 'Loading states and concurrent rendering' },
            { icon: '🌍', title: 'Internationalization', desc: 'Multi-language routing and content' },
            { icon: '🔌', title: 'API Integration', desc: 'Fetching data and error handling' },
            { icon: '🛡️', title: 'Middleware', desc: 'Request/response handling' },
            { icon: '⚙️', title: 'Advanced Patterns', desc: 'Performance optimization tips' },
          ].map((feature, idx) => (
            <div key={idx} className="p-6 border border-border rounded-lg hover:border-primary hover:shadow-md transition">
              <div className="text-3xl mb-3">{feature.icon}</div>
              <h3 className="font-bold mb-2">{feature.title}</h3>
              <p className="text-sm text-foreground/70">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Recommended Path */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-8">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold mb-2">Recommended Learning Path</h2>
          <p className="text-foreground/70">Follow this sequence for optimal learning</p>
        </div>

        <div className="space-y-3">
          {[
            { step: 1, title: 'Start with Beginner', desc: 'Learn routing basics and file structure', link: '/learn/beginner', icon: '📚' },
            { step: 2, title: 'Try Interactive Demos', desc: 'Practice with live code examples', link: '/playground', icon: '🎮' },
            { step: 3, title: 'Explore Intermediate', desc: 'Master dynamic routes and patterns', link: '/learn/intermediate', icon: '🔧' },
            { step: 4, title: 'Learn Advanced Topics', desc: 'Server components and optimization', link: '/learn/advanced', icon: '🚀' },
            { step: 5, title: 'Reference Docs', desc: 'Use as your learning companion', link: '/docs', icon: '📖' },
          ].map((item) => (
            <Link 
              key={item.step} 
              href={item.link}
              className="p-6 border border-border rounded-lg hover:border-primary hover:shadow-md transition cursor-pointer group bg-card"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/60 text-primary-foreground flex items-center justify-center font-bold text-lg">
                  {item.step}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg group-hover:text-primary transition">{item.title}</h3>
                  <p className="text-sm text-foreground/70 mt-1">{item.desc}</p>
                </div>
                <span className="text-2xl">{item.icon}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-primary to-primary/60 rounded-2xl p-12 text-center space-y-4 text-white">
          <h2 className="text-3xl font-bold">Ready to Master Next.js?</h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Start with beginner basics, progress through interactive playgrounds, and become an expert developer. All content is multilingual and beginner-friendly.
          </p>
          <div className="pt-4 flex gap-4 justify-center flex-wrap">
            <Link href="/learn">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                Start Learning Now
              </Button>
            </Link>
            <Link href="/docs">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                View Documentation
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 mt-20 py-8 px-4 text-center text-sm text-foreground/50">
        <p>Next.js Academy • Learn from Beginner to Expert • 4 Languages • 100+ Examples • Interactive & Actionable</p>
      </footer>
    </div>
  )
}
