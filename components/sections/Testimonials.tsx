"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { content } from "@/data/data";
import { Img } from "@/components/ui/Img";
import { SectionHeading } from "@/components/ui/Heading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

const t = content.testimonials;

const Stars = ({ n, twinkle = false }: { n: number; twinkle?: boolean }) => (
  <div className="flex gap-1 text-clay" aria-label={`${n} out of 5 stars`}>{Array.from({ length: n }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" style={twinkle ? { animation: "star-twinkle 2s ease-in-out infinite", animationDelay: `${i * 0.25}s` } : undefined} />)}</div>
);

export default function Testimonials({ grid, limit }: { grid?: boolean; limit?: number }) {
  const items = limit ? t.items.slice(0, limit) : t.items;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (grid || paused) return;
    const id = setInterval(() => setI((x) => (x + 1) % items.length), 7000);
    return () => clearInterval(id);
  }, [grid, paused, items.length]);

  if (grid) {
    return (
      <section className="section-y">
        <div className="container-x">
          <SectionHeading eyebrow={t.eyebrow} title={t.title} highlight={t.highlight} align="center" />
          <Stagger className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {items.map((it, i) => (
              <StaggerItem key={it.name} className="h-full">
                <div className="tw-float h-full" style={{ animation: `tw-float ${5 + (i % 3)}s ease-in-out ${-(i * 0.9)}s infinite` }}>
                  <div className="glow-card h-full rounded-[2.1rem] p-[2.5px] shadow-soft transition-shadow duration-500 hover:shadow-lift" style={{ animationDelay: `${-(i * 1.1)}s` }}>
                    <div className="flex h-full flex-col rounded-[2rem] bg-white p-8">
                      <Quote className="h-9 w-9 fill-leaf/30 text-leaf" style={{ animation: "quote-pulse 3.2s ease-in-out infinite", animationDelay: `${-i * 0.5}s` }} />
                      <p className="mt-4 flex-1 text-[17px] leading-relaxed text-forest-900">{it.quote}</p>
                      <div className="mt-6 flex items-center gap-3 border-t border-forest-900/10 pt-5">
                        <div className="glow-card shrink-0 rounded-full p-[2.5px]" style={{ animationDuration: "3.5s" }}><div className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-white"><Img src={it.image} alt={it.name} sizes="48px" className="object-top" /></div></div>
                        <div><p className="font-bold text-forest-900">{it.name}</p><p className="text-xs text-ink/55">{it.role}</p></div>
                        <div className="ml-auto"><Stars n={it.rating} twinkle /></div>
                      </div>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    );
  }

  const cur = items[i];
  return (
    <section className="section-y relative overflow-hidden bg-gradient-to-b from-[#bfe3f2] via-[#fdeccb] to-[#a6dcd2]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div aria-hidden className="absolute -top-10 right-[8%] h-56 w-56 rounded-full bg-[radial-gradient(circle,#fff7cf_0%,#ffe08a_38%,rgba(255,224,138,0)_70%)] sm:h-80 sm:w-80" />
      <div aria-hidden className="absolute left-[5%] top-20 h-9 w-40 animate-drift rounded-full bg-white/70 blur-[2px] before:absolute before:-top-5 before:left-7 before:h-12 before:w-12 before:rounded-full before:bg-white/70 after:absolute after:-top-7 after:left-16 after:h-16 after:w-16 after:rounded-full after:bg-white/70" />
      <div aria-hidden className="absolute bottom-24 right-[10%] hidden h-7 w-32 animate-drift rounded-full bg-white/50 blur-[2px] [animation-delay:-6s] sm:block" />
      <svg aria-hidden viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-20 w-full sm:h-28">
        <path fill="#5fb8ae" fillOpacity=".55" d="M0 60c180-40 360-40 540 0s360 40 540 0 270-30 360-10v70H0z" />
        <path fill="#faf6ea" d="M0 85c200-30 380-30 580 5s400 25 560-5 200-10 300 0v35H0z" />
      </svg>

      <div className="container-x relative pb-10">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} highlight={t.highlight} align="center" />

        <div className="mx-auto mt-14 max-w-4xl sm:mt-20 lg:mt-24">
          <div className="relative rounded-[2.5rem] bg-white/75 px-6 pb-10 pt-20 text-center shadow-lift ring-1 ring-white backdrop-blur-xl sm:px-14">
            <AnimatePresence mode="wait">
              <motion.div key={cur.name} initial={{ opacity: 0, scale: 0.8, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ duration: 0.5 }}
                className="absolute -top-14 left-1/2 h-28 w-28 -translate-x-1/2 overflow-hidden rounded-full border-[6px] border-white shadow-lift">
                <Img src={cur.image} alt={cur.name} sizes="120px" className="object-top" />
              </motion.div>
            </AnimatePresence>
            <Quote className="absolute left-6 top-6 h-10 w-10 fill-sky-200 text-sky-300 sm:left-10" />
            <AnimatePresence mode="wait">
              <motion.figure key={cur.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5 }} className="flex flex-col items-center">
                <Stars n={cur.rating} />
                <blockquote className="mt-5 font-display text-[clamp(1.3rem,2.8vw,2.1rem)] font-medium leading-snug text-forest-900">“{cur.quote}”</blockquote>
                <figcaption className="mt-6"><p className="text-lg font-bold text-forest-900">{cur.name}</p><p className="text-sm text-forest-500">{cur.role}</p></figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-center gap-3">
            <button aria-label="Previous" onClick={() => setI((i - 1 + items.length) % items.length)} className="grid h-11 w-11 place-items-center rounded-full bg-white/80 text-forest-900 shadow-soft transition hover:bg-forest-800 hover:text-white"><ArrowLeft className="h-5 w-5" /></button>
            <div className="flex gap-2">
              {items.map((it, d) => (
                <button key={it.name} aria-label={`Show ${it.name}`} onClick={() => setI(d)} className={`relative h-11 w-11 overflow-hidden rounded-full border-2 transition-all duration-300 ${d === i ? "scale-110 border-white shadow-lift" : "border-transparent opacity-60 hover:opacity-100"}`}>
                  <Img src={it.image} alt="" sizes="48px" className="object-top" />
                </button>
              ))}
            </div>
            <button aria-label="Next" onClick={() => setI((i + 1) % items.length)} className="grid h-11 w-11 place-items-center rounded-full bg-forest-800 text-white shadow-soft transition hover:bg-forest-600"><ArrowRight className="h-5 w-5" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
