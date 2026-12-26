import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { locales, defaultLocale } from './src/i18n'

type Locale = (typeof locales)[number]

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  const localeSegment = pathname.split('/')[1]
  const locale = locales.includes(localeSegment as Locale) ? (localeSegment as Locale) : defaultLocale

  // Redirection vers la locale par défaut quand le segment de locale est absent ou invalide
  if (!locales.includes(localeSegment as Locale)) {
    const url = request.nextUrl.clone()
    url.pathname = `/${locale}${pathname}`
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\..*$).*)'],
}