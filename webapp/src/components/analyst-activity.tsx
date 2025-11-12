type AnalystActivityItem = {
  analyst: string;
  action: string;
  target: string;
  timestamp: string;
};

type AnalystActivityProps = {
  items: AnalystActivityItem[];
};

export function AnalystActivity({ items }: AnalystActivityProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
      <p className="text-sm text-white/60">SOC timeline</p>
      <p className="mt-1 text-lg font-semibold text-white">Analyst activity</p>

      <ol className="mt-5 space-y-4 text-sm">
        {items.map((item) => (
          <li key={item.timestamp} className="flex items-start gap-3 text-white/70">
            <span className="relative mt-1 flex h-2.5 w-2.5 items-center justify-center">
              <span className="absolute h-2.5 w-2.5 rounded-full bg-sky-400/60" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-sky-200" />
            </span>
            <div>
              <p>
                <span className="text-white font-medium">{item.analyst}</span> {item.action}{' '}
                <span className="text-white/90">{item.target}</span>
              </p>
              <p className="text-xs text-white/40">{new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

