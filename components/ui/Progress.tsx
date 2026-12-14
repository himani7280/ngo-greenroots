"use client";

import { motion } from "framer-motion";

export function Progress({ value, className = "", light = false }: { value: number; className?: string; light?: boolean }) {
  const pct = Math.min(100, Math.max(0, value));
  return (
    <div className={`h-2.5 overflow-hidden rounded-full ${light ? "bg-white/15" : "bg-forest-900/10"} ${className}`} role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}>
      <motion.div
        className="relative h-full rounded-full bg-gradient-to-r from-leaf to-lime"
        initial={{ width: 0 }} whileInView={{ width: `${pct}%` }} viewport={{ once: true }} transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
