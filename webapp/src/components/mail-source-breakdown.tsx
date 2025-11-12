import type { MailSource } from '@/lib/mockData';

type MailSourceBreakdownProps = {
  sources: MailSource[];
};

export function MailSourceBreakdown({ sources }: MailSourceBreakdownProps) {
  const total = sources.reduce((acc, source) => acc + source.messages, 0);

  return (
    <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/80 via-slate-900/40 to-slate-900/60 p-5 backdrop-blur">
      <p className="text-sm text-white/60">Source integrity</p>
      <p className="mt-1 text-lg font-semibold text-white">Mail gateway distribution</p>

      <div className="mt-6 space-y-4">
        {sources.map((source) => {
          const share = Math.round((source.messages / total) * 100);
          const blockedRate = ((source.blocked / source.messages) * 100).toFixed(1);

          return (
            <div key={source.label} className="rounded-xl border border-white/5 bg-white/5 p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-white">{source.label}</span>
                <span className={`text-xs font-medium ${source.change < 0 ? 'text-rose-300' : 'text-emerald-300'}`}>
                  {source.change > 0 ? '+' : ''}
                  {source.change}%
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-white/60">
                <span>{source.messages.toLocaleString()} messages</span>
                <span>{source.blocked.toLocaleString()} blocked ({blockedRate}%)</span>
              </div>
              <div className="mt-3 h-2 w-full rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-400"
                  style={{ width: `${share}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

