import Link from 'next/link'

interface BlogPost {
  slug: string
  title: string
  excerpt: string
  date: string
  author: string
}

const blogPosts: BlogPost[] = [
  {
    slug: 'getting-started',
    title: 'Getting Started with Next.js 16',
    excerpt: 'Learn the basics of Next.js 16 and set up your first project',
    date: '2025-01-15',
    author: 'Sarah Chen'
  },
  {
    slug: 'route-groups-guide',
    title: 'Complete Guide to Route Groups',
    excerpt: 'Master route groups to organize your application structure',
    date: '2025-01-10',
    author: 'Alex Rivera'
  },
  {
    slug: 'redux-state-management',
    title: 'Redux State Management in Next.js',
    excerpt: 'Implement robust state management with Redux and Redux Persist',
    date: '2025-01-05',
    author: 'Jordan Lee'
  },
  {
    slug: 'api-integration',
    title: 'Fetching Data from APIs',
    excerpt: 'Best practices for API integration in Next.js applications',
    date: '2024-12-28',
    author: 'Morgan Davis'
  },
]

export default function BlogPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h2 className="text-3xl font-bold mb-4">Latest Articles</h2>
        <p className="text-foreground/70">Learn Next.js routing patterns and best practices</p>
      </div>

      <div className="space-y-6">
        {blogPosts.map(post => (
          <Link key={post.slug} href={`/blog/${post.slug}`}>
            <article className="p-6 bg-muted rounded-lg border border-border hover:bg-muted/80 transition cursor-pointer">
              <h3 className="text-xl font-bold mb-2" style={{ color: '#d97706' }}>{post.title}</h3>
              <p className="text-foreground/70 mb-4">{post.excerpt}</p>
              <div className="flex items-center justify-between text-xs text-foreground/50">
                <span>{post.date}</span>
                <span>by {post.author}</span>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </div>
  )
}
