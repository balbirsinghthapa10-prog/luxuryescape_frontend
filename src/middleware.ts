import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  try {
    const { pathname } = request.nextUrl
    const host = request.headers.get('host') || ''

    // Handle localhost in development
    if (process.env.NODE_ENV === 'development' && (host.includes('localhost') || host.includes('127.0.0.1'))) {
      // Redirect HTTPS to HTTP for localhost in development
      if (request.nextUrl.protocol === 'https:') {
        const url = request.nextUrl.clone()
        url.protocol = 'http:'
        return NextResponse.redirect(url, 301)
      }
      
      // Only handle trailing slashes for localhost
      if (pathname !== '/' && pathname.endsWith('/')) {
        const url = request.nextUrl.clone()
        url.pathname = pathname.slice(0, -1)
        return NextResponse.redirect(url, 301)
      }
      return NextResponse.next()
    }

    // Handle trailing slashes - redirect to non-trailing slash version
    if (pathname !== '/' && pathname.endsWith('/')) {
      const url = request.nextUrl.clone()
      url.pathname = pathname.slice(0, -1)
      return NextResponse.redirect(url, 301)
    }

    // Handle www redirects - redirect www to non-www (skip for localhost)
    if (host.startsWith('www.') && !host.includes('localhost') && !host.includes('127.0.0.1')) {
      const url = request.nextUrl.clone()
      url.host = host.replace('www.', '')
      return NextResponse.redirect(url, 301)
    }

    // Handle HTTP to HTTPS redirects (only in production)
    if (process.env.NODE_ENV === 'production' && request.headers.get('x-forwarded-proto') === 'http') {
      const url = request.nextUrl.clone()
      url.protocol = 'https:'
      return NextResponse.redirect(url, 301)
    }

    // Handle common redirects for SEO
    const redirects: Record<string, string> = {
      '/home': '/',
      '/index': '/',
      '/index.html': '/',
      '/home.html': '/',
    }

    if (redirects[pathname]) {
      const url = request.nextUrl.clone()
      url.pathname = redirects[pathname]
      return NextResponse.redirect(url, 301)
    }

    return NextResponse.next()
  } catch (error) {
    // If middleware fails, allow the request to proceed
    console.error('Middleware error:', error)
    return NextResponse.next()
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!api|_next/static|_next/image|favicon.ico|public).*)',
  ],
}
