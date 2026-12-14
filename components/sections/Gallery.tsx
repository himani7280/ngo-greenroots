"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { content } from "@/data/data";
import { Img } from "@/components/ui/Img";
import { SectionHeading } from "@/components/ui/Heading";

const g = content.gallery;
// every tile opens in its own way
const entries = [
  { initial: { opacity: 0, y: 70 }, animate: { opacity: 1, y: 0 } },
  { initial: { opacity: 0, x: -70, rotate: -6 }, animate: { opacity: 1, x: 0, rotate: 0 } },
  { initial: { opacity: 0, scale: 0.7 }, animate: { opacity: 1, scale: 1 } },
  { initial: { opacity: 0, x: 70, rotate: 6 }, animate: { opacity: 1, x: 0, rotate: 0 } },
  { initial: { opacity: 0, rotateX: 55, y: 40 }, animate: { opacity: 1, rotateX: 0, y: 0 } },
  { initial: { opacity: 0, rotateY: -70, scale: 0.85 }, animate: { opacity: 1, rotateY: 0, scale: 1 } },
];

export default function Gallery() {
  const [cat, setCat] = useState("All");
  const [sel, setSel] = useState<number | null>(null);
  const list = cat === "All" ? g.items : g.items.filter((i) => i.category === cat);

  const move = useCallback((d: number) => setSel((s) => (s === null ? s : (s + d + list.length) % list.length)), [list.length]);
  useEffect(() => {
    if (sel === null) return;
    const on = (e: KeyboardEvent) => { if (e.key === "Escape") setSel(null); if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1); };
    window.addEventListener("keydown", on);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", on); document.body.style.overflow = ""; };
  }, [sel, move]);

  return (
    <section className="section-y">
      <div className="container-x">
        <SectionHeading eyebrow={g.eyebrow} title={g.title} highlight={g.highlight} description={g.description} align="center" />
        <div className="no-scrollbar -mx-5 mt-10 flex justify-start gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
          {g.categories.map((c) => (
            <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`relative whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${cat === c ? "text-white" : "bg-white text-forest-900/70 ring-1 ring-forest-900/10 hover:text-forest-900"}`}>
              {cat === c && <motion.span layoutId="gal-filter" className="absolute inset-0 rounded-full bg-forest-800" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <span className="relative z-10">{c}</span>
            </button>
          ))}
        </div>

        <motion.div layout className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((it, i) => (
              <motion.button key={it.image} layout initial={entries[i % entries.length].initial} whileInView={entries[i % entries.length].animate} viewport={{ once: true, amount: 0.2 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} style={{ perspective: 800 }}
                onClick={() => setSel(i)} aria-label={`Open ${it.title}`}
                className="group relative block w-full overflow-hidden rounded-[1.75rem] text-left shadow-soft">
                <div className="relative aspect-[4/3] w-full">
                  <div className="absolute inset-0 transition-transform duration-[900ms] group-hover:scale-110"><Img src={it.image} alt={it.title} sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 400px" /></div>
                  <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/2 z-10 w-1/3 -skew-x-12 bg-white/25 opacity-0 blur-md transition-all duration-[900ms] group-hover:left-[130%] group-hover:opacity-100" />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="absolute inset-x-5 bottom-4 flex translate-y-3 items-end justify-between text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <div><p className="text-[11px] font-bold uppercase tracking-widest text-lime">{it.category}</p><p className="font-display text-xl font-semibold">{it.title}</p></div>
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-lime text-forest-900"><Expand className="h-4 w-4" /></span>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {sel !== null && list[sel] && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[150] flex items-center justify-center bg-forest-950/95 p-4 backdrop-blur-md" onClick={() => setSel(null)} role="dialog" aria-modal="true">
            <button aria-label="Close" onClick={() => setSel(null)} className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"><X className="h-5 w-5" /></button>
            <button aria-label="Previous" onClick={(e) => { e.stopPropagation(); move(-1); }} className="absolute left-3 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-lime hover:text-forest-900 sm:left-8"><ChevronLeft className="h-6 w-6" /></button>
            <button aria-label="Next" onClick={(e) => { e.stopPropagation(); move(1); }} className="absolute right-3 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-lime hover:text-forest-900 sm:right-8"><ChevronRight className="h-6 w-6" /></button>
            <AnimatePresence mode="wait">
              <motion.figure key={list[sel].image} initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.35 }} onClick={(e) => e.stopPropagation()} className="max-h-full w-full max-w-5xl">
                <Image src={list[sel].image} alt={list[sel].title} width={1600} height={1067} quality={90} className="max-h-[78vh] w-full rounded-3xl object-contain" />
                <figcaption className="mt-4 text-center text-white"><span className="text-xs font-bold uppercase tracking-widest text-lime">{list[sel].category}</span><p className="font-display text-2xl">{list[sel].title}</p></figcaption>
              </motion.figure>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
