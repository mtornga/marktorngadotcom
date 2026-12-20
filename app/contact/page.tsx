import type { Metadata } from 'next';
import Link from 'next/link';
import Container from '@/components/layout/Container';
import OpticalBand from '@/components/broadsheet/OpticalBand';
import { SITE_URL, siteIdentity, socialProfiles } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Reach Mark Tornga in St. Louis, Missouri regarding regional AI/SI advisory, St. Louis County K–12 Presidential SI Challenge mentorship, technical speaking, local government data, or Roving Ward.',
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
};

export default function ContactPage() {
  return (
    <main className="pb-20 pt-8 md:pt-10">
      <Container size="md" className="space-y-8">
        <header className="border border-ink bg-surface">
          <OpticalBand
            stream="ai"
            heightClass="h-6"
            label="DIRECT OUTREACH · ST. LOUIS, MO"
            spec="Advisory · K–12 SI Mentor · County Data"
          />
          <div className="p-6 md:p-8">
            <h1 className="font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Contact Mark Tornga
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
              I&apos;m focused full-time as{' '}
              <strong className="text-ink">
                {siteIdentity.currentRole} at {siteIdentity.currentEmployer}
              </strong>
              —not job-hunting, and not running an SMB chatbot agency. I do take selective
              conversations on St. Louis AI architecture reviews, St. Louis County K–12
              Presidential SI Challenge mentorship, technical speaking, messy document/data
              challenges, Roving Ward hardware, and St. Louis County data tips.
            </p>
          </div>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="border border-ink bg-surface p-6">
            <p className="broadsheet-kicker">Fastest Channel</p>
            <h2 className="mt-1 font-heading text-2xl font-bold text-ink">Email</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Best for architecture reviews, speaking invites, dataset tips, or concrete
              regional collaborations.
            </p>
            <div className="mt-5">
              <a href={`mailto:${siteIdentity.email}`} className="neo-button-primary w-full">
                {siteIdentity.email}
              </a>
            </div>
          </div>

          <div className="border border-rule bg-surface p-6">
            <p className="broadsheet-kicker">Social &amp; Code</p>
            <h2 className="mt-1 font-heading text-2xl font-bold text-ink">
              Public Channels
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Follow ongoing dispatches, civic receipts, and code releases across platforms.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {Object.values(socialProfiles).map((profile) => (
                <a
                  key={profile.label}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neo-button-secondary"
                >
                  {profile.label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="border border-rule bg-paper-subtle p-6">
            <p className="broadsheet-kicker">St. Louis County K–12 Schools</p>
            <h2 className="mt-1 font-heading text-lg font-bold text-ink">
              Presidential SI Challenge Industry Mentor
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
              Teachers, administrators, and student teams in St. Louis County looking for a
              local SI/AI industry expert for coaching, project reviews, or live classroom
              demos are always welcome to email directly.
            </p>
            <div className="mt-4">
              <Link href="/stl-ai#schools" className="neo-button-accent">
                School Mentorship Details &rarr;
              </Link>
            </div>
          </div>

          <div className="border border-rule bg-paper-subtle p-6">
            <p className="broadsheet-kicker">Regional Data &amp; HOA Indentures LLC</p>
            <h2 className="mt-1 font-heading text-lg font-bold text-ink">
              St. Louis Data Company
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
              For regional public-data or HOA indenture document inquiries, see{' '}
              <a
                href={siteIdentity.llc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="neo-link"
              >
                stlouisdatacompany.com
              </a>
              .
            </p>
            <div className="mt-4">
              <Link href="/stl-ai" className="neo-button-secondary">
                See /stl-ai Scope &rarr;
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}
