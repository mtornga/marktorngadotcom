import Link from 'next/link';
import Container from './Container';
import { siteIdentity, socialProfiles } from '@/lib/site-data';

export default function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="grid gap-8 md:grid-cols-12">
          {/* Identity & Colophon */}
          <div className="md:col-span-5">
            <p className="font-heading text-base font-bold tracking-tight text-ink">
              MARK TORNGA · ST. LOUIS, MISSOURI
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
              {siteIdentity.declarativeStatement}
            </p>
            <p className="mt-3 font-mono text-xs text-ink-faint">
              {siteIdentity.tagline} · Operating LLC:{' '}
              <a
                href={siteIdentity.llc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-civic-400"
              >
                stlouisdatacompany.com
              </a>
            </p>
          </div>

          {/* Directory */}
          <div className="md:col-span-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.09em] text-ink">
              Workstreams &amp; Pages
            </p>
            <ul className="mt-2.5 space-y-1.5 font-mono text-xs text-ink-muted">
              <li>
                <Link href="/posts" className="hover:text-civic-400">
                  /posts — All workstream posts
                </Link>
              </li>
              <li>
                <Link href="/stl-ai" className="hover:text-civic-400">
                  /stl-ai — St. Louis AI engineering
                </Link>
              </li>
              <li>
                <Link href="/county" className="hover:text-civic-400">
                  /county — St. Louis County data
                </Link>
              </li>
              <li>
                <Link href="/roving-ward" className="hover:text-civic-400">
                  /roving-ward — Wildlife CV system
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-civic-400">
                  /portfolio — Full build archive
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-civic-400">
                  /contact — Direct outreach
                </Link>
              </li>
              <li>
                <Link href="/resume" className="text-ink-faint hover:text-ink">
                  /resume — Background CV
                </Link>
              </li>
            </ul>
          </div>

          {/* Crossposting + Agent Endpoints */}
          <div className="md:col-span-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.09em] text-ink">
              Crossposting &amp; Machine Endpoints
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {Object.values(socialProfiles).map((profile) => (
                <a
                  key={profile.label}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-rule bg-surface px-2.5 py-1 font-mono text-[11px] font-semibold text-ink hover:border-ink hover:text-civic-400"
                >
                  {profile.label} ↗
                </a>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-3 border-t border-rule pt-3 font-mono text-[11px] text-ink-faint">
              <a href="/llms.txt" className="underline underline-offset-2 hover:text-ink">
                /llms.txt
              </a>
              <a href="/llms-full.txt" className="underline underline-offset-2 hover:text-ink">
                /llms-full.txt
              </a>
              <a href="/rss.xml" className="underline underline-offset-2 hover:text-ink">
                /rss.xml
              </a>
              <a href="/sitemap.xml" className="underline underline-offset-2 hover:text-ink">
                /sitemap.xml
              </a>
            </div>
            <p className="mt-3 font-mono text-[11px] text-ink-faint">
              &copy; {new Date().getFullYear()} Mark Tornga
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
