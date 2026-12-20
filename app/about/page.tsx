import type { Metadata } from 'next';
import Link from 'next/link';
import Container from '@/components/layout/Container';
import OpticalBand from '@/components/broadsheet/OpticalBand';
import StackMatrix from '@/components/broadsheet/StackMatrix';
import EnterpriseLedger from '@/components/broadsheet/EnterpriseLedger';
import {
  SITE_URL,
  siteIdentity,
  socialProfiles,
  speakingAppearances,
} from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'About Mark Tornga',
  description:
    'Mark Tornga is a Lead Analytics Engineer at Mercy, St. Louis County data researcher (Civic Data Commons), and creator of the Roving Ward wildlife deterrence system.',
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
};

export default function AboutPage() {
  return (
    <main className="pb-20 pt-8 md:pt-10">
      <Container className="space-y-10">
        <header className="border border-ink bg-surface">
          <OpticalBand
            stream="ai"
            heightClass="h-7"
            label="ABOUT · MARK TORNGA"
            spec="St. Louis, Missouri"
          />
          <div className="p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-faint">
              <span>{siteIdentity.tagline}</span>
              <a
                href="/about.md"
                className="underline underline-offset-2 hover:text-civic-400"
              >
                View raw Markdown (/about.md)
              </a>
            </div>
            <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              About Mark Tornga
            </h1>
            <p className="mt-4 max-w-3xl text-lg font-medium leading-relaxed text-ink">
              {siteIdentity.declarativeStatement}
            </p>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink-muted">
              I live and work in St. Louis, Missouri. Currently I serve as{' '}
              <strong className="text-ink">
                {siteIdentity.currentRole} at {siteIdentity.currentEmployer}
              </strong>
              , focusing on analytics engineering, internal tooling, deployment
              infrastructure, and practical AI systems. Previously I led enterprise data
              modernization and applied AI at <strong className="text-ink">Core &amp; Main</strong>{' '}
              (shipping six production AI projects and scaling a Microsoft Fabric data estate
              to ~1,400 monthly active users), spent five years delivering data and analytics
              engagements across major St. Louis enterprises at{' '}
              <strong className="text-ink">Slalom</strong>, and managed a BI analytics team at{' '}
              <strong className="text-ink">Hub Group</strong>.
            </p>
          </div>
        </header>

        {/* "Where I Sit in the AI Stack" — hosted here while refining */}
        <section id="ai-stack" aria-labelledby="stack-heading">
          <div className="mb-3 border-b-2 border-ink pb-2">
            <h2
              id="stack-heading"
              className="font-heading text-2xl font-bold tracking-tight text-ink"
            >
              Where I Sit in the AI Stack
            </h2>
          </div>
          <StackMatrix />
        </section>

        {/* Three Lanes + Operating LLC */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="border border-rule bg-surface p-6">
            <p className="broadsheet-kicker">The Common Thread</p>
            <h2 className="mt-1 font-heading text-xl font-bold text-ink">
              {siteIdentity.buyerThesisHeadline}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {siteIdentity.buyerThesisSummary}
            </p>
            <ul className="mt-4 space-y-2 border-t border-rule pt-3 text-sm text-ink-muted">
              <li>
                <Link href="/stl-ai" className="neo-link">
                  St. Louis AI Engineering (/stl-ai)
                </Link>{' '}
                — Enterprise data estates, OCR + LLM document processing, and eval discipline.
              </li>
              <li>
                <Link href="/county" className="neo-link">
                  St. Louis County Data (/county)
                </Link>{' '}
                — Making opaque St. Louis County records and HOA indentures queryable.
              </li>
              <li>
                <Link href="/roving-ward" className="neo-link">
                  Roving Ward (/roving-ward)
                </Link>{' '}
                — 24/7 local Frigate + D-FINE-M + TensorRT RF-DETR deterrence, SQLite Path DB, and evals from DeerBench by St. Louis Data Company.
              </li>
            </ul>
          </div>

          <div className="border border-rule bg-surface p-6">
            <p className="broadsheet-kicker">Regional Entity &amp; Community</p>
            <h2 className="mt-1 font-heading text-xl font-bold text-ink">
              St. Louis Data Company &amp; Speaking
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Outside my day job, I operate{' '}
              <a
                href={siteIdentity.llc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="neo-link"
              >
                {siteIdentity.llc.name}
              </a>{' '}
              for regional public-data and document-extraction work (including St. Louis HOA
              indentures), and share hands-on builds with the St. Louis technical community—
              including AI Tinkerers St. Louis and guest talks at Washington University in
              St. Louis.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {Object.values(socialProfiles).map((profile) => (
                <a
                  key={profile.label}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-rule bg-paper-subtle px-2.5 py-1 font-mono text-xs font-semibold text-ink hover:border-ink hover:text-civic-400"
                >
                  {profile.label} ↗
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Optional authentic human artifact slot (hidden cleanly until populated) */}
        {siteIdentity.humanArtifact && (
          <section className="border border-rule bg-surface p-6">
            <p className="broadsheet-kicker">{siteIdentity.humanArtifact.title}</p>
            <figure className="mt-3">
              <img
                src={siteIdentity.humanArtifact.imageSrc}
                alt={siteIdentity.humanArtifact.imageAlt}
                className="max-h-96 w-auto border border-rule object-cover"
              />
              <figcaption className="mt-2 font-mono text-xs text-ink-muted">
                {siteIdentity.humanArtifact.caption}
              </figcaption>
            </figure>
          </section>
        )}

        <EnterpriseLedger showMetrics={false} />

        {/* Talks & Quiet Resume Link */}
        <section className="border border-rule bg-surface p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-2">
            <h2 className="font-heading text-xl font-bold text-ink">Selected Talks</h2>
            <Link
              href="/resume"
              className="font-mono text-xs text-ink-faint underline underline-offset-2 hover:text-ink"
            >
              Looking for formal work history? View /resume &rarr;
            </Link>
          </div>
          <ul className="mt-3 divide-y divide-rule">
            {speakingAppearances.map((talk) => (
              <li
                key={`${talk.event}-${talk.title}`}
                className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row sm:items-baseline"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-ai-700">
                    {talk.event}
                  </span>{' '}
                  <span className="text-sm font-medium text-ink">— {talk.title}</span>
                </div>
                <span className="font-mono text-xs text-ink-faint">{talk.date}</span>
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </main>
  );
}
