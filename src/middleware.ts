import { type NextRequest } from 'next/server';
import { updateSession } from '@/lib/supabase/middleware';

export async function middleware(request: NextRequest) {
  // 1. Prevent Header Spoofing by cloning and stripping incoming tenant headers
  const requestHeaders = new Headers(request.headers);
  requestHeaders.delete('x-tenant-slug');
  requestHeaders.delete('x-tenant-domain');

  // 2. Determine Host and Environment
  const host = request.headers.get('host') || '';
  const isDev = process.env.NODE_ENV !== 'production';
  let tenantSlug = null;
  let customDomain = null;

  // Priority 1: Production tableflow.com subdomains
  if (host.includes('.tableflow.com') && !host.startsWith('www.')) {
    tenantSlug = host.replace('.tableflow.com', '').split(':')[0];
  }
  // Priority 2: Custom domains
  else if (
    host && 
    !host.includes('localhost') && 
    !host.includes('127.0.0.1') && 
    !host.includes('tableflow.com')
  ) {
    customDomain = host.split(':')[0];
  }
  
  // Priority 3 & 4: Development Fallbacks
  if (isDev) {
    if (!tenantSlug && !customDomain) {
      tenantSlug = request.headers.get('x-tenant-slug');
    }
    if (!tenantSlug && !customDomain) {
      tenantSlug = request.nextUrl.searchParams.get('tenant');
    }
  }

  // 3. Store trusted context in the isolated headers
  if (tenantSlug) {
    requestHeaders.set('x-tenant-slug', tenantSlug);
  } else if (customDomain) {
    requestHeaders.set('x-tenant-domain', customDomain);
  }

  // 4. Maintain session (Auth) and propagate mutated headers downstream
  const response = await updateSession(request, requestHeaders);

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
