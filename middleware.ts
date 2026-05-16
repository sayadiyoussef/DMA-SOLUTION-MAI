import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
const locales = ['fr','en','ar'];
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (locales.some((locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`))) return;
  request.nextUrl.pathname = `/fr${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}
export const config = { matcher: ['/((?!api|_next/static|_next/image|favicon.ico|images).*)'] };
