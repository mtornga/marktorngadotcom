import { useId } from 'react';
import { cn } from '@/lib/utils';

export type ThumbnailStream = 'ai' | 'county' | 'civic' | 'deer' | 'deer-ai' | 'stl' | 'writing';

interface ThumbnailFrameProps {
  src?: string;
  alt: string;
  stream: ThumbnailStream;
  metric?: string;
  aspectClass?: string;
  className?: string;
}

function normalizeStream(stream: ThumbnailStream): 'ai' | 'county' | 'deer' {
  if (stream === 'county' || stream === 'civic') return 'county';
  if (stream === 'deer' || stream === 'deer-ai') return 'deer';
  return 'ai';
}

const SPECIMEN_CONFIG = {
  ai: {
    bgClass: 'optical-tottori-mezzotint',
    code: '01 · STL AI',
  },
  county: {
    bgClass: 'optical-lowtide-waves',
    code: '02 · COUNTY DATA',
  },
  deer: {
    bgClass: 'optical-kelp-fluted',
    code: '03 · ROVING WARD CV',
  },
} as const;

/**
 * Unified thumbnail renderer for Workstream cards and Post rows:
 * - Renders crisp 16:10 photography/screenshots when `src` is provided.
 * - Falls back automatically to a procedural Heydamir optical specimen card
 *   when a quick post has no image yet—maintaining visual consistency across
 *   every card with zero broken placeholders.
 */
export default function ThumbnailFrame({
  src,
  alt,
  stream,
  metric,
  aspectClass = 'aspect-[16/10]',
  className,
}: ThumbnailFrameProps) {
  const uid = useId().replace(/:/g, '');
  const normalized = normalizeStream(stream);
  const cfg = SPECIMEN_CONFIG[normalized];

  if (src) {
    return (
      <div
        className={cn(
          'relative w-full overflow-hidden border border-rule bg-paper-subtle',
          aspectClass,
          className
        )}
      >
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        {metric && (
          <span className="absolute bottom-2 left-2 bg-ink/85 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-paper">
            {metric}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'relative flex w-full flex-col justify-between overflow-hidden border border-rule p-3 select-none',
        cfg.bgClass,
        aspectClass,
        className
      )}
      role="img"
      aria-label={alt}
    >
      {normalized === 'ai' && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-30 mix-blend-overlay"
          aria-hidden="true"
        >
          <defs>
            <pattern id={`thumb-mz-${uid}`} width="24" height="24" patternUnits="userSpaceOnUse">
              <rect x="2" y="2" width="3" height="2" fill="#FFFFFF" opacity="0.7" />
              <rect x="10" y="6" width="2" height="3" fill="#0A1633" opacity="0.55" />
              <rect x="17" y="13" width="3" height="2" fill="#FFFFFF" opacity="0.6" />
              <rect x="5" y="18" width="2" height="2" fill="#0A1633" opacity="0.55" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#thumb-mz-${uid})`} />
        </svg>
      )}

      {normalized === 'county' && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
          aria-hidden="true"
        >
          <defs>
            <pattern id={`thumb-wv-${uid}`} width="48" height="12" patternUnits="userSpaceOnUse">
              <path
                d="M 0 6 Q 12 2, 24 6 T 48 6"
                fill="none"
                stroke="#F6F4EE"
                strokeWidth="1.2"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#thumb-wv-${uid})`} />
        </svg>
      )}

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="bg-ink/85 px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.09em] text-paper">
          {cfg.code}
        </span>
      </div>

      <div className="relative z-10 flex items-end justify-between gap-2">
        <span className="bg-ink/90 px-2 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.07em] text-paper">
          {metric ?? cfg.code}
        </span>
      </div>
    </div>
  );
}
