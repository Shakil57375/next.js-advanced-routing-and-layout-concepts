'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface Post {
  id: number
  title: string
  body: string
  userId: number
}

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(res => res.json())
      .then(data => {
        setPosts(data.slice(0, 12))
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  if (loading) return <div className="p-8">Loading posts...</div>
  if (error) return <div className="p-8 text-red-500">Error: {error}</div>

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-2">Posts</h1>
      <p className="text-foreground/70 mb-6">Data fetched from JSONPlaceholder API</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {posts.map(post => (
          <Link key={post.id} href={`/dashboard/posts/${post.id}`}>
            <div className="p-6 bg-muted rounded-lg border border-border hover:bg-muted/80 transition cursor-pointer">
              <h3 className="font-bold text-lg mb-2 line-clamp-2">{post.title}</h3>
              <p className="text-sm text-foreground/70 line-clamp-3">{post.body}</p>
              <div className="mt-4 text-xs text-foreground/50">Post #{post.id} • User #{post.userId}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
