import { cn } from '@/lib/utils';

export type StreamKind = 'ai' | 'county' | 'civic' | 'deer-ai' | 'writing' | 'stl';

/**
 * Data-viz-safe categorical pills (zero red/orange traffic-light dots).
 * Uses crisp 3px left bar accents matched to #15 Tottori dunes, #11 Low tide, and #10 Kelp forest.
 */
const STREAM_STYLES: Record<
  StreamKind,
  { code: string; label: string; classes: string }
> = {
  ai: {
    code: '01',
    label: 'AI',
    classes: 'border-rule border-l-[3px] border-l-[#476285] bg-[#EDF1F6] text-[#1A2B4A]',
  },
  stl: {
    code: '01',
    label: 'STL AI',
    classes: 'border-rule border-l-[3px] border-l-[#476285] bg-[#EDF1F6] text-[#1A2B4A]',
  },
  county: {
    code: '02',
    label: 'COUNTY DATA',
    classes: 'border-rule border-l-[3px] border-l-[#3E767E] bg-[#E8F1F0] text-[#173C4A]',
  },
  civic: {
    code: '02',
    label: 'COUNTY DATA',
    classes: 'border-rule border-l-[3px] border-l-[#3E767E] bg-[#E8F1F0] text-[#173C4A]',
  },
  'deer-ai': {
    code: '03',
    label: 'ROVING WARD',
    classes: 'border-rule border-l-[3px] border-l-[#51664D] bg-[#E9F0EA] text-[#15332F]',
  },
  writing: {
    code: '04',
    label: 'ESSAY',
    classes: 'border-rule border-l-[3px] border-l-[#6E7B8F] bg-paper-subtle text-ink',
  },
};

interface StreamBadgeProps {
  stream: StreamKind;
  showCode?: boolean;
  className?: string;
}

export default function StreamBadge({
  stream,
  showCode = true,
  className,
}: StreamBadgeProps) {
  const cfg = STREAM_STYLES[stream] ?? STREAM_STYLES.ai;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.07em]',
        cfg.classes,
        className
      )}
    >
      {showCode && <span className="opacity-60">{cfg.code} ·</span>}
      <span>{cfg.label}</span>
    </span>
  );
}
