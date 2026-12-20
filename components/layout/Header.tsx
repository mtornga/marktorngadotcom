'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Container from './Container';
import OpticalBand from '@/components/broadsheet/OpticalBand';

const navigation = [
  { name: 'Posts', href: '/posts' },
  { name: 'STL AI', href: '/stl-ai' },
  { name: 'County', href: '/county' },
  { name: 'Roving Ward', href: '/roving-ward' },
  { name: 'Writing', href: '/blog' },
  { name: 'About', href: '/about' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-paper/95 backdrop-blur-sm">
      <OpticalBand stream="ai" heightClass="h-1.5" />

      <Container>
        <nav className="flex items-center justify-between py-3" aria-label="Main navigation">
          {/* Masthead Brand */}
          <div className="flex items-baseline gap-3">
            <Link
              href="/"
              className="font-heading text-lg font-bold tracking-tight text-ink hover:text-ai-700"
            >
              MARK TORNGA
            </Link>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.09em] text-ink-faint sm:inline">
              St. Louis, MO
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-5 md:flex">
            {navigation.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== '/' && pathname?.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`font-mono text-xs font-semibold uppercase tracking-[0.07em] transition-colors ${
                    isActive
                      ? 'text-ink underline decoration-[#3E767E] decoration-2 underline-offset-4'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}

            <div className="ml-2 flex items-center gap-2 border-l border-rule pl-4">
              <a
                href="/rss.xml"
                className="border border-rule bg-surface px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-muted hover:border-ink hover:text-ink"
              >
                RSS
              </a>
              <a
                href="/llms.txt"
                className="border border-rule bg-surface px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.04em] text-ink-muted hover:border-ink hover:text-ink"
              >
                llms.txt
              </a>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="border border-ink bg-surface px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-ink md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? 'Close' : 'Menu'}
          </button>
        </nav>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="border-t border-rule py-4 md:hidden">
            <div className="grid grid-cols-2 gap-3">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="border border-rule bg-surface px-3 py-2 font-mono text-xs font-semibold uppercase tracking-[0.07em] text-ink hover:border-ink"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
            <div className="mt-3 flex gap-3 border-t border-rule pt-3 font-mono text-[11px] text-ink-muted">
              <a href="/rss.xml" className="underline underline-offset-2">
                RSS Feed
              </a>
              <a href="/llms.txt" className="underline underline-offset-2">
                /llms.txt
              </a>
              <Link
                href="/contact"
                className="underline underline-offset-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </Link>
            </div>
          </div>
        )}
      </Container>
    </header>
  );
}
