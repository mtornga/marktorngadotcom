import { NextRequest, NextResponse } from 'next/server';

const MARKDOWN_PATHS = new Set(['/', '/roving-ward', '/county', '/civic', '/stl-ai', '/about']);

function wantsMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;
  const lower = acceptHeader.toLowerCase();
  if (!lower.includes('text/markdown')) return false;
  const mdIdx = lower.indexOf('text/markdown');
  const htmlIdx = lower.indexOf('text/html');
  if (htmlIdx === -1) return true;
  return mdIdx < htmlIdx;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!wantsMarkdown(request.headers.get('accept'))) {
    return NextResponse.next();
  }

  let target: string | null = null;

  if (MARKDOWN_PATHS.has(pathname)) {
    target = pathname === '/' ? '/api/md/index' : `/api/md${pathname}`;
  } else if (
    /^\/(posts|notes|blog|portfolio)\/[^/]+$/.test(pathname) &&
    !pathname.endsWith('.md')
  ) {
    target = `/api/md${pathname}`;
  }

  if (!target) {
    return NextResponse.next();
  }

  const rewriteUrl = request.nextUrl.clone();
  rewriteUrl.pathname = target;
  return NextResponse.rewrite(rewriteUrl);
}

export const config = {
  matcher: [
    '/',
    '/roving-ward',
    '/county',
    '/civic',
    '/stl-ai',
    '/about',
    '/posts/:path*',
    '/notes/:path*',
    '/blog/:path*',
    '/portfolio/:path*',
  ],
};
