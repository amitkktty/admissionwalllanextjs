import { NextResponse } from 'next/server'

export function middleware(req) {
  const {  pathname,hostname } = req.nextUrl
  // const hostname = req.headers.get('host') || '' // Get the hostname from the request headers

   // 🔁 0. Redirect "www" domain to non-"www" version
   if (hostname.startsWith('www.')) {
    const url = req.nextUrl.clone()
    url.hostname = url.hostname.replace('www.', '') // Remove "www."
    return NextResponse.redirect(url, 301) // 301 redirect to non-www domain
  }

  // 🔒1 Block direct browser access to API routes
  if (pathname.startsWith('/api/')) {
    const referer = req.headers.get('referer')
    const userAgent = req.headers.get('user-agent')

    const isDirectBrowserAccess =
      userAgent && userAgent.includes('Mozilla') && !referer

    if (isDirectBrowserAccess) {
      return NextResponse.rewrite(new URL('/404', req.url))
    }

    return NextResponse.next()
  }

  // 🔁 2. Redirect for dynamic detail URLs (college/course/exam)
  const match = pathname.match(/^\/(college|course|exam|blog)[-_]details\/(.+)$/)
  if (match) {
    const type = match[1] // "college", "course", or "exam"
    const slug = match[2] // e.g., "35-iit-patna"
    return NextResponse.redirect(new URL(`/${type}s/${slug}`, req.url))
  }

  // 🔁 3. Redirect for news-update-details
  const newsDetailMatch = pathname.match(/^\/news[-_]update[-_]details\/(.+)$/)
  if (newsDetailMatch) {
    const slug = newsDetailMatch[1]
    return NextResponse.redirect(new URL(`/news/${slug}`, req.url))
  }

  // 🔁 4. Redirect for general news updates list
  if (pathname === '/news_updates' || pathname === '/news-updates') {
    return NextResponse.redirect(new URL('/news', req.url))
  }

  // 🔁5 university_details
  const universityMatch = pathname.match(/^\/university[-_]details\/(.+)$/)
  if (universityMatch) {
    const slug = universityMatch[1]
    return NextResponse.redirect(new URL(`/universities/${slug}`, req.url))
  }
  // 🔁 6. Redirect singular slugs (college/25-x → colleges/25-x)
  const singularMatch = pathname.match(/^\/(college|course|exam)\/(.+)$/)
  if (singularMatch) {
    const type = singularMatch[1]
    const slug = singularMatch[2]
    return NextResponse.redirect(new URL(`/${type}s/${slug}`, req.url))
  }

 

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/api/:path*',
    '/college/:slug*',
    '/college-details/:slug*',
    '/college_details/:slug*',
    '/course/:slug*',
    '/course-details/:slug*',
    '/course_details/:slug*',
    '/exam/:slug*',
    '/exam-details/:slug*',
    '/exam_details/:slug*',
    '/blog-details/:slug*',
    '/blog_details/:slug*',
    '/university-details/:slug*',
    '/university_details/:slug*',
    '/news-update-details/:slug*',
    '/news_update_details/:slug*',
    '/news-updates',
    '/news_updates',

  ],
}
