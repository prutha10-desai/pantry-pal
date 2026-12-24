import { NextRequest, NextResponse } from 'next/server'

const protectedPaths = ['/dashboard', '/pantry', '/recipes', '/saved', '/about']

export function middleware(request: NextRequest) {
  const isProtected = protectedPaths.some((path) =>
    request.nextUrl.pathname === path ||
    request.nextUrl.pathname.startsWith(`${path}/`),
  )

  if (isProtected && !request.cookies.has('pp_token')) {
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('next', request.nextUrl.pathname)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*', '/pantry/:path*', '/recipes/:path*', '/saved/:path*', '/about/:path*'],
}
