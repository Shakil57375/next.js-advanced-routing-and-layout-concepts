'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface Post {
  id: number
  title: string
  body: string
  userId: number
}

interface Comment {
  id: number
  name: string
  email: string
  body: string
  postId: number
}

export default function PostDetailPage({ params }: { params: { id: string } }) {
  const [post, setPost] = useState<Post | null>(null)
  const [comments, setComments] = useState<Comment[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}`).then(r => r.json()),
      fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}/comments`).then(r => r.json())
    ]).then(([post, comments]) => {
      setPost(post)
      setComments(comments)
      setLoading(false)
    })
  }, [params.id])

  if (loading) return <div className="p-8">Loading...</div>
  if (!post) return <div className="p-8">Post not found</div>

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <Link href="/dashboard/posts" className="text-indigo-600 hover:underline text-sm mb-6 inline-block">← Back to Posts</Link>
      
      <article className="bg-muted p-8 rounded-lg mb-8 border border-border">
        <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
        <div className="text-sm text-foreground/70 mb-6">Post #{post.id} • User #{post.userId}</div>
        <p className="text-lg leading-relaxed">{post.body}</p>
      </article>

      <div>
        <h2 className="text-2xl font-bold mb-4">Comments ({comments.length})</h2>
        <div className="space-y-4">
          {comments.map(comment => (
            <div key={comment.id} className="bg-card p-4 rounded-lg border border-border">
              <div className="font-bold text-sm mb-1">{comment.name}</div>
              <div className="text-xs text-foreground/50 mb-2">{comment.email}</div>
              <p className="text-sm">{comment.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
