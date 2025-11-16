import { withAuth } from 'next-auth/middleware'

export default withAuth(
  function middleware(req) {
    // Additional middleware logic can be added here
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl

        // Protect admin routes
        if (pathname.startsWith('/admin')) {
          return token?.role === 'ADMIN'
        }

        return true
      },
    },
  }
)

export const config = {
  matcher: ['/admin/:path*']
}