'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface User {
  id: number
  name: string
  email: string
  phone: string
  company: { name: string }
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(r => r.json())
      .then(data => {
        setUsers(data)
        setLoading(false)
      })
  }, [])

  if (loading) return <div className="p-8">Loading users...</div>

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-2">Users Directory</h1>
      <p className="text-foreground/70 mb-6">Browse user profiles</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {users.map(user => (
          <Link key={user.id} href={`/dashboard/users/${user.id}`}>
            <div className="p-6 bg-muted rounded-lg border border-border hover:bg-muted/80 transition cursor-pointer">
              <h3 className="font-bold text-lg mb-1">{user.name}</h3>
              <p className="text-sm text-foreground/70 mb-3">{user.email}</p>
              <p className="text-xs text-foreground/50">📞 {user.phone}</p>
              <p className="text-xs text-foreground/50 mt-2">🏢 {user.company.name}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
