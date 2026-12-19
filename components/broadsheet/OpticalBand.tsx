import { useId } from 'react';
import { cn } from '@/lib/utils';

export type OpticalStream = 'ai' | 'county' | 'civic' | 'deer';

interface OpticalBandProps {
  stream: OpticalStream;
  heightClass?: string;
  label?: string;
  spec?: string;
  className?: string;
}

const STREAM_META: Record<
  'ai' | 'county' | 'deer',
  {
    bgClass: string;
  }
> = {
  ai: {
    bgClass: 'optical-tottori-mezzotint',
  },
  county: {
    bgClass: 'optical-lowtide-waves',
  },
  deer: {
    bgClass: 'optical-kelp-fluted',
  },
};

export default function OpticalBand({
  stream,
  heightClass = 'h-3',
  label,
  spec,
  className,
}: OpticalBandProps) {
  const uid = useId().replace(/:/g, '');
  const normalized: 'ai' | 'county' | 'deer' =
    stream === 'civic' ? 'county' : stream;
  const meta = STREAM_META[normalized];

  return (
    <div
      className={cn(
        'relative w-full overflow-hidden select-none',
        meta.bgClass,
        heightClass,
        className
      )}
      aria-hidden={!label}
    >
      {/* #15 Tottori dunes — procedural mezzotint grain */}
      {normalized === 'ai' && (
        <svg
          className="absolute inset-0 h-full w-full opacity-30 mix-blend-overlay"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id={`mezzotint-${uid}`}
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <rect x="1" y="2" width="3" height="2" fill="#FFFFFF" opacity="0.65" />
              <rect x="8" y="0" width="2" height="3" fill="#0A1633" opacity="0.55" />
              <rect x="15" y="4" width="3" height="2" fill="#FFFFFF" opacity="0.5" />
              <rect x="4" y="10" width="2" height="2" fill="#0A1633" opacity="0.6" />
              <rect x="12" y="12" width="3" height="2" fill="#FFFFFF" opacity="0.65" />
              <rect x="20" y="9" width="2" height="3" fill="#0A1633" opacity="0.5" />
              <rect x="2" y="18" width="3" height="2" fill="#FFFFFF" opacity="0.45" />
              <rect x="10" y="20" width="2" height="2" fill="#0A1633" opacity="0.55" />
              <rect x="18" y="17" width="3" height="2" fill="#FFFFFF" opacity="0.6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#mezzotint-${uid})`} />
        </svg>
      )}

      {/* #11 Low tide — procedural wave lines */}
      {normalized === 'county' && (
        <svg
          className="absolute inset-0 h-full w-full opacity-35"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id={`waves-${uid}`}
              width="48"
              height="12"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 0 6 Q 12 2, 24 6 T 48 6"
                fill="none"
                stroke="#F6F4EE"
                strokeWidth="1.2"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#waves-${uid})`} />
        </svg>
      )}

      {(label || spec) && (
        <div className="relative z-10 flex h-full items-center justify-between gap-2 px-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em]">
          {label ? (
            <span className="shrink-0 whitespace-nowrap bg-ink/85 px-1.5 py-0.5 leading-none text-paper">
              {label}
            </span>
          ) : (
            <span />
          )}
          {spec && (
            <span className="hidden truncate whitespace-nowrap bg-ink/80 px-1.5 py-0.5 leading-none text-paper/95 sm:inline-block">
              {spec}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
