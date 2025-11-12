import type { ThreatAlert } from '@/lib/mockData';

type AlertsTableProps = {
  alerts: ThreatAlert[];
};

const severityColors: Record<ThreatAlert['severity'], string> = {
  critical: 'bg-rose-500/90 text-white',
  high: 'bg-amber-500/90 text-white',
  medium: 'bg-sky-500/90 text-white',
  low: 'bg-emerald-500/90 text-white',
};

const statusVariants: Record<ThreatAlert['status'], string> = {
  open: 'text-rose-300 ring-rose-500/40',
  investigating: 'text-amber-200 ring-amber-400/40',
  mitigated: 'text-sky-200 ring-sky-400/30',
  closed: 'text-emerald-200 ring-emerald-400/20',
};

export function AlertsTable({ alerts }: AlertsTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <div>
          <p className="text-sm text-white/60">High-risk detections</p>
          <p className="text-lg font-semibold text-white">Active alerts</p>
        </div>
        <a
          href="#incident-response"
          className="rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white hover:bg-white/20"
        >
          Open runbooks
        </a>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-white/10 text-left text-sm text-white/80">
          <thead className="bg-white/5 text-xs uppercase tracking-wide text-white/40">
            <tr>
              <th className="px-5 py-3 font-normal">Alert</th>
              <th className="px-5 py-3 font-normal">Vector</th>
              <th className="px-5 py-3 font-normal">Severity</th>
              <th className="px-5 py-3 font-normal">Status</th>
              <th className="px-5 py-3 font-normal">Detected</th>
              <th className="px-5 py-3 font-normal">Recommendation</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {alerts.map((alert) => (
              <tr key={alert.id} className="hover:bg-white/5">
                <td className="px-5 py-4">
                  <div className="font-semibold text-white">{alert.subject}</div>
                  <p className="text-xs text-white/50">
                    {alert.id} · {alert.sender}
                  </p>
                </td>
                <td className="px-5 py-4 text-white/80">{alert.vector}</td>
                <td className="px-5 py-4">
                  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${severityColors[alert.severity]}`}>
                    {alert.severity}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${statusVariants[alert.status]}`}
                  >
                    <span className="inline-block h-2 w-2 rounded-full bg-current" aria-hidden />
                    {alert.status}
                  </span>
                </td>
                <td className="px-5 py-4 text-white/50">
                  {new Date(alert.detectedAt).toLocaleString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                    month: 'short',
                    day: '2-digit',
                  })}
                </td>
                <td className="px-5 py-4 text-sm text-white/70">{alert.recommendation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

