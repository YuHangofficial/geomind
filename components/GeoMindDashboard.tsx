"use client";

import { dynamicIndices, newsFeed, selectedCountry, techMetrics, type TechMetric } from "@/lib/mockData";

const worldNodes = [
  { name: "美国", x: "21%", y: "39%", heat: "AI 算力", level: 88 },
  { name: "中国", x: "72%", y: "43%", heat: "芯片/通信", level: 82 },
  { name: "欧盟", x: "49%", y: "34%", heat: "设备/规则", level: 76 },
  { name: "日本", x: "81%", y: "41%", heat: "材料/设备", level: 73 },
  { name: "印度", x: "66%", y: "55%", heat: "数据中心", level: 61 }
];

function RadarChart({ metrics }: { metrics: TechMetric[] }) {
  const size = 220;
  const center = size / 2;
  const radius = 82;
  const points = metrics.map((metric, index) => {
    const angle = (Math.PI * 2 * index) / metrics.length - Math.PI / 2;
    const scaled = (metric.value / 100) * radius;
    return {
      ...metric,
      x: center + Math.cos(angle) * scaled,
      y: center + Math.sin(angle) * scaled,
      labelX: center + Math.cos(angle) * (radius + 24),
      labelY: center + Math.sin(angle) * (radius + 24),
      gridX: center + Math.cos(angle) * radius,
      gridY: center + Math.sin(angle) * radius
    };
  });

  const polygon = points.map((point) => `${point.x},${point.y}`).join(" ");

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="h-56 w-full">
      {[0.35, 0.65, 1].map((scale) => {
        const ring = metrics
          .map((_, index) => {
            const angle = (Math.PI * 2 * index) / metrics.length - Math.PI / 2;
            return `${center + Math.cos(angle) * radius * scale},${center + Math.sin(angle) * radius * scale}`;
          })
          .join(" ");
        return <polygon key={scale} points={ring} fill="none" stroke="rgba(125, 211, 252, 0.25)" strokeWidth="1" />;
      })}
      {points.map((point) => (
        <line
          key={point.label}
          x1={center}
          y1={center}
          x2={point.gridX}
          y2={point.gridY}
          stroke="rgba(148, 163, 184, 0.24)"
          strokeWidth="1"
        />
      ))}
      <polygon points={polygon} fill="rgba(103, 232, 249, 0.22)" stroke="#67e8f9" strokeWidth="2" />
      {points.map((point) => (
        <g key={point.label}>
          <circle cx={point.x} cy={point.y} r="3.5" fill="#fbbf24" />
          <text x={point.labelX} y={point.labelY} textAnchor="middle" dominantBaseline="middle" className="fill-slate-200 text-[10px] font-semibold">
            {point.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function MapPlaceholder() {
  return (
    <section className="relative min-h-screen overflow-hidden scanline">
      <div className="absolute inset-0 opacity-60">
        <div className="absolute left-[9%] top-[31%] h-[20%] w-[22%] rounded-[48%] border border-cyan-200/25 bg-cyan-300/5 blur-[1px]" />
        <div className="absolute left-[43%] top-[25%] h-[22%] w-[18%] rounded-[42%] border border-cyan-200/25 bg-cyan-300/5" />
        <div className="absolute left-[61%] top-[32%] h-[28%] w-[27%] rounded-[44%] border border-cyan-200/25 bg-cyan-300/5" />
        <div className="absolute left-[31%] top-[58%] h-[18%] w-[16%] rounded-[45%] border border-cyan-200/20 bg-cyan-300/5" />
        <div className="absolute left-[69%] top-[64%] h-[16%] w-[18%] rounded-[45%] border border-cyan-200/20 bg-cyan-300/5" />
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(rgba(103,232,249,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(103,232,249,0.08)_1px,transparent_1px)] bg-[size:72px_72px]" />
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/50 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/70 to-transparent" />

      {worldNodes.map((node) => (
        <button
          key={node.name}
          className="group absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-200/50 bg-cyan-200/15 p-1 shadow-[0_0_32px_rgba(103,232,249,0.42)] transition hover:scale-110"
          style={{ left: node.x, top: node.y }}
          aria-label={`${node.name} ${node.heat}`}
        >
          <span className="block h-3 w-3 rounded-full bg-cyan-200" />
          <span className="pointer-events-none absolute left-1/2 top-6 min-w-28 -translate-x-1/2 rounded border border-cyan-200/25 bg-slate-950/90 px-2 py-1 text-xs text-slate-100 opacity-0 shadow-lg transition group-hover:opacity-100">
            {node.name} / {node.heat} {node.level}
          </span>
        </button>
      ))}

      <div className="absolute left-1/2 top-6 -translate-x-1/2 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-cyan-200/80">GeoMind Strategic Situation Room</p>
        <h1 className="mt-2 text-3xl font-semibold text-white">全球科技地缘政治动态大屏</h1>
      </div>
    </section>
  );
}

function CountryPanel() {
  return (
    <aside className="glass-panel z-10 mx-4 mb-4 flex max-h-none w-auto flex-col gap-5 overflow-auto rounded-lg p-5 xl:fixed xl:left-4 xl:top-4 xl:m-0 xl:max-h-[calc(100vh-2rem)] xl:w-[340px]">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-200/70">Selected Theater</p>
        <div className="mt-2 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-white">{selectedCountry.name}</h2>
            <p className="mt-1 text-sm text-slate-300">{selectedCountry.region}</p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold text-cyan-200">{selectedCountry.score}</p>
            <p className="text-xs text-emerald-300">趋势 {selectedCountry.trend}</p>
          </div>
        </div>
      </div>

      <RadarChart metrics={techMetrics} />

      <div className="space-y-3">
        {techMetrics.map((metric) => (
          <div key={metric.label}>
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="text-slate-300">{metric.label}</span>
              <span className="font-mono text-cyan-100">{metric.value}</span>
            </div>
            <div className="h-2 rounded-full bg-slate-800">
              <div className="h-2 rounded-full bg-gradient-to-r from-cyan-300 to-amber-300" style={{ width: `${metric.value}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2">
        {dynamicIndices.map((index) => (
          <div key={index.label} className="rounded-md border border-slate-700/70 bg-slate-950/40 p-3">
            <p className="min-h-8 text-xs text-slate-300">{index.label}</p>
            <p className="mt-2 font-mono text-xl font-semibold text-white">{index.value}</p>
          </div>
        ))}
      </div>
    </aside>
  );
}

function NewsPanel() {
  return (
    <aside className="glass-panel z-10 mx-4 mb-4 flex max-h-none w-auto flex-col rounded-lg p-5 xl:fixed xl:right-4 xl:top-4 xl:m-0 xl:max-h-[calc(100vh-2rem)] xl:w-[380px]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-200/80">AI Newsroom</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">实时新闻流</h2>
        </div>
        <div className="rounded border border-emerald-300/30 bg-emerald-300/10 px-2 py-1 font-mono text-xs text-emerald-200">LIVE</div>
      </div>

      <div className="mt-5 space-y-3 overflow-auto pr-1">
        {newsFeed.map((item) => {
          const sentimentClass =
            item.sentiment === "利好" ? "text-emerald-200 bg-emerald-300/10 border-emerald-300/25" : item.sentiment === "承压" ? "text-rose-200 bg-rose-300/10 border-rose-300/25" : "text-cyan-100 bg-cyan-300/10 border-cyan-300/25";

          return (
            <article key={item.id} className="rounded-lg border border-slate-700/70 bg-slate-950/45 p-4">
              <div className="flex items-center justify-between gap-3 text-xs">
                <span className="font-mono text-cyan-200">{item.source}</span>
                <span className="font-mono text-slate-400">{item.time}</span>
              </div>
              <h3 className="mt-3 text-sm font-semibold leading-6 text-slate-50">{item.headline}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {item.entities.map((entity) => (
                  <span key={entity} className="rounded border border-slate-600/70 px-2 py-1 text-xs text-slate-300">
                    {entity}
                  </span>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className={`rounded border px-2 py-1 text-xs ${sentimentClass}`}>{item.sentiment}</span>
                <span className={item.impact >= 0 ? "font-mono text-sm text-emerald-300" : "font-mono text-sm text-rose-300"}>
                  {item.impact >= 0 ? "+" : ""}
                  {item.impact.toFixed(2)}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </aside>
  );
}

export function GeoMindDashboard() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <MapPlaceholder />
      <CountryPanel />
      <NewsPanel />
    </main>
  );
}
