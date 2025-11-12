type ThreatIntel = {
  title: string;
  description: string;
  confidence: number;
};

type ThreatIntelPanelProps = {
  items: ThreatIntel[];
};

export function ThreatIntelPanel({ items }: ThreatIntelPanelProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/90 via-slate-900/60 to-slate-950/70 p-5 backdrop-blur">
      <p className="text-sm text-white/60">Intelligence brief</p>
      <p className="mt-1 text-lg font-semibold text-white">Emerging threats</p>

      <div className="mt-6 space-y-5">
        {items.map((item) => (
          <div key={item.title} className="rounded-xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-white">{item.title}</p>
              <span className="text-xs font-medium uppercase tracking-wide text-white/50">
                Confidence {(item.confidence * 100).toFixed(0)}%
              </span>
            </div>
            <p className="mt-2 text-sm text-white/70">{item.description}</p>
            <div className="mt-3 h-2 w-full rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-sky-400 to-indigo-500"
                style={{ width: `${item.confidence * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

