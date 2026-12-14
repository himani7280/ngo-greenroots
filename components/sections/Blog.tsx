"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import { useState } from "react";
import { content, formatDate } from "@/data/data";
import { Img } from "@/components/ui/Img";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";

const b = content.blog;

export default function Blog({ limit, filters = true }: { limit?: number; filters?: boolean }) {
  const [active, setActive] = useState("All");
  const base = limit ? b.items.slice(0, limit) : b.items;
  const list = active === "All" ? base : base.filter((p) => p.category === active);

  return (
    <section className="section-y bg-sky-nature">
      <div className="container-x">
        <div className="flex flex-col items-center gap-6 text-center">
          <SectionHeading eyebrow={b.eyebrow} title={b.title} highlight={b.highlight} description={b.description} />
          {limit && <Reveal><Button href="/blog" variant="dark">All stories</Button></Reveal>}
        </div>

        {filters && (
          <div className="no-scrollbar -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
            {b.categories.map((c) => (
              <button key={c} onClick={() => setActive(c)} aria-pressed={active === c}
                className={`relative whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${active === c ? "text-white" : "bg-white text-forest-900/70 ring-1 ring-forest-900/10 hover:text-forest-900"}`}>
                {active === c && <motion.span layoutId="blog-filter" className="absolute inset-0 rounded-full bg-forest-800" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                <span className="relative z-10">{c}</span>
              </button>
            ))}
          </div>
        )}

        <motion.div layout className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p, idx) => (
              <motion.article key={p.slug} layout initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.6, delay: (idx % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group overflow-hidden rounded-[2rem] bg-white shadow-soft ring-1 ring-forest-900/5 transition-shadow duration-500 hover:shadow-lift">
                <Link href={`/blog/${p.slug}`} className="block">
                  <div className="relative aspect-[16/11] overflow-hidden">
                    <div className="absolute inset-0 transition-transform duration-[900ms] group-hover:scale-110"><Img src={p.image} alt={p.title} sizes="(max-width:768px) 100vw, 400px" /></div>
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-forest-700 backdrop-blur">{p.category}</span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 text-xs text-ink/55"><time dateTime={p.date}>{formatDate(p.date)}</time><span className="h-1 w-1 rounded-full bg-ink/30" /><span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{p.readTime}</span></div>
                    <h3 className="mt-3 text-[1.45rem] font-semibold leading-tight text-forest-900 transition-colors group-hover:text-forest-500">{p.title}</h3>
                    <p className="mt-2 line-clamp-2 text-[15px] text-ink/65">{p.excerpt}</p>
                    <div className="mt-5 flex items-center justify-between border-t border-forest-900/10 pt-4">
                      <span className="flex items-center gap-2.5 text-sm font-semibold text-forest-900"><span className="relative h-8 w-8 overflow-hidden rounded-full"><Img src={p.authorImage} alt="" sizes="32px" className="object-top" /></span>{p.author}</span>
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-mint text-forest-700 transition-all duration-300 group-hover:rotate-45 group-hover:bg-lime"><ArrowUpRight className="h-4 w-4" /></span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
