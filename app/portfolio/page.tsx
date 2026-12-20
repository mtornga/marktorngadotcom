import type { Metadata } from 'next';
import Link from 'next/link';
import Container from '@/components/layout/Container';
import OpticalBand from '@/components/broadsheet/OpticalBand';
import { ProjectGrid } from '@/components/portfolio';
import { getAllProjects } from '@/lib/content';
import { SITE_URL } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Build Archive',
  description:
    'Complete archive of enterprise AI builds, computer vision hardware projects, and historical maker systems by Mark Tornga.',
  alternates: {
    canonical: `${SITE_URL}/portfolio`,
  },
};

export default function PortfolioPage() {
  const projects = getAllProjects();

  return (
    <main className="pb-20 pt-8 md:pt-10">
      <Container className="space-y-8">
        <header className="border border-ink bg-surface">
          <OpticalBand
            stream="ai"
            heightClass="h-4"
            label="BUILD ARCHIVE · PROJECTS & DEMOS"
            spec={`${projects.length} Shipped & Active Systems`}
          />
          <div className="p-6">
            <h1 className="font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Build Archive
            </h1>
            <p className="mt-2 max-w-3xl text-base text-ink-muted">
              Enterprise AI systems, computer vision hardware rigs, and historical maker
              projects. For the canonical Roving Ward specification see{' '}
              <Link href="/roving-ward" className="neo-link">
                /roving-ward
              </Link>
              ; for regional AI capabilities see{' '}
              <Link href="/stl-ai" className="neo-link">
                /stl-ai
              </Link>
              .
            </p>
          </div>
        </header>

        <ProjectGrid projects={projects} />
      </Container>
    </main>
  );
}
