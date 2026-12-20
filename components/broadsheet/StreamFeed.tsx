'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { FeedItem } from '@/types/note';
import StreamBadge, { StreamKind } from '@/components/broadsheet/StreamBadge';
import ThumbnailFrame, { ThumbnailStream } from '@/components/broadsheet/ThumbnailFrame';

type FilterKey = 'all' | 'ai' | 'county' | 'deer-ai' | 'writing';

const FILTERS: { key: FilterKey; label: string; code?: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'ai', label: 'AI Engineering', code: '01' },
  { key: 'county', label: 'County Data', code: '02' },
  { key: 'deer-ai', label: 'Roving Ward', code: '03' },
  { key: 'writing', label: 'Essays', code: '04' },
];

interface StreamFeedProps {
  items: FeedItem[];
  initialFilter?: FilterKey;
  limit?: number;
  showFilters?: boolean;
  showThumbnails?: boolean;
  emptyMessage?: string;
}

function formatIsoDate(raw: string): string {
  if (!raw) return '';
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return raw;
  return parsed.toISOString().slice(0, 10);
}

export default function StreamFeed({
  items,
  initialFilter = 'all',
  limit,
  showFilters = true,
  showThumbnails = true,
  emptyMessage = 'No posts in this workstream yet.',
}: StreamFeedProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>(initialFilter);

  const filtered = useMemo(() => {
    const base =
      activeFilter === 'all'
        ? items
        : items.filter((item) => {
            if (activeFilter === 'ai') {
              return item.stream === 'ai' || item.stream === 'stl';
            }
            if (activeFilter === 'county') {
              return item.stream === 'county' || item.stream === 'civic';
            }
            return item.stream === activeFilter;
          });
    return typeof limit === 'number' ? base.slice(0, limit) : base;
  }, [items, activeFilter, limit]);

  return (
    <div>
      {showFilters && (
        <div
          className="mb-4 flex flex-wrap items-center gap-2 border-b border-rule pb-3"
          role="tablist"
          aria-label="Filter posts by workstream"
        >
          {FILTERS.map((f) => {
            const isActive = activeFilter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(f.key)}
                className={`border px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] transition-colors ${
                  isActive
                    ? 'border-ink bg-ink text-paper'
                    : 'border-rule bg-surface text-ink-muted hover:border-ink hover:text-ink'
                }`}
              >
                {f.code && <span className="mr-1 opacity-60">{f.code} ·</span>}
                {f.label}
              </button>
            );
          })}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="border border-rule bg-surface p-6 font-mono text-xs text-ink-muted">
          {emptyMessage}
        </div>
      ) : (
        <div className="divide-y divide-rule border-y border-rule bg-surface">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="group px-4 py-4 transition-colors hover:bg-paper/70 sm:px-5"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                {/* Text column */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <time
                        dateTime={item.date}
                        className="font-mono text-xs text-ink-faint"
                      >
                        {formatIsoDate(item.date)}
                      </time>
                      <StreamBadge stream={item.stream as StreamKind} />
                    </div>

                    {item.syndication && (
                      <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.06em] text-ink-faint">
                        {item.syndication.x && (
                          <a
                            href={item.syndication.x}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-civic-400"
                          >
                            X ↗
                          </a>
                        )}
                        {item.syndication.threads && (
                          <a
                            href={item.syndication.threads}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-civic-400"
                          >
                            Threads ↗
                          </a>
                        )}
                        {item.syndication.youtube && (
                          <a
                            href={item.syndication.youtube}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-civic-400"
                          >
                            YouTube ↗
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  <h3 className="mt-2 font-heading text-lg font-bold tracking-tight text-ink group-hover:text-ai-700">
                    <Link href={item.href} className="hover:underline underline-offset-2">
                      {item.title}
                    </Link>
                  </h3>

                  {item.summary && (
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                      {item.summary}
                    </p>
                  )}

                  {item.tags.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-rule/80 bg-paper px-1.5 py-0.5 font-mono text-[10px] text-ink-faint"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right-aligned 16:10 thumbnail slot (photo or procedural Heydamir specimen) */}
                {showThumbnails && (
                  <Link
                    href={item.href}
                    className="block w-full shrink-0 sm:w-44 md:w-48"
                    aria-label={item.title}
                  >
                    <ThumbnailFrame
                      src={item.thumbnail}
                      alt={item.thumbnailAlt || item.title}
                      stream={item.stream as ThumbnailStream}
                      metric={item.thumbnailMetric}
                    />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
