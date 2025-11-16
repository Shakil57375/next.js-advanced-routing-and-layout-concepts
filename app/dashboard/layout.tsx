'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useAppSelector, useAppDispatch } from '@/lib/hooks'
import { toggleSidebar } from '@/lib/store/ui-slice'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const sidebarOpen = useAppSelector((state) => state.ui.sidebarOpen)
  const dispatch = useAppDispatch()

  return (
    <div className="flex h-screen" style={{ '--dashboard-primary': '#4f46e5' } as React.CSSProperties}>
      {/* Sidebar */}
      <aside 
        className={`${
          sidebarOpen ? 'w-64' : 'w-0'
        } transition-all duration-300 border-r border-border bg-muted overflow-hidden flex flex-col`}
      >
        <div className="p-6 border-b border-border">
          <h2 className="font-bold text-lg" style={{ color: '#4f46e5' }}>
            Dashboard
          </h2>
          <p className="text-xs text-foreground/50">Interactive Learning</p>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          <div>
            <h3 className="text-xs font-bold text-foreground/50 uppercase mb-3 px-3">Core</h3>
            <SidebarLink href="/dashboard" label="Overview" icon="📊" />
            <SidebarLink href="/dashboard/posts" label="Posts" icon="📝" />
            <SidebarLink href="/dashboard/users" label="Users" icon="👥" />
          </div>

          <div className="pt-4 border-t border-border">
            <h3 className="text-xs font-bold text-foreground/50 uppercase mb-3 px-3">Learning</h3>
            <SidebarLink href="/dashboard/concepts/dynamic" label="Dynamic Routes" icon="🔀" />
            <SidebarLink href="/dashboard/concepts/layouts" label="Nested Layouts" icon="📐" />
            <SidebarLink href="/dashboard/concepts/search" label="Search Params" icon="🔍" />
          </div>

          <div className="pt-4 border-t border-border">
            <h3 className="text-xs font-bold text-foreground/50 uppercase mb-3 px-3">Demo</h3>
            <SidebarLink href="/dashboard/state-demo" label="Redux Demo" icon="🔄" />
          </div>

          <div className="pt-4 border-t border-border">
            <h3 className="text-xs font-bold text-foreground/50 uppercase mb-3 px-3">Other Sections</h3>
            <SidebarLink href="/" label="Marketing" icon="🚀" />
            <SidebarLink href="/admin" label="Admin" icon="⚙️" />
            <SidebarLink href="/blog" label="Blog" icon="📚" />
            <SidebarLink href="/api-explorer" label="API" icon="🔧" />
          </div>
        </nav>

        <div className="p-4 border-t border-border text-xs text-foreground/50 text-center">
          <p>Route Groups Demo</p>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="border-b border-border bg-background px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => dispatch(toggleSidebar())}
            className="px-3 py-2 hover:bg-muted rounded-lg transition"
          >
            ☰
          </button>
          <div className="text-sm text-foreground/70">
            Redux State Manager • API Integration • Dynamic Routes
          </div>
        </header>

        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}

function SidebarLink({ href, label, icon }: { href: string; label: string; icon: string }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-background transition text-sm"
    >
      <span>{icon}</span>
      <span>{label}</span>
    </Link>
  )
}
