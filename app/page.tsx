import Link from 'next/link';
import Container from '@/components/layout/Container';
import OpticalBand from '@/components/broadsheet/OpticalBand';
import ThumbnailFrame from '@/components/broadsheet/ThumbnailFrame';
import EnterpriseLedger from '@/components/broadsheet/EnterpriseLedger';
import StreamFeed from '@/components/broadsheet/StreamFeed';
import { getUnifiedFeed } from '@/lib/content';
import {
  pillarHubs,
  siteIdentity,
  socialProfiles,
  speakingAppearances,
} from '@/lib/site-data';

export default function Home() {
  const feedItems = getUnifiedFeed();

  return (
    <main className="pb-20 pt-8 md:pt-10">
      <Container className="space-y-10">
        {/* Tight Broadsheet Masthead Intro — gives immediate focus to Workstreams & Posts */}
        <section className="border-b-2 border-ink pb-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="broadsheet-kicker">
                St. Louis, Missouri · Applied AI · Local Government Data · Edge Vision
              </p>
              <h1 className="mt-2 font-heading text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                {siteIdentity.name}
              </h1>
              <p className="mt-3 text-lg font-medium leading-relaxed text-ink sm:text-xl">
                {siteIdentity.declarativeStatement}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                Currently{' '}
                <strong className="text-ink">
                  {siteIdentity.currentRole} at {siteIdentity.currentEmployer}
                </strong>
                . Operating{' '}
                <a
                  href={siteIdentity.llc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neo-link"
                >
                  St. Louis Data Company
                </a>
                .
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 lg:shrink-0">
              <Link href="#posts" className="neo-button-primary">
                Latest Posts
              </Link>
              <Link href="/stl-ai" className="neo-button-secondary">
                St. Louis AI
              </Link>
              <Link href="/about" className="neo-button-secondary">
                About &amp; AI Stack
              </Link>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {[
              'OCR + LLM Evals',
              'SQLite',
              'St. Louis County Data',
              'Frigate NVR',
              'TensorRT FP16',
              'RF-DETR',
              'D-FINE',
              'ONNX',
              'go2rtc',
              'Rachio',
              'DeerBench',
            ].map((kw) => (
              <span
                key={kw}
                className="border border-rule bg-surface px-2 py-0.5 font-mono text-[11px] text-ink-muted"
              >
                {kw}
              </span>
            ))}
          </div>
        </section>

        {/* Core Workstreams — Front-Page Spotlight with Thumbnails */}
        <section aria-labelledby="workstreams-heading">
          <div className="mb-4 flex items-baseline justify-between border-b-2 border-ink pb-2">
            <h2
              id="workstreams-heading"
              className="font-heading text-xl font-bold uppercase tracking-tight text-ink sm:text-2xl"
            >
              Core Workstreams
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-faint">
              01 · STL AI &nbsp;/&nbsp; 02 · County Data &nbsp;/&nbsp; 03 · Roving Ward
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {pillarHubs.map((hub) => (
              <Link
                key={hub.code}
                href={hub.href}
                className="group flex flex-col border border-rule bg-surface transition-colors hover:border-ink"
              >
                <OpticalBand
                  stream={hub.stream}
                  heightClass="h-7"
                  label={`${hub.code} · ${hub.stream === 'county' ? 'COUNTY' : hub.stream === 'deer' ? 'ROVING WARD' : hub.stream.toUpperCase()}`}
                />

                <div className="p-3 pb-0">
                  <ThumbnailFrame
                    src={hub.thumbnail}
                    alt={hub.thumbnailAlt}
                    stream={hub.stream}
                    metric={hub.thumbnailMetric}
                  />
                </div>

                <div className="flex flex-1 flex-col p-5 pt-4">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-ink-faint">
                    {hub.kicker}
                  </p>
                  <h3 className="mt-1 font-heading text-xl font-bold tracking-tight text-ink group-hover:text-ai-700">
                    {hub.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                    {hub.description}
                  </p>
                  <ul className="mt-4 space-y-1 border-t border-rule pt-3 font-mono text-[11px] text-ink-muted">
                    {hub.highlights.map((item) => (
                      <li key={item}>&rarr; {item}</li>
                    ))}
                  </ul>
                  <div className="mt-4 font-mono text-xs font-semibold uppercase tracking-[0.07em] text-ai-700 group-hover:text-civic-400">
                    Open {hub.href} &rarr;
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Latest Posts (with Thumbnails) + Sidebar */}
        <section id="posts" className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-4 flex items-baseline justify-between border-b-2 border-ink pb-2">
              <h2 className="font-heading text-xl font-bold uppercase tracking-tight text-ink sm:text-2xl">
                Latest Posts
              </h2>
              <Link
                href="/posts"
                className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-ai-700 hover:text-civic-400"
              >
                All Posts ({feedItems.length}) &rarr;
              </Link>
            </div>

            <StreamFeed items={feedItems} limit={8} showThumbnails />
          </div>

          <aside className="space-y-6 lg:col-span-4">
            {/* Buyer-Facing Thesis ("The Mark Tornga Touch") */}
            <div className="border border-ink bg-surface">
              <OpticalBand stream="ai" heightClass="h-2" />
              <div className="p-5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ai-700">
                  The Mark Tornga Touch
                </p>
                <h2 className="mt-1.5 font-heading text-lg font-bold leading-snug text-ink">
                  {siteIdentity.buyerThesisHeadline}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {siteIdentity.buyerThesisSummary}
                </p>
                <ul className="mt-3 space-y-1.5 border-t border-rule pt-3 text-xs leading-relaxed text-ink-muted">
                  <li>
                    <strong className="text-ink">Enterprise Docs &amp; ERPs:</strong>{' '}
                    OCR + LLM invoice extraction, 1M+ bid triage, 200+ D365 tables unified.
                  </li>
                  <li>
                    <strong className="text-ink">St. Louis County Data:</strong>{' '}
                    Hard-to-use local government records and HOA indentures turned into structured intelligence.
                  </li>
                  <li>
                    <strong className="text-ink">Backyard Wildlife Video:</strong>{' '}
                    Raw outdoor streams converted into spatial coordinates, path forecasts, and deterrence.
                  </li>
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link href="/stl-ai" className="neo-button-primary">
                    St. Louis AI
                  </Link>
                  <Link href="/contact" className="neo-button-secondary">
                    Reach Out
                  </Link>
                </div>
              </div>
            </div>

            {/* Speaking & St. Louis Talks */}
            <div className="border border-rule bg-surface p-5">
              <div className="flex items-baseline justify-between border-b border-rule pb-2">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.09em] text-ink">
                  Speaking &amp; St. Louis Talks
                </h2>
                <Link
                  href="/stl-ai#speaking"
                  className="font-mono text-[10px] uppercase tracking-[0.06em] text-ai-700 hover:text-civic-400"
                >
                  All &rarr;
                </Link>
              </div>
              <ul className="mt-3 divide-y divide-rule">
                {speakingAppearances.map((talk) => (
                  <li key={`${talk.event}-${talk.title}`} className="py-2.5 first:pt-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.06em] text-ink-faint">
                      <span>{talk.event}</span>
                      <span>{talk.date}</span>
                    </div>
                    {talk.href ? (
                      <Link
                        href={talk.href}
                        className="mt-0.5 block text-sm font-semibold text-ink hover:text-ai-700 hover:underline underline-offset-2"
                      >
                        {talk.title}
                      </Link>
                    ) : (
                      <p className="mt-0.5 text-sm font-semibold text-ink">{talk.title}</p>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Crossposting / POSSE Channels */}
            <div className="border border-rule bg-paper-subtle p-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.09em] text-ink">
                Follow the Crosspost Feed
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                Every short finding publishes canonically here first, then syndicates to X,
                Threads, and YouTube.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {Object.values(socialProfiles).map((p) => (
                  <a
                    key={p.label}
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-rule bg-surface px-2.5 py-1 font-mono text-[11px] font-semibold text-ink hover:border-ink hover:text-civic-400"
                  >
                    {p.label} ({p.handle})
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </section>

        {/* 12-Enterprise Proof Ledger + Quantified Receipts */}
        <EnterpriseLedger showMetrics />
      </Container>
    </main>
  );
}
