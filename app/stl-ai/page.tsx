import type { Metadata } from 'next';
import Link from 'next/link';
import Container from '@/components/layout/Container';
import OpticalBand from '@/components/broadsheet/OpticalBand';
import EnterpriseLedger from '@/components/broadsheet/EnterpriseLedger';
import {
  SITE_URL,
  schoolsMentorship,
  siteIdentity,
  speakingAppearances,
} from '@/lib/site-data';
import { buildStlAiSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'St. Louis AI & SI Engineering — Production Systems & K–12 Mentorship',
  description:
    'Mark Tornga is an applied AI / SI (Super Intelligence) engineering leader in St. Louis, Missouri turning messy enterprise and county data into production systems—and mentoring St. Louis County K–12 schools and Presidential SI Challenge teams.',
  alternates: {
    canonical: `${SITE_URL}/stl-ai`,
  },
  openGraph: {
    title: 'St. Louis AI Engineering — Mark Tornga',
    description:
      'Turning messy real-world enterprise data into production AI systems in St. Louis, Missouri.',
    url: `${SITE_URL}/stl-ai`,
    images: [
      {
        url: `${SITE_URL}/api/og?stream=stl&title=${encodeURIComponent(
          'St. Louis AI Engineering & Production Data Systems'
        )}&subtitle=${encodeURIComponent(
          'Turning messy enterprise data, documents, and legacy estates into production AI.'
        )}`,
        width: 1200,
        height: 630,
      },
    ],
  },
};

const PRODUCTION_RECEIPTS = [
  {
    system: 'Fire Protection Lead Intelligence',
    messyInput: '1M+ unstructured annual construction bids',
    architecture: 'Two-pass LLM router in Azure AI Foundry + Microsoft Fabric + PySpark',
    outcome: '85% inference cost cut; ~$1.5M won deals on <$5 model spend',
    href: '/portfolio/fire-protection-lead-intelligence',
  },
  {
    system: 'Pricing Invoice OCR + GPT Extraction',
    messyInput: 'Thousands of inconsistent vendor invoice PDFs (~40 hrs/wk manual entry)',
    architecture: 'Azure Vision + GPT semantic parsing + 100-invoice eval benchmark + bounding-box review UI',
    outcome: 'Cut manual workload from 40 hrs/wk to 4 hrs/wk',
    href: '/resume',
  },
  {
    system: 'Product Catalog Normalization',
    messyInput: '~87,000 inconsistent supplier product descriptions',
    architecture: 'GPT-4 + 13-element schema standard + per-element prompt evaluation sets',
    outcome: '~87,000 SKUs standardized; ~300 analyst hours saved',
    href: '/resume',
  },
  {
    system: 'Multi-ERP Microsoft Fabric Estate',
    messyInput: '200+ opaque D365 F&O system tables + legacy ERP silos',
    architecture: 'Synapse Link + PySpark bronze/silver/gold lakehouse + governed Power BI models',
    outcome: '~1,400 monthly active users across Finance, Ops, Sales & Accounting',
    href: '/portfolio/microsoft-fabric-data-estate',
  },
  {
    system: 'Board Cybersecurity Risk Metrics',
    messyInput: '16 disconnected security platforms tracked manually over email',
    architecture: 'Alteryx automation + NIST-aligned weighted index + executive Tableau drill-down',
    outcome: '41 automated metrics presented to Board & CISO at a $16B global insurer',
    href: '/portfolio/cybersecurity-risk-dashboard',
  },
  {
    system: 'Healthcare Claims Backlog Automation',
    messyInput: '~23,000 backlogged unpaid medical claims across 22 exception paths',
    architecture: 'SQL workflow automation + live operational triage flowchart',
    outcome: 'Reduced backlog from 23,000 to under 8,000 in ~90 days',
    href: '/resume',
  },
];

export default function StlAiPage() {
  const schema = buildStlAiSchema();

  return (
    <main className="pb-20 pt-8 md:pt-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <Container className="space-y-10">
        {/* Specimen Header (#04 Kyoto dusk / digits) */}
        <header className="border border-ink bg-surface">
          <OpticalBand
            stream="ai"
            heightClass="h-8"
            label="01 · ST. LOUIS REGIONAL AI ENGINEERING"
          />
          <div className="p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-faint">
              <span>St. Louis, Missouri · Enterprise AI &amp; Data Architecture</span>
              <a
                href="/stl-ai.md"
                className="underline underline-offset-2 hover:text-ai-accent"
              >
                View raw Markdown (/stl-ai.md)
              </a>
            </div>

            <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              {siteIdentity.buyerThesisHeadline}
            </h1>

            <p className="mt-4 max-w-4xl text-base leading-relaxed text-ink sm:text-lg">
              {siteIdentity.buyerThesisSummary}
            </p>

            <p className="mt-3 max-w-4xl text-sm leading-relaxed text-ink-muted">
              St. Louis already has plenty of agencies pitching generic website chatbots and
              missed-call responders. What regional enterprises actually struggle with is
              unglamorous, high-leverage engineering: messy documents, legacy ERP tables,
              evaluation loops, model cost governance, and reliable deployment inside regulated
              environments.
            </p>
          </div>
        </header>

        {/* 12-Enterprise Ledger */}
        <EnterpriseLedger showMetrics />

        {/* Production Receipts Table */}
        <section aria-labelledby="receipts-heading">
          <div className="mb-3 border-b-2 border-ink pb-2">
            <h2
              id="receipts-heading"
              className="font-heading text-2xl font-bold tracking-tight text-ink"
            >
              Shipped Production Receipts
            </h2>
          </div>

          <div className="overflow-x-auto border border-rule bg-surface">
            <table className="w-full min-w-[740px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-ink bg-paper-subtle font-mono text-[11px] uppercase tracking-[0.07em] text-ink">
                  <th className="px-4 py-3">System</th>
                  <th className="px-4 py-3">Messy Input</th>
                  <th className="px-4 py-3">Architecture</th>
                  <th className="px-4 py-3">Verified Outcome</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule">
                {PRODUCTION_RECEIPTS.map((row) => (
                  <tr key={row.system} className="hover:bg-paper/60">
                    <td className="px-4 py-3.5 font-heading font-bold text-ink">
                      <Link href={row.href} className="hover:text-ai-700 hover:underline">
                        {row.system}
                      </Link>
                    </td>
                    <td className="px-4 py-3.5 text-ink-muted">{row.messyInput}</td>
                    <td className="px-4 py-3.5 text-ink-muted">{row.architecture}</td>
                    <td className="px-4 py-3.5 font-medium text-ink">{row.outcome}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Speaking & St. Louis Community */}
        <section id="speaking" aria-labelledby="speaking-heading">
          <div className="mb-3 border-b-2 border-ink pb-2">
            <h2
              id="speaking-heading"
              className="font-heading text-2xl font-bold tracking-tight text-ink"
            >
              Speaking &amp; Technical Talks (St. Louis)
            </h2>
          </div>

          <div className="divide-y divide-rule border border-rule bg-surface">
            {speakingAppearances.map((talk) => (
              <div
                key={`${talk.event}-${talk.title}`}
                className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.07em] text-ai-700">
                    {talk.event} · {talk.location}
                  </p>
                  <h3 className="mt-0.5 font-heading text-base font-bold text-ink">
                    {talk.title}
                  </h3>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs text-ink-faint">{talk.date}</span>
                  {talk.href && (
                    <Link
                      href={talk.href}
                      className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-ai-700 underline underline-offset-2 hover:text-ai-accent"
                    >
                      Slides / Notes &rarr;
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* St. Louis County K-12 Schools & Presidential SI Challenge Mentorship */}
        <section
          id="schools"
          aria-labelledby="schools-heading"
          className="border border-ink bg-surface"
        >
          <OpticalBand
            stream="county"
            heightClass="h-6"
            label="ST. LOUIS COUNTY SCHOOLS · PRESIDENTIAL SI CHALLENGE"
            spec="Industry Mentor & Coach"
          />
          <div className="p-6 md:p-8">
            <p className="broadsheet-kicker">{schoolsMentorship.kicker}</p>
            <h2
              id="schools-heading"
              className="mt-1.5 font-heading text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            >
              {schoolsMentorship.headline}
            </h2>
            <p className="mt-3 max-w-4xl text-sm leading-relaxed text-ink-muted sm:text-base">
              {schoolsMentorship.summary} If your school or district is preparing teams for
              the{' '}
              <a
                href={schoolsMentorship.programUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="neo-link"
              >
                {schoolsMentorship.programName}
              </a>{' '}
              and needs a local industry SI/AI expert for guidance, coaching, or classroom
              collaboration, reach out directly.
            </p>

            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {schoolsMentorship.offerings.map((item) => (
                <div
                  key={item.title}
                  className="border border-rule bg-paper-subtle/70 p-4"
                >
                  <h3 className="font-heading text-sm font-bold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${siteIdentity.email}?subject=${encodeURIComponent(
                  'St. Louis County Schools / Presidential SI Challenge Mentorship'
                )}`}
                className="neo-button-accent"
              >
                Connect for School / Team Mentorship
              </a>
              <Link href="/portfolio/llm-learning-games" className="neo-button-secondary">
                See Interactive LLM Learning Games &rarr;
              </Link>
              <Link href="/roving-ward" className="neo-button-secondary">
                See Roving Ward Hardware Demo &rarr;
              </Link>
            </div>
          </div>
        </section>

        {/* Selective Framing (What I Do / What I Don't Do) */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="border border-ink bg-surface p-6">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.09em] text-deer-800">
              Where I Engage
            </p>
            <h2 className="mt-1 font-heading text-xl font-bold text-ink">
              Selective St. Louis Advisory &amp; Collaboration
            </h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-muted">
              <li>
                <strong className="text-ink">Architecture &amp; AI reviews:</strong> Sanity-checking
                document pipelines, evaluation harnesses, lakehouse designs, and model economics.
              </li>
              <li>
                <strong className="text-ink">K–12 Schools &amp; Presidential SI Challenge:</strong>{' '}
                Serving as a local St. Louis County SI/AI industry mentor for students,
                educators, and challenge teams.
              </li>
              <li>
                <strong className="text-ink">Technical speaking &amp; workshops:</strong> Practical
                sessions for engineering orgs, universities, and regional builder communities.
              </li>
              <li>
                <strong className="text-ink">Regional data &amp; civic R&amp;D:</strong> Independent
                tooling and public-data research via{' '}
                <a
                  href={siteIdentity.llc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neo-link"
                >
                  St. Louis Data Company
                </a>
                .
              </li>
            </ul>
            <div className="mt-5">
              <Link href="/contact" className="neo-button-primary">
                Start a Conversation
              </Link>
            </div>
          </div>

          <div className="border border-rule bg-paper-subtle p-6">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.09em] text-ink-faint">
              Clear Boundaries
            </p>
            <h2 className="mt-1 font-heading text-xl font-bold text-ink">
              What I Don&apos;t Take On
            </h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-muted">
              <li>
                &times; Not actively job-hunting—focused full-time on enterprise analytics &amp; AI
                engineering at Mercy.
              </li>
              <li>
                &times; Not an SMB marketing agency selling off-the-shelf website chatbots or cold-lead
                responders.
              </li>
              <li>
                &times; Not taking open-ended staff augmentation or low-context prototype decks.
              </li>
            </ul>
            <p className="mt-4 border-t border-rule pt-3 font-mono text-xs text-ink-faint">
              Want background credentials? Full work history lives quietly at{' '}
              <Link href="/resume" className="underline underline-offset-2 hover:text-ink">
                /resume
              </Link>
              .
            </p>
          </div>
        </section>
      </Container>
    </main>
  );
}
