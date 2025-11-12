type StatCardProps = {
  title: string;
  value: string;
  trend?: {
    label: string;
    value: string;
    positive?: boolean;
  };
  accent?: string;
};

export function StatCard({ title, value, trend, accent = "bg-emerald-500/20" }: StatCardProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
      <div className="flex items-center justify-between gap-2 text-sm text-white/70">
        <span>{title}</span>
        <span className={`h-2 w-2 rounded-full ${accent}`} aria-hidden />
      </div>
      <p className="mt-2 text-3xl font-semibold tracking-tight text-white">{value}</p>
      {trend && (
        <p
          className={`mt-3 text-sm font-medium ${trend.positive === false ? "text-rose-400" : "text-emerald-400"}`}
        >
          {trend.value} <span className="text-white/60">{trend.label}</span>
        </p>
      )}
    </div>
  );
}

