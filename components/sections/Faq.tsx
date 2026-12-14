"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { content } from "@/data/data";
import { Img } from "@/components/ui/Img";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";

const f = content.faq;

export default function Faq() {
  const [group, setGroup] = useState(0);
  const [open, setOpen] = useState<number | null>(0);
  const g = f.groups[group];

  return (
    <section className="section-y">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-12"><SectionHeading eyebrow={f.eyebrow} title={f.title} highlight={f.highlight} description={f.description} /></div>
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal delay={0.1} className="relative mt-10 overflow-hidden rounded-[2rem]">
              <div className="relative aspect-[16/10] sm:aspect-[5/4]"><Img src={f.image} alt="" sizes="(max-width:1024px) 90vw, 480px" /><div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 to-transparent" /></div>
              <div className="absolute inset-x-0 bottom-0 p-6 text-white"><p className="font-display text-2xl font-semibold">{f.contactCta.title}</p><p className="mb-4 mt-1 text-sm text-white/75">{f.contactCta.text}</p><Button href={f.contactCta.href} variant="lime">{f.contactCta.button}</Button></div>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            {f.groups.map((x, i) => (
              <button key={x.name} onClick={() => { setGroup(i); setOpen(0); }} aria-pressed={group === i}
                className={`relative whitespace-nowrap rounded-full px-6 py-3 text-sm font-bold transition-colors ${group === i ? "text-white" : "bg-mint text-forest-700 hover:bg-lime/60"}`}>
                {group === i && <motion.span layoutId="faq-tab" className="absolute inset-0 rounded-full bg-forest-800" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                <span className="relative z-10">{x.name}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.ul key={g.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4 }} className="mt-8 space-y-4">
              {g.items.map((it, i) => {
                const isOpen = open === i;
                return (
                  <li key={it.q} className={`overflow-hidden rounded-3xl border transition-colors duration-300 ${isOpen ? "border-transparent bg-forest-900 text-white shadow-lift" : "border-forest-900/10 bg-white"}`}>
                    <button onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-6 p-6 text-left">
                      <span className="font-display text-xl font-medium sm:text-2xl">{it.q}</span>
                      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full transition-all duration-300 ${isOpen ? "rotate-[135deg] bg-lime text-forest-900" : "bg-mint text-forest-700"}`}><Plus className="h-5 w-5" /></span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
                          <p className="px-6 pb-6 pr-16 leading-relaxed text-white/75">{it.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
