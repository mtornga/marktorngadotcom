import type { Metadata } from 'next';
import Link from 'next/link';
import Container from '@/components/layout/Container';
import OpticalBand from '@/components/broadsheet/OpticalBand';
import StreamFeed from '@/components/broadsheet/StreamFeed';
import { getNotesByStream } from '@/lib/content';
import { SITE_URL, siteIdentity, socialProfiles } from '@/lib/site-data';
import { buildCountyHubSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'St. Louis County Data — Local Government Data & Civic Data Commons',
  description:
    'Independent St. Louis County and local government data research by Mark Tornga (Civic Data Commons): turning messy county public records, municipal filings, and HOA indentures into queryable tables.',
  alternates: {
    canonical: `${SITE_URL}/county`,
  },
  openGraph: {
    title: 'St. Louis County Data — Mark Tornga',
    description:
      'Turning fragmented St. Louis County public records and HOA indentures into structured tables, reproducible scripts, and public receipts.',
    url: `${SITE_URL}/county`,
    images: [
      {
        url: `${SITE_URL}/api/og?stream=county&title=${encodeURIComponent(
          'St. Louis County Data — Local Government Research'
        )}&subtitle=${encodeURIComponent(
          'Turning messy St. Louis County records and HOA indentures into reproducible public tables.'
        )}`,
        width: 1200,
        height: 630,
      },
    ],
  },
};

const RESEARCH_TRACKS = [
  {
    track: 'St. Louis County Public Records',
    inputMess: 'Fragmented municipal portals, unindexed PDFs, inconsistent county tables',
    output: 'Cleaned SQLite/CSV tables, entity linkages, and concise public data findings',
    status: 'Active Research',
  },
  {
    track: 'Subdivision HOA Indentures',
    inputMess: 'Multi-decade scanned covenant PDFs with inconsistent formatting across subdivisions',
    output: 'Structured clause extraction & searchable trustee reference via St. Louis Data Company',
    status: 'Active Prototype',
  },
  {
    track: 'Document Processing Methodology',
    inputMess: 'Legacy OCR failures on dense public/government documents',
    output: 'Confidence-scored Vision + LLM parsing pipelines with human verification trails',
    status: 'Reusable Pipeline',
  },
];

export default function CountyPage() {
  const countyNotes = getNotesByStream('county').map((n) => ({
    id: `post-${n.slug}`,
    kind: 'note' as const,
    stream: 'county' as const,
    slug: n.slug,
    href: `/posts/${n.slug}`,
    title: n.frontmatter.title,
    date: n.frontmatter.date,
    summary: n.frontmatter.summary,
    tags: n.frontmatter.tags ?? [],
    thumbnail: n.frontmatter.thumbnail,
    thumbnailAlt: n.frontmatter.thumbnailAlt,
    thumbnailMetric: n.frontmatter.thumbnailMetric,
    syndication: n.frontmatter.syndication,
  }));
  const schema = buildCountyHubSchema();

  return (
    <main className="pb-20 pt-8 md:pt-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <Container className="space-y-10">
        {/* Specimen Header Band (#11 Low tide / wave lines) */}
        <header className="border border-ink bg-surface">
          <OpticalBand
            stream="county"
            heightClass="h-8"
            label="02 · ST. LOUIS COUNTY DATA"
          />
          <div className="p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-faint">
              <span>Local Government Data · Civic Data Commons</span>
              <a
                href="/county.md"
                className="underline underline-offset-2 hover:text-civic-400"
              >
                View raw Markdown (/county.md)
              </a>
            </div>

            <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              St. Louis County Data
            </h1>

            <p className="mt-4 max-w-4xl text-base leading-relaxed text-ink sm:text-lg">
              Local government records in St. Louis County are rarely missing—they are
              trapped inside scanned PDFs, inconsistent exports, and legacy portals that
              even internal county staff rarely turn into usable analysis. Through{' '}
              <strong>Civic Data Commons</strong>, I apply production data engineering and
              document-processing pipelines to local public records, publishing concise
              receipts under <strong>@marktornga</strong> with permanent archives here.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={socialProfiles.x.url}
                target="_blank"
                rel="noopener noreferrer"
                className="neo-button-primary"
              >
                Follow Findings on X (@marktornga) ↗
              </a>
              <a
                href={siteIdentity.llc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="neo-button-secondary"
              >
                St. Louis Data Company ↗
              </a>
              <a href="/rss.xml?stream=county" className="neo-button-secondary">
                County RSS Feed
              </a>
            </div>
          </div>
        </header>

        {/* Active Tracks Table */}
        <section aria-labelledby="tracks-heading">
          <div className="mb-3 border-b-2 border-ink pb-2">
            <h2
              id="tracks-heading"
              className="font-heading text-2xl font-bold tracking-tight text-ink"
            >
              Active Local-Government &amp; Document Tracks
            </h2>
          </div>

          <div className="overflow-x-auto border border-rule bg-surface">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-ink bg-paper-subtle font-mono text-[11px] uppercase tracking-[0.07em] text-ink">
                  <th className="px-4 py-3">Track</th>
                  <th className="px-4 py-3">Source Data Problem</th>
                  <th className="px-4 py-3">Structured Output</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule">
                {RESEARCH_TRACKS.map((row) => (
                  <tr key={row.track}>
                    <td className="px-4 py-3.5 font-heading font-bold text-ink">
                      {row.track}
                    </td>
                    <td className="px-4 py-3.5 text-ink-muted">{row.inputMess}</td>
                    <td className="px-4 py-3.5 text-ink">{row.output}</td>
                    <td className="px-4 py-3.5 font-mono text-xs text-civic-600">
                      {row.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Methodology + St. Louis Data Company Context */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="border border-rule bg-surface p-6">
            <p className="broadsheet-kicker">Publishing Standard</p>
            <h2 className="mt-1 font-heading text-xl font-bold text-ink">
              Short Receipts Socially. Permanent Proof Here.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Social threads disappear into algorithmic timelines within 24 hours. Every
              county data finding posted to X or Threads gets a permanent canonical post
              under <code className="font-mono text-xs">marktornga.com/posts/</code> with
              the source reference, extraction caveats, and structured data summary so
              residents, journalists, and researchers can verify every number.
            </p>
          </div>

          <div className="border border-rule bg-paper-subtle p-6">
            <p className="broadsheet-kicker">Operating Entity</p>
            <h2 className="mt-1 font-heading text-xl font-bold text-ink">
              St. Louis Data Company LLC
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {siteIdentity.llc.summary} Visit{' '}
              <a
                href={siteIdentity.llc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="neo-link"
              >
                stlouisdatacompany.com
              </a>{' '}
              for HOA indenture document tooling, or reach out directly if you have a St.
              Louis public dataset worth unlocking.
            </p>
            <div className="mt-4">
              <Link href="/contact" className="neo-button-secondary">
                Send a Dataset Tip
              </Link>
            </div>
          </div>
        </section>

        {/* Live County Findings Feed */}
        <section>
          <div className="mb-4 flex items-baseline justify-between border-b-2 border-ink pb-2">
            <h2 className="font-heading text-xl font-bold uppercase tracking-tight text-ink">
              St. Louis County Posts
            </h2>
            <Link
              href="/posts"
              className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-ai-700 hover:text-civic-400"
            >
              All Posts &rarr;
            </Link>
          </div>
          <StreamFeed
            items={countyNotes}
            showFilters={false}
            showThumbnails
            emptyMessage="St. Louis County data posts will appear here as investigations publish."
          />
        </section>
      </Container>
    </main>
  );
}
