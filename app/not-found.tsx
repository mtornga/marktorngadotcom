import Link from 'next/link';
import Container from '@/components/layout/Container';
import OpticalBand from '@/components/broadsheet/OpticalBand';

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] items-center py-16">
      <Container size="sm">
        <div className="border border-ink bg-surface">
          <OpticalBand stream="county" heightClass="h-5" label="HTTP 404" spec="NOT FOUND" />
          <div className="p-8 text-center">
            <p className="font-mono text-5xl font-bold text-ink">404</p>
            <h1 className="mt-2 font-heading text-2xl font-bold text-ink">
              Page Not Found
            </h1>
            <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted">
              That path doesn&apos;t exist or moved during the redesign. Jump to one of the
              main streams below.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/" className="neo-button-primary">
                Home
              </Link>
              <Link href="/posts" className="neo-button-secondary">
                Posts
              </Link>
              <Link href="/roving-ward" className="neo-button-secondary">
                Roving Ward
              </Link>
              <Link href="/county" className="neo-button-secondary">
                County
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}
