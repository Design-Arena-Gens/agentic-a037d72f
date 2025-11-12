import type { ResponseRunbook } from '@/lib/mockData';

type ResponseRunbooksProps = {
  runbooks: ResponseRunbook[];
};

const statusStyles: Record<ResponseRunbook['status'], string> = {
  healthy: 'text-emerald-300 bg-emerald-400/10',
  'needs review': 'text-amber-200 bg-amber-400/10',
  draft: 'text-sky-200 bg-sky-400/10',
};

export function ResponseRunbooks({ runbooks }: ResponseRunbooksProps) {
  return (
    <section id="incident-response" className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-white/60">Operational readiness</p>
          <p className="mt-1 text-lg font-semibold text-white">Incident response playbooks</p>
        </div>
        <button
          type="button"
          className="rounded-full bg-white px-4 py-2 text-sm font-medium text-neutral-950 shadow-md shadow-emerald-500/20"
        >
          Launch automation
        </button>
      </div>

      <div className="mt-5 space-y-4">
        {runbooks.map((runbook) => (
          <div key={runbook.name} className="rounded-xl border border-white/10 bg-white/5 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
              <div>
                <p className="font-semibold text-white">{runbook.name}</p>
                <p className="text-xs uppercase tracking-wide text-white/40">Triggered by {runbook.triggeredBy}</p>
              </div>
              <div className="flex items-center gap-3 text-xs text-white/60">
                <span>{runbook.owner}</span>
                <span className={`rounded-full px-3 py-1 font-medium ${statusStyles[runbook.status]}`}>
                  {runbook.status}
                </span>
              </div>
            </div>
            <p className="mt-3 text-sm text-white/70">{runbook.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

