import { NextRequest, NextResponse } from 'next/server';
import { detectLocale, isLocale, localizedPath, type Locale } from './i18n/config';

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

function canadaOnlyResponse(locale: Locale) {
  const services = localizedPath(locale, '/services');
  const contact = localizedPath(locale, '/contact');
  return new NextResponse(
    `<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Available in Canada only | AzeemLab</title></head><body style="margin:0;background:#f5f5f7;color:#191b20;font-family:ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif">
<header style="background:#202228;color:#fff"><div style="max-width:1080px;margin:0 auto;padding:18px 24px;display:flex;align-items:center;gap:10px;font-weight:700;font-size:20px"><img src="/brand-mark.svg" width="34" height="34" alt="" style="border-radius:8px">azeemlab<span style="color:#3b82f6">.</span></div></header>
<main style="max-width:720px;margin:0 auto;padding:64px 24px 80px">
<div style="background:#fff;border:1px solid #e5e7eb;border-radius:16px;box-shadow:0 18px 48px rgba(0,0,0,.08);padding:40px 32px;text-align:center">
<p style="margin:0 0 12px;font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6b7280">Region-restricted page</p>
<h1 style="margin:0 0 16px;font-size:clamp(26px,4vw,36px);line-height:1.15;letter-spacing:-.02em">This page is exclusive to Canada</h1>
<p style="margin:0 auto 24px;max-width:520px;font-size:16px;line-height:1.7;color:#4b5563">We've customized this page for Canadian organizations and regional compliance requirements. Visitors outside Canada can still explore our main offerings and reach out to AzeemLab for global or custom inquiries.</p>
<p style="margin:0 auto 28px;max-width:520px;font-size:14px;line-height:1.6;color:#6b7280">In Canada but seeing this? Check your VPN or location settings, or contact our team and we'll help.</p>
<div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center">
<a href="${services}" style="display:inline-block;background:#202228;color:#fff;text-decoration:none;font-weight:600;padding:12px 22px;border-radius:10px">Explore our services</a>
<a href="${contact}" style="display:inline-block;background:#fff;color:#202228;text-decoration:none;font-weight:600;padding:12px 22px;border-radius:10px;border:1px solid #d1d5db">Contact AzeemLab</a>
</div>
</div>
</main>
</body></html>`,
    {
      status: 451,
      headers: {
        'content-type': 'text/html; charset=utf-8',
        'cache-control': 'no-store',
        'x-robots-tag': 'noindex',
        vary: 'X-Vercel-IP-Country, CF-IPCountry',
      },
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
      if (country && country !== 'CA') {
        const segment = path.split('/')[1];
        return canadaOnlyResponse(isLocale(segment) ? segment : 'en');
      }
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
