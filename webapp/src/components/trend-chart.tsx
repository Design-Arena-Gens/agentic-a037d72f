'use client';

import { useMemo, useState } from 'react';
import type { EmailVolumePoint } from '@/lib/mockData';

type TrendChartProps = {
  data: EmailVolumePoint[];
};

const metricOptions = [
  { key: 'inbound', label: 'Inbound volume', color: '#38bdf8' },
  { key: 'outbound', label: 'Outbound volume', color: '#c084fc' },
  { key: 'threatsBlocked', label: 'Threats blocked', color: '#f97316' },
] as const;

type MetricKey = (typeof metricOptions)[number]['key'];

export function TrendChart({ data }: TrendChartProps) {
  const [metric, setMetric] = useState<MetricKey>('inbound');

  const { maxValue, points, areaPath, color } = useMemo(() => {
    const selectedMetric = metricOptions.find((item) => item.key === metric) ?? metricOptions[0];
    const values = data.map((point) => point[metric]);
    const max = Math.max(...values, 1);
    const stepX = 100 / Math.max(data.length - 1, 1);

    const chartPoints = values.map((value, index) => {
      const x = index * stepX;
      const y = 100 - (value / max) * 90 - 5;
      return { x, y };
    });

    const pathSegments = chartPoints.map((point, index) => {
      if (index === 0) {
        return `M ${point.x},${point.y}`;
      }

      const prev = chartPoints[index - 1];
      const cx = (prev.x + point.x) / 2;
      return `C ${cx},${prev.y} ${cx},${point.y} ${point.x},${point.y}`;
    });

    const area = `${pathSegments.join(' ')} L 100,100 L 0,100 Z`;

    return {
      maxValue: max,
      points: chartPoints,
      areaPath: area,
      color: selectedMetric.color,
    };
  }, [data, metric]);

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-white/60">Traffic trends</p>
          <p className="mt-1 text-lg font-semibold text-white">
            {metricOptions.find((item) => item.key === metric)?.label}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {metricOptions.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setMetric(item.key)}
              className={`rounded-full px-3 py-1 text-sm transition-colors ${
                metric === item.key
                  ? 'bg-white text-neutral-950'
                  : 'bg-white/10 text-white/70 hover:bg-white/20'
              }`}
            >
              {item.label.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 h-64 w-full">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
          <defs>
            <linearGradient id="trendGradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.4" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="100" height="100" fill="#0f172a" rx="12" />
          <path d={areaPath} fill="url(#trendGradient)" />
          <path
            d={areaPath.replace(/ L 100,100 L 0,100 Z$/, '')}
            stroke={color}
            strokeWidth="1.5"
            fill="none"
          />
          {points.map((point, index) => (
            <g key={index} transform={`translate(${point.x} ${point.y})`}>
              <circle r={1.6} fill="#f8fafc" />
            </g>
          ))}
        </svg>
      </div>
      <p className="mt-3 text-sm text-white/50">
        Peak hour: {new Date(data[data.length - 1].timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} ·
        Max {metric.replace(/([A-Z])/g, ' $1').toLowerCase()} {maxValue.toLocaleString()}
      </p>
    </div>
  );
}
