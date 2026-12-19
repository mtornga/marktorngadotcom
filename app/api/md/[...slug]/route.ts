import { NextRequest } from 'next/server';
import { markdownHeaders, resolvePageMarkdown } from '@/lib/agent-markdown';

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ slug: string[] }> }
) {
  const { slug } = await context.params;
  const markdown = resolvePageMarkdown(slug);

  if (!markdown) {
    return new Response('# 404 Not Found\n\nNo Markdown representation exists for this path.\n', {
      status: 404,
      headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
    });
  }

  return new Response(markdown, {
    status: 200,
    headers: markdownHeaders(markdown),
  });
}
