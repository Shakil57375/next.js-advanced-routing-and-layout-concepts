'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface User {
  id: number
  name: string
  email: string
  phone: string
  website: string
  company: { name: string }
  address: { street: string; city: string }
}

interface Post {
  id: number
  title: string
}

export default function UserDetailPage({ params }: { params: { id: string } }) {
  const [user, setUser] = useState<User | null>(null)
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      fetch(`https://jsonplaceholder.typicode.com/users/${params.id}`).then(r => r.json()),
      fetch(`https://jsonplaceholder.typicode.com/posts?userId=${params.id}`).then(r => r.json())
    ]).then(([user, posts]) => {
      setUser(user)
      setPosts(posts)
      setLoading(false)
    })
  }, [params.id])

  if (loading) return <div className="p-8">Loading...</div>
  if (!user) return <div className="p-8">User not found</div>

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <Link href="/dashboard/users" className="text-indigo-600 hover:underline text-sm mb-6 inline-block">← Back to Users</Link>
      
      <div className="bg-muted p-8 rounded-lg mb-8 border border-border">
        <h1 className="text-3xl font-bold mb-4">{user.name}</h1>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div><span className="text-foreground/50">Email:</span> {user.email}</div>
          <div><span className="text-foreground/50">Phone:</span> {user.phone}</div>
          <div><span className="text-foreground/50">Company:</span> {user.company.name}</div>
          <div><span className="text-foreground/50">Website:</span> {user.website}</div>
          <div><span className="text-foreground/50">City:</span> {user.address.city}</div>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Posts by {user.name} ({posts.length})</h2>
        <div className="space-y-2">
          {posts.map(post => (
            <Link key={post.id} href={`/dashboard/posts/${post.id}`}>
              <div className="p-3 bg-card rounded border border-border hover:bg-card/80 transition cursor-pointer text-sm">
                {post.title}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
