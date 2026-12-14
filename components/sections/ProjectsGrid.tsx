"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Users } from "lucide-react";
import { useState } from "react";
import { Img } from "@/components/ui/Img";
import { Progress } from "@/components/ui/Progress";
import { formatINR, type Project } from "@/data/data";

type Labels = { raised: string; goal: string; supporters: string; details: string };

export default function ProjectsGrid({ items, filters, labels }: { items: Project[]; filters: string[]; labels: Labels }) {
  const [active, setActive] = useState("All");
  const list = active === "All" ? items : items.filter((i) => i.category === active);

  return (
    <div className="mt-12">
      {filters.length > 0 && (
        <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist">
          {filters.map((f) => (
            <button key={f} role="tab" aria-selected={active === f} onClick={() => setActive(f)}
              className={`relative whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${active === f ? "text-white" : "bg-white text-forest-900/70 ring-1 ring-forest-900/10 hover:text-forest-900"}`}>
              {active === f && <motion.span layoutId="proj-filter" className="absolute inset-0 -z-0 rounded-full bg-forest-800" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <span className="relative z-10">{f}</span>
            </button>
          ))}
        </div>
      )}

      <motion.div layout className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => {
            const pct = (p.raised / p.goal) * 100;
            return (
              <motion.article key={p.slug} layout initial={{ opacity: 0, scale: 0.92, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="group overflow-hidden rounded-[2rem] bg-white shadow-soft ring-1 ring-forest-900/5 transition-shadow duration-500 hover:shadow-lift">
                <Link href={`/projects/${p.slug}`} className="block">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <div className="absolute inset-0 transition-transform duration-[900ms] group-hover:scale-110"><Img src={p.image} alt={p.title} sizes="(max-width:768px) 100vw, 400px" /></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-lime px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-forest-900">{p.category}</span>
                    <span className={`absolute right-4 top-4 rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider ${p.status === "Planned" ? "bg-clay text-white" : "bg-white/90 text-forest-700"}`}>{p.status}</span>
                    <span className="absolute bottom-4 left-4 flex items-center gap-1.5 text-sm font-semibold text-white"><MapPin className="h-4 w-4 text-lime" />{p.location}</span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-semibold leading-tight text-forest-900 transition-colors group-hover:text-forest-500">{p.title}</h3>
                    <p className="mt-2 line-clamp-2 text-[15px] text-ink/65">{p.summary}</p>
                    <div className="mt-5">
                      <div className="mb-2 flex items-baseline justify-between text-sm">
                        <span><strong className="text-forest-900">{formatINR(p.raised)}</strong> <span className="text-ink/55">{labels.raised}</span></span>
                        <span className="font-bold text-forest-500">{Math.round(pct)}%</span>
                      </div>
                      <Progress value={pct} />
                      <div className="mt-3 flex items-center justify-between text-xs text-ink/55">
                        <span>{labels.goal}: {formatINR(p.goal)}</span>
                        <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" />{p.supporters.toLocaleString("en-IN")} {labels.supporters}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
