import type { Metadata } from 'next';
import type { ComponentProps } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import Container from '@/components/layout/Container';
import OpticalBand, { OpticalStream } from '@/components/broadsheet/OpticalBand';
import StreamBadge, { StreamKind } from '@/components/broadsheet/StreamBadge';
import ThumbnailFrame, { ThumbnailStream } from '@/components/broadsheet/ThumbnailFrame';
import Figure from '@/components/ui/Figure';
import HoverPhoto from '@/components/ui/HoverPhoto';
import { getNoteBySlug, getNoteSlugs } from '@/lib/content';
import { SITE_URL } from '@/lib/site-data';
import { buildNoteSchema } from '@/lib/schema';

interface PostDetailProps {
  params: Promise<{ slug: string }>;
}

function toOpticalStream(stream: string): OpticalStream {
  if (stream === 'county' || stream === 'civic') return 'county';
  if (stream === 'deer-ai') return 'deer';
  return 'ai';
}

export async function generateStaticParams() {
  return getNoteSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PostDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  if (!note) return { title: 'Post Not Found' };

  const normalizedStream = note.frontmatter.stream === 'civic' ? 'county' : note.frontmatter.stream;
  const ogUrl = note.frontmatter.thumbnail
    ? `${SITE_URL}${note.frontmatter.thumbnail}`
    : `${SITE_URL}/api/og?stream=${encodeURIComponent(
        normalizedStream
      )}&title=${encodeURIComponent(note.frontmatter.title)}&subtitle=${encodeURIComponent(
        note.frontmatter.summary
      )}`;

  return {
    title: note.frontmatter.title,
    description: note.frontmatter.summary,
    alternates: {
      canonical: `${SITE_URL}/posts/${slug}`,
    },
    openGraph: {
      title: note.frontmatter.title,
      description: note.frontmatter.summary,
      type: 'article',
      publishedTime: note.frontmatter.date,
      url: `${SITE_URL}/posts/${slug}`,
      images: [{ url: ogUrl, width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: note.frontmatter.title,
      description: note.frontmatter.summary,
      images: [ogUrl],
    },
  };
}

export default async function PostDetailPage({ params }: PostDetailProps) {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  if (!note) notFound();

  const { frontmatter, content } = note;
  const normalizedStream = frontmatter.stream === 'civic' ? 'county' : frontmatter.stream;
  const syndicationUrls = [
    frontmatter.syndication?.x,
    frontmatter.syndication?.threads,
    frontmatter.syndication?.youtube,
  ].filter((u): u is string => Boolean(u));

  const schema = buildNoteSchema({
    slug,
    title: frontmatter.title,
    summary: frontmatter.summary,
    date: frontmatter.date,
    tags: frontmatter.tags,
    sameAs: syndicationUrls,
  });

  const hubLink =
    normalizedStream === 'deer-ai'
      ? { href: '/roving-ward', label: 'Roving Ward Hub' }
      : normalizedStream === 'county'
        ? { href: '/county', label: 'St. Louis County Data' }
        : { href: '/stl-ai', label: 'St. Louis AI Engineering' };

  return (
    <main className="pb-20 pt-8 md:pt-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <Container size="sm">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-ink-muted">
          <Link href="/posts" className="hover:text-civic-400">
            &larr; Back to Posts
          </Link>
          <a
            href={`/posts/${slug}.md`}
            className="underline underline-offset-2 hover:text-civic-400"
          >
            Raw Markdown (.md)
          </a>
        </div>

        <article className="border border-ink bg-surface">
          <OpticalBand
            stream={toOpticalStream(normalizedStream)}
            heightClass="h-5"
          />

          <div className="p-6 md:p-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <time dateTime={frontmatter.date} className="font-mono text-xs text-ink-faint">
                {frontmatter.date}
              </time>
              <StreamBadge stream={normalizedStream as StreamKind} />
            </div>

            <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {frontmatter.title}
            </h1>

            <p className="mt-3 border-l-[3px] border-[#3E767E] bg-paper-subtle px-4 py-2.5 text-sm leading-relaxed text-ink">
              {frontmatter.summary}
            </p>

            {frontmatter.thumbnail && (
              <div className="mt-6">
                <ThumbnailFrame
                  src={frontmatter.thumbnail}
                  alt={frontmatter.thumbnailAlt || frontmatter.title}
                  stream={normalizedStream as ThumbnailStream}
                  metric={frontmatter.thumbnailMetric}
                  aspectClass="aspect-video"
                />
              </div>
            )}

            <div className="prose mt-6 max-w-none">
              <MDXRemote
                source={content}
                components={{
                  Figure,
                  HoverPhoto,
                  // Wide data tables scroll sideways on small screens instead of spilling out of the card.
                  table: (props: ComponentProps<'table'>) => (
                    <div className="overflow-x-auto">
                      <table {...props} />
                    </div>
                  ),
                }}
                options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
              />
            </div>

            {frontmatter.tags && frontmatter.tags.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-1.5 border-t border-rule pt-4">
                {frontmatter.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-rule bg-paper px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4 font-mono text-xs">
              <Link href={hubLink.href} className="text-ai-700 hover:text-civic-400">
                Workstream Hub: {hubLink.label} &rarr;
              </Link>

              {syndicationUrls.length > 0 && (
                <div className="flex items-center gap-3 text-ink-faint">
                  <span>Crossposted:</span>
                  {frontmatter.syndication?.x && (
                    <a
                      href={frontmatter.syndication.x}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink underline underline-offset-2 hover:text-civic-400"
                    >
                      X ↗
                    </a>
                  )}
                  {frontmatter.syndication?.threads && (
                    <a
                      href={frontmatter.syndication.threads}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink underline underline-offset-2 hover:text-civic-400"
                    >
                      Threads ↗
                    </a>
                  )}
                  {frontmatter.syndication?.youtube && (
                    <a
                      href={frontmatter.syndication.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink underline underline-offset-2 hover:text-civic-400"
                    >
                      YouTube ↗
                    </a>
                  )}
                </div>
              )}
            </footer>
          </div>
        </article>
      </Container>
    </main>
  );
}
