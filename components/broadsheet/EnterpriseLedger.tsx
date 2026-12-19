import { enterpriseOrgs, headlineMetrics } from '@/lib/site-data';

interface EnterpriseLedgerProps {
  showMetrics?: boolean;
}

export default function EnterpriseLedger({ showMetrics = true }: EnterpriseLedgerProps) {
  return (
    <section aria-label="Enterprise track record" className="border-y border-rule bg-surface">
      <div className="px-4 py-5 sm:px-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
            Enterprise Data &amp; AI Systems Built For &amp; Alongside
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-faint">
            Direct Leadership &amp; Consulting Engagements (12 Orgs)
          </p>
        </div>

        <ul className="mt-4 grid grid-cols-2 items-center gap-x-6 gap-y-5 border-t border-rule pt-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {enterpriseOrgs.map((org) => (
            <li
              key={org.slug}
              className="flex h-11 items-center justify-center"
              title={org.name}
            >
              {org.logoSrc ? (
                <img
                  src={org.logoSrc}
                  alt={org.name}
                  className={`${org.logoClassName ?? 'h-6 max-w-[124px]'} w-auto object-contain opacity-75 mix-blend-multiply grayscale contrast-125 transition-opacity hover:opacity-100`}
                />
              ) : (
                <span className="font-heading text-sm font-bold tracking-tight text-ink/85 md:text-[15px]">
                  {org.name}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>

      {showMetrics && (
        <div className="grid grid-cols-1 divide-y divide-rule border-t border-rule bg-paper-subtle/70 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {headlineMetrics.map((metric) => (
            <div key={metric.label} className="px-4 py-3.5 sm:px-5">
              <div className="font-mono text-lg font-bold tracking-tight text-ink">
                {metric.value}
              </div>
              <div className="mt-0.5 font-heading text-xs font-bold uppercase tracking-wide text-ai-700">
                {metric.label}
              </div>
              <p className="mt-1 text-xs leading-snug text-ink-muted">{metric.detail}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
