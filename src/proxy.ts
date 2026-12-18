import { NextRequest, NextResponse } from 'next/server';
import { detectLocale, isLocale, localizedPath } from './i18n/config';

const CRAWLER = /\b(bot|crawler|spider)\b|google-inspectiontool|facebookexternalhit|slurp/i;

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;

  // Keep the isolated, noindex design preview at its exact public URL.
  if (path === '/new-ui-page') return NextResponse.next();

  const segment = path.split('/')[1];
  if (isLocale(segment)) {
    const legacy = path.replace(`/${segment}`, '') || '/';
    if (legacy === '/new-ui-page') {
      const url = request.nextUrl.clone();
      url.pathname = '/new-ui-page';
      return NextResponse.redirect(url, 308);
    }
    const replacement = legacy === '/about-us' ? '/about' : legacy === '/services/seo-marketing' ? '/services/seo' : null;
    if (replacement) { const url = request.nextUrl.clone(); url.pathname = localizedPath(segment, replacement); return NextResponse.redirect(url, 308); }
    const headers = new Headers(request.headers);
    // Always replace client-supplied internal context.
    headers.set('x-azeemlab-locale', segment);
    return NextResponse.next({ request: { headers } });
  }
  const isBot = CRAWLER.test(request.headers.get('user-agent') || '');
  const locale = isBot
    ? 'en'
    : detectLocale(
        request.cookies.get('AZEEMLAB_LOCALE')?.value,
        process.env.VERCEL === '1' ? request.headers.get('x-vercel-ip-country') : null,
        request.headers.get('accept-language') || ''
      );
  const url = request.nextUrl.clone();
  url.pathname = localizedPath(locale, path);
  const isPermanentCanonical = isBot || (locale === 'en' && !request.cookies.get('AZEEMLAB_LOCALE')?.value);
  const response = NextResponse.redirect(url, isPermanentCanonical ? 308 : 307);
  if (!isPermanentCanonical) {
    response.headers.set('Cache-Control', 'private, no-store');
    response.headers.set('Vary', 'Cookie, Accept-Language, X-Vercel-IP-Country');
  }
  return response;
}
export const config = { matcher: ['/((?!api(?:/|$)|_next(?:/|$)|.*\\.[^/]+$).*)'] };
