import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

/**
 * Middleware demonstrates:
 * - Route protection patterns
 * - URL rewriting
 * - Request/response modification
 * - Locale detection
 */

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  // Middleware can be used for:
  // 1. Authentication checks
  // 2. URL rewriting
  // 3. Request logging
  // 4. Locale detection
  // 5. Rate limiting
  
  // Example: Add custom headers to all requests
  const response = NextResponse.next()
  response.headers.set('x-middleware-applied', 'true')
  response.headers.set('x-pathname', pathname)
  
  return response
}

// Configure which routes middleware applies to
export const config = {
  matcher: [
    // Match all routes except:
    '/((?!_next/static|_next/image|favicon.ico|public).*)',
  ],
}
