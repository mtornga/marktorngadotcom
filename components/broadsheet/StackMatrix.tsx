import Link from 'next/link';
import { aiStackLayers, StackLayer } from '@/lib/site-data';

interface StackMatrixProps {
  compact?: boolean;
  layers?: StackLayer[];
}

const BAR_STYLES: Record<StackLayer['stream'], string> = {
  ai: 'border-l-[#476285]',
  county: 'border-l-[#3E767E]',
  deer: 'border-l-[#51664D]',
};

export default function StackMatrix({
  compact = false,
  layers = aiStackLayers,
}: StackMatrixProps) {
  return (
    <div className="border border-rule bg-surface">
      <div className="flex items-center justify-between border-b border-rule bg-paper-subtle px-4 py-2.5">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-ink">
          Where I Sit in the AI Stack
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-faint">
          4 Layers · Draft
        </span>
      </div>

      <div className="divide-y divide-rule">
        {layers.map((layer) => (
          <div
            key={layer.index}
            className={`border-l-[3px] px-4 py-3.5 transition-colors hover:bg-paper/60 ${BAR_STYLES[layer.stream]}`}
          >
            <div className="flex items-baseline justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] font-semibold text-ink-faint">
                  {layer.index}
                </span>
                <h3 className="font-heading text-sm font-bold text-ink md:text-[15px]">
                  {layer.title}
                </h3>
              </div>
              <Link
                href={layer.proofHref}
                className="shrink-0 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-ai-700 underline underline-offset-2 hover:text-civic-400"
              >
                {layer.proofLabel} &rarr;
              </Link>
            </div>

            <p
              className={`mt-1.5 text-ink-muted ${
                compact ? 'text-xs leading-relaxed' : 'text-sm leading-relaxed'
              }`}
            >
              {layer.summary}
            </p>

            <div className="mt-2 flex flex-wrap gap-1.5">
              {layer.keywords.map((kw) => (
                <span
                  key={kw}
                  className="border border-rule/80 bg-paper px-1.5 py-0.5 font-mono text-[10px] text-ink-muted"
                >
                  {kw}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
