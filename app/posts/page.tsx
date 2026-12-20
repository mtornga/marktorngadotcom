import type { Metadata } from 'next';
import Container from '@/components/layout/Container';
import OpticalBand from '@/components/broadsheet/OpticalBand';
import StreamFeed from '@/components/broadsheet/StreamFeed';
import { getUnifiedFeed } from '@/lib/content';
import { SITE_URL } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Posts & Workstreams',
  description:
    'Frequent engineering posts, St. Louis County data findings, Roving Ward field updates, and essays by Mark Tornga.',
  alternates: {
    canonical: `${SITE_URL}/posts`,
  },
};

export default function PostsIndexPage() {
  const items = getUnifiedFeed();

  return (
    <main className="pb-20 pt-8 md:pt-10">
      <Container className="space-y-8">
        <header className="border border-ink bg-surface">
          <OpticalBand
            stream="ai"
            heightClass="h-6"
            label="WORKSTREAMS · ALL POSTS"
            spec="POSSE · Canonical First"
          />
          <div className="p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h1 className="font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Posts &amp; Workstreams
              </h1>
              <div className="flex gap-2 font-mono text-[11px]">
                <a
                  href="/rss.xml"
                  className="border border-rule bg-paper-subtle px-2 py-0.5 text-ink hover:border-ink"
                >
                  RSS (All)
                </a>
                <a
                  href="/rss.xml?stream=county"
                  className="border border-rule bg-paper-subtle px-2 py-0.5 text-ink hover:border-ink"
                >
                  RSS (County)
                </a>
                <a
                  href="/rss.xml?stream=roving-ward"
                  className="border border-rule bg-paper-subtle px-2 py-0.5 text-ink hover:border-ink"
                >
                  RSS (Roving Ward)
                </a>
              </div>
            </div>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">
              Short technical posts, St. Louis County data receipts, Roving Ward field logs, and
              longer essays—published canonically here and crossposted to X, Threads, and
              YouTube.
            </p>
          </div>
        </header>

        <StreamFeed items={items} showThumbnails />
      </Container>
    </main>
  );
}
