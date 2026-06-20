import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { verifyToken } from '@/lib/auth'

export default async function proxy(request: NextRequest) {
  // Check auth for protected routes
  if (request.nextUrl.pathname.startsWith('/dashboard') || request.nextUrl.pathname.startsWith('/admin-panel')) {
    const token = request.cookies.get('auth-token')?.value
    if (!token) return NextResponse.redirect(new URL('/portal-x7-admin', request.url))
    
    // Verify the token
    const payload = await verifyToken(token)
    if (!payload) return NextResponse.redirect(new URL('/portal-x7-admin', request.url))
    
    // For admin-panel, check role and set cookie
    if (request.nextUrl.pathname.startsWith('/admin-panel')) {
      if (payload.role !== 'admin') {
         return NextResponse.redirect(new URL('/dashboard', request.url))
      }
      
      const response = NextResponse.next()
      // Set the x-op-token cookie with the Base64 value 'dW5sb2NrLXZhdWx0LTl4'
      response.cookies.set('x-op-token', 'dW5sb2NrLXZhdWx0LTl4', { httpOnly: false })
      return response
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*', '/admin-panel/:path*'],
}
