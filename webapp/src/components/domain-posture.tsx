import type { DomainPosture as DomainPostureType } from '@/lib/mockData';

type DomainPostureProps = {
  domains: DomainPostureType[];
};

const statusPalette = {
  pass: 'text-emerald-300',
  fail: 'text-rose-300',
  pending: 'text-amber-200',
} as const;

export function DomainPosture({ domains }: DomainPostureProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
      <p className="text-sm text-white/60">Authentication health</p>
      <p className="mt-1 text-lg font-semibold text-white">Domain posture</p>

      <div className="mt-5 space-y-4">
        {domains.map((domain) => (
          <div key={domain.domain} className="rounded-xl border border-white/10 bg-white/5 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-white">{domain.domain}</p>
                <p className="text-xs text-white/50">
                  Updated {new Date(domain.lastUpdated).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs uppercase tracking-wide text-white/60">
                <span className={statusPalette[domain.dmarc]}>DMARC · {domain.dmarc}</span>
                <span className={statusPalette[domain.spf]}>SPF · {domain.spf}</span>
                <span className={statusPalette[domain.dkim]}>DKIM · {domain.dkim}</span>
              </div>
            </div>
            {domain.issues.length > 0 && (
              <ul className="mt-3 space-y-2 text-xs text-white/70">
                {domain.issues.map((issue, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-rose-400" aria-hidden />
                    {issue}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

