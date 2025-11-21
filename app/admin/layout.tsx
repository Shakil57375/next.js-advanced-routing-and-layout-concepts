'use client'

import Link from 'next/link'
import CustomLink from '../../components/CustomLink'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen flex-col bg-background text-foreground">
      <header className="border-b border-border/50 bg-card">
        <div className="px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold" style={{ color: '#9333ea' }}>
                Admin Dashboard
              </h1>
              <p className="text-xs text-foreground/50">
                Analytics & Management
              </p>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="/"
                className="px-4 py-2 hover:bg-muted rounded-lg transition text-sm"
              >
                Back to Marketing
              </a>
            </div>
          </div>
        </div>

        <nav className="border-t border-border/50 px-8 flex gap-0">
          <CustomLink path="/admin">Overview</CustomLink>
          <CustomLink path="/admin/users">Users</CustomLink>
          <CustomLink path="/admin/settings">Settings</CustomLink>

          {/* <Link
            href="/admin"
            className="px-4 py-3 text-sm font-medium border-b-2 border-purple-500 hover:border-border/50 transition"
          >
            Overview
          </Link>
          <Link
            href="/admin/users"
            className="px-4 py-3 text-sm font-medium border-b-2 border-transparent hover:border-border/50 transition"
          >
            Users
          </Link>
          <Link
            href="/admin/settings"
            className="px-4 py-3 text-sm font-medium border-b-2 border-transparent hover:border-border/50 transition"
          >
            Settings
          </Link> */}
        </nav>
      </header>

      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}
