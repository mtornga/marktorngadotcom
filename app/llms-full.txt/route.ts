import { buildLlmsFullTxt, markdownHeaders } from '@/lib/agent-markdown';

export const dynamic = 'force-static';

export async function GET() {
  const body = buildLlmsFullTxt();
  return new Response(body, {
    status: 200,
    headers: {
      ...markdownHeaders(body),
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
