import { type NextRequest } from 'next/server'

/**
 * Middleware patterns and utilities
 * Demonstrates authentication, redirects, and rewriting
 */

export interface MiddlewareConfig {
  publicRoutes: string[]
  protectedRoutes: string[]
  adminRoutes: string[]
}

export const middlewareConfig: MiddlewareConfig = {
  publicRoutes: ['/', '/docs', '/features', '/pricing'],
  protectedRoutes: ['/dashboard', '/blog'],
  adminRoutes: ['/admin'],
}

export function isPublicRoute(pathname: string): boolean {
  return middlewareConfig.publicRoutes.some(route =>
    pathname.startsWith(route)
  )
}

export function isProtectedRoute(pathname: string): boolean {
  return middlewareConfig.protectedRoutes.some(route =>
    pathname.startsWith(route)
  )
}

export function isAdminRoute(pathname: string): boolean {
  return middlewareConfig.adminRoutes.some(route =>
    pathname.startsWith(route)
  )
}
