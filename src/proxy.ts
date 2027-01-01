import { NextResponse, type NextRequest } from 'next/server';

/* آدرس‌های قدیمی دسته‌بندی با اسلاگ نمونهٔ پنل، دائمی (۳۰۱) به آدرس خوانای جدید می‌روند. */
const OLD_CATEGORY_PATHS: Record<string, string> = {
  '/category/leeo-sample-category-1': '/category/women/',
  '/category/leeo-sample-category-2': '/category/men/',
  '/category/leeo-sample-category-3': '/collections/winter/',
  '/category/leeo-sample-category-4': '/collections/spring-eid/',
  '/category/winter': '/collections/winter/',
  '/category/spring-eid': '/collections/spring-eid/',
};

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname.replace(/\/$/, '') || '/';
  const destination = OLD_CATEGORY_PATHS[path];
  if (!destination) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = destination;
  return NextResponse.redirect(url, 301);
}

export const config = {
  matcher: ['/category/:path*'],
};
