"use client";

import { useState } from "react";

const DATA = {
  "30D": {
    period: "Last 30 days",
    revenue: { value: "$284.2K", delta: "+12.4%" },
    users: { value: "8,492", delta: "+5.1%" },
    pts: [38, 34, 40, 30, 36, 26, 30, 22, 27, 16, 20, 12],
    labels: ["Wk 1", "Wk 2", "Wk 3", "Wk 4"],
  },
  "90D": {
    period: "Last 90 days",
    revenue: { value: "$812.6K", delta: "+18.7%" },
    users: { value: "24,180", delta: "+9.3%" },
    pts: [44, 41, 43, 35, 39, 31, 35, 25, 30, 19, 15, 8],
    labels: ["Mo 1", "Mo 2", "Mo 3"],
  },
} as const;

type Range = keyof typeof DATA;
const RANGES: Range[] = ["30D", "90D"];

export default function DashboardCard() {
  const [range, setRange] = useState<Range>("30D");
  const d = DATA[range];

  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <div className="rounded-card border border-border bg-white p-6 shadow-card">
        {/* header */}
        <div className="flex items-center justify-between">
          <div>
            <p className="font-display text-sm font-semibold text-primary">
              Analytics Overview
            </p>
            <p className="text-xs text-slate-500">{d.period}</p>
          </div>
          <div
            role="group"
            aria-label="Select time range"
            className="flex rounded-btn border border-border p-0.5 text-xs font-medium"
          >
            {RANGES.map((r) => {
              const active = r === range;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRange(r)}
                  aria-pressed={active}
                  className={`rounded-[7px] px-2.5 py-1 transition-colors ${
                    active
                      ? "bg-primary text-white"
                      : "text-slate-500 hover:text-primary"
                  }`}
                >
                  {r}
                </button>
              );
            })}
          </div>
        </div>

        {/* KPI tiles */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <Kpi label="Total revenue" value={d.revenue.value} delta={d.revenue.delta} />
          <Kpi label="Active users" value={d.users.value} delta={d.users.delta} />
        </div>

        {/* chart */}
        <div className="mt-5">
          <AreaChart pts={d.pts} range={range} />
          <div className="mt-2 flex justify-between text-[11px] text-slate-500">
            {d.labels.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Kpi({
  label,
  value,
  delta,
}: {
  label: string;
  value: string;
  delta: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-bg-subtle p-4">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-1 font-display text-xl font-bold text-primary">{value}</p>
      <p className="mt-0.5 text-xs font-medium text-success">{delta} ↑</p>
    </div>
  );
}

function AreaChart({ pts, range }: { pts: readonly number[]; range: string }) {
  const w = 460;
  const h = 120;
  const step = w / (pts.length - 1);
  const coords = pts.map((p, i) => [i * step, p] as const);
  const line = coords.map(([x, y]) => `${x},${y}`).join(" ");
  const area = `0,${h} ${line} ${w},${h}`;
  const [ex, ey] = coords[coords.length - 1];

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="h-32 w-full"
      role="img"
      aria-label={`Revenue trending upward over the ${range} period`}
    >
      <defs>
        <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2563EB" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3].map((i) => (
        <line
          key={i}
          x1="0"
          x2={w}
          y1={(h / 4) * i + 4}
          y2={(h / 4) * i + 4}
          stroke="#E5E7EB"
          strokeWidth="1"
        />
      ))}
      <polygon points={area} fill="url(#areaFill)" />
      <polyline
        points={line}
        fill="none"
        stroke="#2563EB"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={ex} cy={ey} r="5" fill="#2563EB" stroke="#fff" strokeWidth="2.5" />
    </svg>
  );
}
