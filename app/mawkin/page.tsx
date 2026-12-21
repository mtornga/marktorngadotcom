import type { Metadata } from 'next';
import Link from 'next/link';
import Container from '@/components/layout/Container';
import OpticalBand from '@/components/broadsheet/OpticalBand';
import StreamFeed from '@/components/broadsheet/StreamFeed';
import MawkinComic from '@/components/mawkin/MawkinComic';
import { getNotesByStream } from '@/lib/content';
import { SITE_URL, socialProfiles } from '@/lib/site-data';
import { buildMawkinSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Mawkin — 24/7 Local AI Deer Deterrent Camera System',
  description:
    'Production guide to Mawkin (formerly DeerAI / DeerVision): a 24/7 local AI deer deterrent camera system running Frigate NVR, D-FINE-M (ONNX), torch-free TensorRT FP16 RF-DETR Medium, SQLite Path DB, SpeciesVerifier v3, and automated Rachio + Neomow X2 SE deterrence.',
  alternates: {
    canonical: `${SITE_URL}/mawkin`,
  },
  openGraph: {
    title: 'Mawkin — 24/7 Local AI Deer Deterrent Camera System',
    description:
      'Three-tier local computer vision (Frigate + D-FINE-M + TensorRT RF-DETR Medium), person-safe deterrence profiles, SQLite Path DB, and DeerBench evals.',
    url: `${SITE_URL}/mawkin`,
    images: [
      {
        url: `${SITE_URL}/api/og?stream=mawkin&title=${encodeURIComponent(
          'Mawkin: 24/7 Local AI Deer Deterrent Camera System'
        )}&subtitle=${encodeURIComponent(
          'Frigate NVR + D-FINE-M + TensorRT FP16 RF-DETR + Rachio & Neomow deterrence.'
        )}`,
        width: 1200,
        height: 630,
      },
    ],
  },
};

const COMPARISON_ROWS = [
  {
    approach: 'Mawkin (3-Tier Local CV)',
    detection: 'Frigate + D-FINE-M (ONNX) → TensorRT FP16 RF-DETR → SpeciesVerifier v3',
    falseTriggers: 'Very low (lighting-conditioned thresholds + static-FP filter)',
    habituation: 'Low — layered sprinkler, robotic mower + tube man, and speaker ladder',
    safety: 'Whole-frame 300 s person hold & mid-actuation abort',
    recurringCost: '$0/mo local RTX 3080 inference',
  },
  {
    approach: 'PIR Motion-Activated Sprinkler',
    detection: 'Passive infrared heat/motion blob',
    falseTriggers: 'High (wind, cars, sunbeams, family pets)',
    habituation: 'High — fixed spray arc learned in days',
    safety: 'Sprays people and pets unconditionally',
    recurringCost: '$0/mo',
  },
  {
    approach: 'Cellular AI Trail Camera',
    detection: 'Cloud-side species tagging after photo upload',
    falseTriggers: 'Moderate (delayed cloud alerts)',
    habituation: 'None — observation only, no active deterrence',
    safety: 'N/A (no physical actuation)',
    recurringCost: '$10–$25/mo per camera data plan',
  },
];

const PIPELINE_STAGES = [
  {
    stage: 'Tier 1 · Live Recorder Detector',
    stack: 'Frigate 0.18.1-tensorrt · D-FINE-M 640 (2× ONNX GPU)',
    detail:
      'Apache-2.0 4-class detector (deer, person, other_animal, robot) running continuously at 3840×1080, 5 fps via go2rtc with 0 MiB ffmpeg decode VRAM.',
  },
  {
    stage: 'Tier 2 · 24/7 Confirm Detector',
    stack: 'RF-DETR Medium · Torch-Free TensorRT 11.5 FP16',
    detail:
      'Shared-socket verifier (678 MiB VRAM, 82–101 ms 5-view median) applying lighting-conditioned night_ir and day_visible thresholds on native 8K (7680×2160) frames plus a snow-resilient static-FP filter.',
  },
  {
    stage: 'Tier 3 · Path DB & SpeciesVerifier v3',
    stack: 'SQLite WAL · Antler / Buck-vs-Doe Verifier',
    detail:
      'Chained morning ingest writes durable trajectories to deervision_paths.sqlite3 before routine video shrinks, then verifies species and buck-vs-doe anatomy.',
  },
  {
    stage: 'Safety & Privacy Layer',
    stack: 'Zero-Person Gate · 300 s Person Hold',
    detail:
      'Mid-actuation person abort automatically recalls the mower and closes valves; fail-closed zero-person gating protects all public-facing Content Factory clips.',
  },
  {
    stage: 'Multi-Actuator Deterrence',
    stack: 'Rachio · Neomow X2 SE · Reolink Duo Speaker',
    detail:
      'Declarative layered deterrence profiles (layered, mower+tube, sprinkler, duo-roar) guarded by NWS freeze/temperature thresholds (35 °F sprinkler, 32–104 °F mower).',
  },
];

const HARDWARE_BOM = [
  {
    layer: 'Cameras & Restream',
    hardware: 'Reolink Duo 3 PoE (8K 7680×2160) + 2× Nest relays',
    role: 'go2rtc RTSP restream into Frigate; object detection runs on Duo 3 yard view',
  },
  {
    layer: 'Local Inference Server',
    hardware: 'Ubuntu (i7-13700K, 31 GB RAM, RTX 3080 10 GB)',
    role: 'Frigate ONNX workers + torch-free TensorRT FP16 confirm detector + SQLite Path DB',
  },
  {
    layer: 'Water Deterrent',
    hardware: 'Rachio smart sprinkler valve (API)',
    role: 'Zone-targeted burst deterrence with NWS freeze-guard protection',
  },
  {
    layer: 'Mobile Ground Deterrent',
    hardware: 'Neomow X2 SE robotic mower + Raspberry Pi BLE relay',
    role: 'Warm BLE link (neomow-relay) + Hookkii Cloud for autonomous sorties and dock recall',
  },
  {
    layer: 'Audio, Companion & Backups',
    hardware: 'Reolink Duo speaker · Android app · Cloudflare R2',
    role: 'Roar ladder audio, LAN/Tailscale SSE companion app (port 8098), nightly restic backups',
  },
];

export default function MawkinPage() {
  const deerNotes = getNotesByStream('deer-ai').map((n) => ({
    id: `post-${n.slug}`,
    kind: 'note' as const,
    stream: n.frontmatter.stream,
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
  const schema = buildMawkinSchema();

  return (
    <main className="pb-20 pt-8 md:pt-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <Container className="space-y-10">
        {/* Specimen Header Band */}
        <header className="border border-ink bg-surface">
          <OpticalBand
            stream="deer"
            heightClass="h-8"
            label="03 · MAWKIN DETERRENCE SYSTEM"
          />
          <div className="p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-faint">
              <span>Canonical Technical Guide · Live 24/7 Stack (Dec 2026)</span>
              <a
                href="/mawkin.md"
                className="underline underline-offset-2 hover:text-deer-800"
              >
                View raw Markdown (/mawkin.md)
              </a>
            </div>

            {/* Mawkin horizontal lockup (brand kit 1.0) */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/mawkin/mawkin-horizontal.svg"
              alt="Mawkin"
              width={771}
              height={161}
              className="mt-6 h-10 w-auto max-w-full sm:h-12"
            />

            <h1 className="mt-5 font-heading text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              Mawkin: 24/7 Local AI Deer Deterrent Camera System
            </h1>

            {/* Definition-First Verdict */}
            <p className="mt-4 max-w-4xl text-base leading-relaxed text-ink sm:text-lg">
              <strong>Mawkin</strong> (formerly DeerAI / DeerVision) is an autonomous wildlife
              deterrence system, the autonomous scarecrow: a production, local-first computer
              vision deer deterrent camera system built by Mark Tornga in St. Louis, Missouri. It is one of Mark&rsquo;s projects and a St. Louis Data
              Company product. Unlike passive infrared (PIR) sprinklers that trigger on wind and
              spray people—or cellular trail cams that only send delayed alerts—it runs a
              three-tier detection pipeline on an <strong>RTX 3080</strong>:{' '}
              <strong>Frigate NVR</strong> with Apache-2.0 <strong>D-FINE-M</strong>{' '}
              (ONNX), a torch-free <strong>TensorRT FP16 RF-DETR Medium</strong> confirm
              detector over native 8K streams, and <strong>SpeciesVerifier v3</strong> into a
              durable <strong>SQLite Path DB</strong>, triggering person-safe layered
              deterrence via a <strong>Rachio</strong> valve, <strong>Neomow X2 SE</strong>{' '}
              mower, and speaker roar ladder.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={socialProfiles.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                className="neo-button-secondary"
              >
                YouTube Field Clips ↗
              </a>
              <Link href="/aitinkerersagentmail" className="neo-button-secondary">
                MCP Agent Mail Talk
              </Link>
            </div>
          </div>
        </header>

        {/* Plain-English explainer strip */}
        <section aria-labelledby="explainer-heading">
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-ink pb-2">
            <h2
              id="explainer-heading"
              className="font-heading text-2xl font-bold tracking-tight text-ink"
            >
              How Mawkin Works, in Three Panels
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-faint">
              The no-jargon version
            </span>
          </div>
          <MawkinComic />
        </section>

        {/* System Comparison Matrix */}
        <section aria-labelledby="comparison-heading">
          <div className="mb-3 border-b-2 border-ink pb-2">
            <h2
              id="comparison-heading"
              className="font-heading text-2xl font-bold tracking-tight text-ink"
            >
              Why 3-Tier Local CV Beats Motion Sprinklers &amp; Trail Cams
            </h2>
          </div>

          <div className="overflow-x-auto border border-rule bg-surface">
            <table className="w-full min-w-[740px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-ink bg-paper-subtle font-mono text-[11px] uppercase tracking-[0.07em] text-ink">
                  <th className="px-4 py-3">System</th>
                  <th className="px-4 py-3">Detection Stack</th>
                  <th className="px-4 py-3">False Triggers</th>
                  <th className="px-4 py-3">Habituation</th>
                  <th className="px-4 py-3">Person Safety</th>
                  <th className="px-4 py-3">Cloud Fees</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule">
                {COMPARISON_ROWS.map((row, idx) => (
                  <tr
                    key={row.approach}
                    className={idx === 0 ? 'bg-[#EEF3EE]/70 font-medium text-ink' : 'text-ink-muted'}
                  >
                    <td className="px-4 py-3 font-heading font-bold text-ink">
                      {row.approach}
                    </td>
                    <td className="px-4 py-3">{row.detection}</td>
                    <td className="px-4 py-3">{row.falseTriggers}</td>
                    <td className="px-4 py-3">{row.habituation}</td>
                    <td className="px-4 py-3">{row.safety}</td>
                    <td className="px-4 py-3 font-mono text-xs">{row.recurringCost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 3-Tier Pipeline + Hardware BOM */}
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="mb-3 border-b-2 border-ink pb-2 font-heading text-2xl font-bold text-ink">
              Production 3-Tier Pipeline &amp; Deterrence
            </h2>
            <div className="divide-y divide-rule border border-rule bg-surface">
              {PIPELINE_STAGES.map((item) => (
                <div key={item.stage} className="p-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-heading text-base font-bold text-deer-800">
                      {item.stage}
                    </h3>
                    <span className="font-mono text-[11px] text-ink-faint">{item.stack}</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="mb-3 border-b-2 border-ink pb-2 font-heading text-2xl font-bold text-ink">
              Hardware Bill of Materials &amp; Live Stack
            </h2>
            <div className="overflow-x-auto border border-rule bg-surface">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-ink bg-paper-subtle font-mono text-[11px] uppercase tracking-[0.07em] text-ink">
                    <th className="px-4 py-2.5">Layer</th>
                    <th className="px-4 py-2.5">Hardware</th>
                    <th className="px-4 py-2.5">Role</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule">
                  {HARDWARE_BOM.map((item) => (
                    <tr key={item.layer}>
                      <td className="px-4 py-3 font-mono text-xs font-semibold text-ink">
                        {item.layer}
                      </td>
                      <td className="px-4 py-3 font-medium text-ink">{item.hardware}</td>
                      <td className="px-4 py-3 text-ink-muted">{item.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Daily Automated Loop + Eval & Companion */}
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="border border-rule bg-surface p-6 lg:col-span-7">
            <p className="broadsheet-kicker">Installable Package &amp; Automated Loop</p>
            <h2 className="mt-1 font-heading text-xl font-bold text-ink">
              Unattended Nightly Operations (`deervision` CLI)
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              15 systemd timers orchestrate continuous health checks, closed-event exports,
              chained morning Path DB ingest, buck-vs-doe verification, zero-person content
              highlights, ops digests, and nightly restic snapshots to Cloudflare R2.
            </p>
            <pre className="mt-4 overflow-x-auto border border-ai-700 bg-ai-950 p-4 font-mono text-xs leading-6 text-paper">
{`deervision status                     # Live recorder, confirm-detector & timer health
deervision deter --profile layered --dry-run   # Preflight check (no hardware touched)
deervision digest                     # Morning Ops Digest + verified highlights
deervision gallery                    # Local Ops & Content Gallery (127.0.0.1:8095)
deervision mobile                     # Android companion SSE + REST server (:8098)
deervision recorder-export status     # Event-store exporter status`}
            </pre>
          </div>

          <div className="flex flex-col justify-between border border-rule bg-paper-subtle p-6 lg:col-span-5">
            <div>
              <p className="broadsheet-kicker">Evaluation &amp; Design Goals</p>
              <h2 className="mt-1 font-heading text-xl font-bold text-ink">
                DeerBench Evals &amp; Second-Yard Portability
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Every model promotion is gated by repeatable benchmarks—including{' '}
                <strong>DeerBench Vision v1</strong>, from DeerBench by St. Louis Data Company,
                and Cost-Quality Pareto LLM evaluations—before swapping live TensorRT or ONNX weights.
              </p>
              <ul className="mt-4 space-y-1.5 border-t border-rule pt-3 text-sm text-ink-muted">
                <li>&rarr; Commercially usable Apache-2.0 Tier 1 licensing (D-FINE-M)</li>
                <li>&rarr; Android companion app with 8K crop previews &amp; Quick Settings tile</li>
                <li>&rarr; Fail-closed zero-person gate for all public wildlife highlights</li>
                <li>&rarr; Built to run unattended in a second yard on consumer hardware</li>
              </ul>
            </div>
            <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-deer-800">
              Built for reliability, privacy, and zero-cloud latency.
            </p>
          </div>
        </section>

        {/* Live Mawkin Field Notes Stream */}
        <section>
          <div className="mb-4 flex items-baseline justify-between border-b-2 border-ink pb-2">
            <h2 className="font-heading text-xl font-bold uppercase tracking-tight text-ink">
              Mawkin Field Log
            </h2>
            <Link
              href="/posts"
              className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-ai-700 hover:text-civic-400"
            >
              All Posts &rarr;
            </Link>
          </div>
          <StreamFeed
            items={deerNotes}
            showFilters={false}
            showThumbnails
            emptyMessage="Mawkin field posts are logged here as outdoor tests run."
          />
        </section>
      </Container>
    </main>
  );
}
