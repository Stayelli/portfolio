export const config = {
  // Skip static assets and public metadata files to cut unnecessary Edge invocations
  matcher: [
    '/((?!assets/|images/|favicon\\.png|og-preview\\.jpg|og-preview\\.avif|robots\\.txt|sitemap\\.xml|resume\\.pdf|.*\\.(?:js|css|avif|webp|jpg|jpeg|png|gif|svg|ico|woff2?|pdf|xml|txt)$).*)',
  ],
};

export default function middleware(request) {
  const country = request.headers.get('x-vercel-ip-country');
  const url = new URL(request.url);
  const hostname = request.headers.get('host') || '';

  // 1. Subdomain catch-all
  if (
    !hostname.includes('localhost') &&
    hostname !== 'stayelli.com' &&
    hostname !== 'www.stayelli.com' &&
    !hostname.includes('vercel.app')
  ) {
    const redirectUrl = new URL('/asset-not-found', 'https://stayelli.com');
    return Response.redirect(redirectUrl, 307);
  }

  // 2. Services geofence (PH -> PHP rate card)
  if (url.pathname === '/services') {
    if (country === 'PH') {
      url.pathname = '/services-ph';
      return Response.redirect(url, 307);
    }
  }

  // 3. Discovery brief geofence (/start)
  if (url.pathname === '/start') {
    if (country !== 'PH' && !url.searchParams.has('region')) {
      url.searchParams.set('region', 'hk');
      return Response.redirect(url, 307);
    }
  }
}