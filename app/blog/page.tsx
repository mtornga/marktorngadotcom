import type { Metadata } from 'next';
import Link from 'next/link';
import Container from '@/components/layout/Container';
import OpticalBand from '@/components/broadsheet/OpticalBand';
import { getAllPosts } from '@/lib/content';
import { SITE_URL } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Writing',
  description:
    'Long-form essays and deep dives by Mark Tornga — film, history, engineering, and whatever is worth chasing down.',
  alternates: {
    canonical: `${SITE_URL}/blog`,
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main className="pb-20 pt-8 md:pt-10">
      <Container className="space-y-8">
        <header className="border border-ink bg-surface">
          <OpticalBand
            stream="ai"
            heightClass="h-4"
            label="04 / LONG-FORM WRITING"
            spec="Essays & Deep Dives"
          />
          <div className="p-6">
            <h1 className="font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Writing
            </h1>
            <p className="mt-2 max-w-2xl text-base text-ink-muted">
              Long-form essays and deep dives—film, history, and whatever is worth chasing
              down. Frequent short workstream posts live in{' '}
              <Link href="/posts" className="neo-link">
                Posts (/posts)
              </Link>
              ; technical builds live in the{' '}
              <Link href="/portfolio" className="neo-link">
                archive (/portfolio)
              </Link>
              .
            </p>
          </div>
        </header>

        {posts.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col border border-rule bg-surface transition-colors hover:border-ink"
              >
                {post.frontmatter.heroImage && (
                  <div className="overflow-hidden border-b border-rule">
                    <img
                      src={post.frontmatter.heroImage}
                      alt={post.frontmatter.title}
                      className="h-52 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <time className="font-mono text-xs text-ink-faint">
                    {new Date(post.frontmatter.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </time>
                  <h2 className="mt-2 font-heading text-2xl font-bold text-ink group-hover:text-ai-700">
                    {post.frontmatter.title}
                  </h2>
                  {post.frontmatter.description && (
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                      {post.frontmatter.description}
                    </p>
                  )}
                  {post.frontmatter.tags && post.frontmatter.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-rule pt-3">
                      {post.frontmatter.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-rule bg-paper px-2 py-0.5 font-mono text-[10px] text-ink-muted"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="border border-rule bg-surface p-8 text-center font-mono text-sm text-ink-muted">
            No essays published yet.
          </div>
        )}
      </Container>
    </main>
  );
}
