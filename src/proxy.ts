import { NextRequest, NextResponse } from 'next/server';
import { detectLocale, isLocale, localizedPath } from './i18n/config';

const CANADA_PATH = /^(?:\/(?:en|ru|nl|fr|es|pt-BR|zh-Hans|ko|ja))?\/canada(?:\/|$)/i;
const CRAWLER = /\b(bot|crawler|spider)\b|google-inspectiontool|facebookexternalhit|slurp/i;

function countryCode(request: NextRequest): string | null {
  const value =
    request.headers.get('x-vercel-ip-country') ||
    request.headers.get('cf-ipcountry') ||
    request.headers.get('x-geo-country') ||
    request.headers.get('x-country-code');
  return value ? value.toUpperCase() : null;
}

function canadaOnlyResponse() {
  return new NextResponse(
    '<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Available in Canada only</title></head><body><h1>Available in Canada only</h1><p>This page is available to visitors in Canada.</p></body></html>',
    {
      status: 451,
      headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' },
    }
  );
}

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;

  if (CANADA_PATH.test(path)) {
    // Let search engines and social previews through so the page can be indexed.
    if (!CRAWLER.test(request.headers.get('user-agent') || '')) {
      const country = countryCode(request);
      // No geo data (local dev or a host without geo lookup): fail open.
      if (country && country !== 'CA') return canadaOnlyResponse();
    }
  }

  const segment = path.split('/')[1];
  if (isLocale(segment)) {
    const legacy = path.replace(`/${segment}`, '') || '/';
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
