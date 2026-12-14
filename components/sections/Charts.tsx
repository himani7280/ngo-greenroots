"use client";

import { motion } from "framer-motion";

export function DonutChart({ data }: { data: { label: string; pct: number; color: string }[] }) {
  const r = 52, c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <div className="mt-5 flex flex-col items-center gap-6 sm:flex-row">
      <svg viewBox="0 0 140 140" className="h-40 w-40 shrink-0 -rotate-90" role="img" aria-label="Fund allocation">
        <circle cx="70" cy="70" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="16" />
        {data.map((d, i) => {
          const len = (d.pct / 100) * c;
          const el = (
            <motion.circle key={d.label} cx="70" cy="70" r={r} fill="none" stroke={d.color} strokeWidth="16" strokeLinecap="butt"
              strokeDasharray={`${len - 2} ${c}`} strokeDashoffset={-offset}
              initial={{ opacity: 0, pathLength: 0 }} whileInView={{ opacity: 1, pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: i * 0.25 }} />
          );
          offset += len;
          return el;
        })}
      </svg>
      <ul className="w-full space-y-3">
        {data.map((d) => (
          <li key={d.label} className="flex items-center justify-between gap-4 text-sm">
            <span className="flex items-center gap-2.5 text-white/80"><span className="h-3 w-3 rounded-full" style={{ background: d.color }} />{d.label}</span>
            <strong className="text-white">{d.pct}%</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BarChart({ series, unit }: { series: { year: string; value: number }[]; unit: string }) {
  const max = Math.max(...series.map((s) => s.value));
  return (
    <div className="mt-8 flex h-72 items-end gap-2 sm:gap-5" role="img" aria-label="Trees planted per year">
      {series.map((s, i) => (
        <div key={s.year} className="group flex h-full flex-1 flex-col items-center justify-end">
          <span className="mb-2 text-xs font-bold text-forest-700 opacity-0 transition-opacity group-hover:opacity-100">{s.value}{unit === "thousand" ? "K" : ""}</span>
          <motion.div
            className="w-full rounded-t-2xl bg-gradient-to-t from-forest-600 to-leaf transition-colors group-hover:from-forest-800 group-hover:to-lime"
            initial={{ height: 0 }} whileInView={{ height: `${(s.value / max) * 100}%` }} viewport={{ once: true }} transition={{ duration: 1.1, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          />
          <span className="mt-3 text-xs font-semibold text-ink/60 sm:text-sm">{s.year}</span>
        </div>
      ))}
    </div>
  );
}
