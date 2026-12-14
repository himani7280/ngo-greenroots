"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, TreePine } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { content } from "@/data/data";
import { Img } from "@/components/ui/Img";
import { Button } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";

const h = content.homeHero;
const slides = h.slides;
const INTERVAL = 6500;
// each slide reveals with a different organic mask
// 10 masks
const masks = ["circle(0% at 12% 88%)", "circle(0% at 88% 20%)", "inset(0 100% 0 0)", "circle(0% at 50% 100%)", "inset(100% 0 0 0)", "inset(0 0 0 100%)", "circle(0% at 0% 0%)", "circle(0% at 100% 100%)", "circle(0% at 30% 0%)", "circle(0% at 70% 100%)"];
const full = ["circle(150% at 12% 88%)", "circle(150% at 88% 20%)", "inset(0 0% 0 0)", "circle(150% at 50% 100%)", "inset(0% 0 0 0)", "inset(0 0 0 0%)", "circle(150% at 0% 0%)", "circle(150% at 100% 100%)", "circle(150% at 30% 0%)", "circle(150% at 70% 100%)"];
const ease = [0.22, 1, 0.36, 1] as const;

export default function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const [cur, setCur] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const go = (n: number) => { setCur((c) => { if (n !== c) setPrev(c); return n; }); };
  useEffect(() => { const t = setTimeout(() => go((cur + 1) % slides.length), INTERVAL); return () => clearTimeout(t); }, [cur]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="grain relative isolate flex min-h-[560px] items-center overflow-hidden bg-forest-950 pb-44 pt-32 text-white sm:min-h-[640px] sm:pb-48 md:min-h-[78svh] lg:min-h-[max(100svh,700px)] lg:pb-44 lg:pt-32">
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-10">
        {prev !== null && <div key={`p${prev}`} className="absolute inset-0 animate-kenburns"><Img src={slides[prev].image} alt="" sizes="100vw" /></div>}
        <motion.div key={`c${cur}`} initial={{ clipPath: masks[cur % masks.length] }} animate={{ clipPath: full[cur % full.length] }} transition={{ duration: 1.6, ease: [0.76, 0, 0.24, 1] }} onAnimationComplete={() => setPrev(null)} className="absolute inset-0">
          <div className="absolute inset-0 animate-kenburns"><Img src={slides[cur].image} alt="" sizes="100vw" priority={cur === 0} /></div>
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/10 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
      </motion.div>

      <motion.div style={{ opacity: fade }} className="container-x grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.span initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-lime">
            <TreePine className="h-3.5 w-3.5" />{h.eyebrow}
          </motion.span>

          <h1 className="mt-7 text-[clamp(2.6rem,min(7vw,10.5vh),6.2rem)] font-semibold leading-[0.98] [text-shadow:0_2px_24px_rgba(0,0,0,.45)]">
            {h.titleLines.map((line, li) => (
              <span key={li} className="block overflow-hidden pb-[0.08em]">
                <motion.span className="block" initial={{ y: "112%" }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.35 + li * 0.14, ease }}>
                  {line.split(" ").map((w, wi) => (
                    w.replace(/[^a-z]/gi, "") === h.highlight
                      ? <em key={wi} className="hl hl-dark mr-[0.22em]">{w}</em>
                      : <span key={wi} className="mr-[0.22em] inline-block">{w}</span>
                  ))}
                </motion.span>
              </span>
            ))}
          </h1>


          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.8 }} className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Button href={h.primaryCta.href} variant="lime" className="w-full justify-between sm:w-auto">{h.primaryCta.label}</Button>
            <Button href={h.secondaryCta.href} variant="outline" className="w-full justify-between sm:w-auto">{h.secondaryCta.label}</Button>
          </motion.div>
        </div>

        <ArchVisual />
      </motion.div>

      <div className="container-x absolute inset-x-0 bottom-[8.5rem] z-10 sm:bottom-36">
        <div className="flex max-w-sm items-end gap-2">
          {slides.map((sl, i) => (
            <button key={sl.image} onClick={() => go(i)} aria-label={sl.caption} className="group flex-1 text-left">
              <span className={`mb-1.5 block truncate text-[10px] font-bold uppercase tracking-widest transition-opacity ${i === cur ? "text-lime opacity-100" : "opacity-0"}`}>{sl.caption}</span>
              <span className="block h-1 overflow-hidden rounded-full bg-white/25">
                {i === cur && <motion.span key={cur} className="block h-full bg-lime" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: INTERVAL / 1000, ease: "linear" }} />}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Stats bar */}
      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: 0.9 }} className="container-x absolute inset-x-0 bottom-8">
        <div className="glass grid grid-cols-3 divide-x divide-white/15 rounded-3xl px-2 py-4 sm:px-6 sm:py-5 lg:max-w-3xl">
          {h.stats.map((s) => (
            <div key={s.label} className="px-2 text-center sm:px-6 sm:text-left">
              <p className="font-display text-2xl font-semibold text-lime sm:text-4xl"><CountUp value={s.value} decimals={"decimals" in s ? s.decimals : 0} suffix={s.suffix} /></p>
              <p className="mt-0.5 text-[11px] uppercase tracking-wider text-white/70 sm:text-xs">{s.label}</p>
            </div>
          ))}
        </div>
        <a href="#about" aria-label={h.scrollLabel} className="absolute bottom-3 right-5 hidden items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-white/70 hover:text-lime lg:flex sm:right-8">
          {h.scrollLabel}<span className="grid h-10 w-10 animate-bounce place-items-center rounded-full border border-white/30"><ArrowDown className="h-4 w-4" /></span>
        </a>
      </motion.div>
    </section>
  );
}

const leafPath = "M12 22V10M12 12C12 6 16 3 21 3c0 6-3.5 10-9 9ZM12 16c0-4-3-7-8-7 0 5 3 8 8 7Z";

// organic shapes the card morphs through (arch → leaf → blob → circle → seed)
const shapes = [
  "50% 50% 7% 7% / 38% 38% 5% 5%",
  "0% 72% 0% 72% / 0% 60% 0% 60%",
  "62% 38% 55% 45% / 45% 58% 42% 55%",
  "50% 50% 50% 50% / 50% 50% 50% 50%",
  "72% 0% 72% 0% / 60% 0% 60% 0%",
];

function ArchVisual() {
  const [idx, setIdx] = useState(0);
  useEffect(() => { const t = setInterval(() => setIdx((n) => (n + 1) % shapes.length), 4200); return () => clearInterval(t); }, []);
  const br = shapes[idx];
  const imgs = h.archImages;
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 16 });
  const sy = useSpring(my, { stiffness: 90, damping: 16 });
  const rotY = useTransform(sx, [-0.5, 0.5], [-9, 9]);
  const rotX = useTransform(sy, [-0.5, 0.5], [7, -7]);
  const imgX = useTransform(sx, [-0.5, 0.5], [-14, 14]);
  const imgY = useTransform(sy, [-0.5, 0.5], [-14, 14]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 1.1, ease }}
      onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5); }}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
      style={{ perspective: 1000 }}
      className="relative mx-auto hidden w-[min(400px,40vh)] lg:col-span-5 lg:block lg:justify-self-end"
    >
      {/* rotating dashed orbit */}
      <svg aria-hidden viewBox="0 0 100 100" className="absolute -inset-10 h-[calc(100%+5rem)] w-[calc(100%+5rem)] animate-spin-slow text-lime/50">
        <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.35" strokeDasharray="1.2 2.4" />
        <circle cx="50" cy="2" r="1.4" fill="#c9f26b" />
      </svg>

      {/* back layers */}
      <motion.div aria-hidden animate={{ rotate: [5, 8, 5], y: [0, -8, 0], borderRadius: br }} transition={{ rotate: { duration: 7, repeat: Infinity, ease: "easeInOut" }, y: { duration: 7, repeat: Infinity, ease: "easeInOut" }, borderRadius: { duration: 1.6, ease: [0.76, 0, 0.24, 1], delay: 0.15 } }} className="absolute inset-0 translate-x-5 translate-y-3 border-2 border-lime/60" />
      <motion.div aria-hidden animate={{ rotate: [-5, -8, -5], borderRadius: br }} transition={{ rotate: { duration: 8, repeat: Infinity, ease: "easeInOut" }, borderRadius: { duration: 1.6, ease: [0.76, 0, 0.24, 1], delay: 0.3 } }} className="glass absolute inset-0 -translate-x-4 translate-y-5" />

      {/* main arch */}
      <motion.div style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }} className="relative">
        <motion.div animate={{ borderRadius: br }} transition={{ duration: 1.6, ease: [0.76, 0, 0.24, 1] }} className="relative aspect-[3/4] overflow-hidden border-[7px] border-white/90 shadow-[0_40px_80px_-20px_rgba(0,0,0,.55)]">
          <motion.div style={{ x: imgX, y: imgY, scale: 1.18 }} className="absolute inset-0">
            <AnimatePresence initial={false}>
              <motion.div key={idx} initial={{ opacity: 0, scale: 1.25 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0">
                <Img src={imgs[idx % imgs.length]} alt="" sizes="420px" priority={idx === 0} />
              </motion.div>
            </AnimatePresence>
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950/35 via-transparent to-white/10" />
          <motion.span aria-hidden className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent" animate={{ left: ["-50%", "150%"] }} transition={{ duration: 3.4, repeat: Infinity, repeatDelay: 3.5, ease: "easeInOut" }} />
        </motion.div>

        {/* floating card */}
        <motion.div style={{ translateZ: 60 }} animate={{ y: [0, -12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="absolute -left-16 top-[56%] w-64 rounded-2xl bg-white p-3 text-forest-900 shadow-lift">
          <div className="flex items-center gap-3">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl"><Img src={h.floatingCard.image} alt="" sizes="60px" /></div>
            <div>
              <p className="text-sm font-bold leading-tight">{h.floatingCard.title}</p>
              <p className="mt-1 text-xs leading-snug text-ink/65">{h.floatingCard.text}</p>
            </div>
          </div>
        </motion.div>

        {/* live tracking chip */}
        <motion.div style={{ translateZ: 80 }} animate={{ y: [0, 10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }} className="glass absolute -right-8 bottom-14 flex items-center gap-2.5 rounded-full px-4 py-2.5 text-xs font-bold text-white">
          <span className="relative flex h-2.5 w-2.5"><span className="absolute inset-0 animate-pulse-ring rounded-full bg-lime" /><span className="relative h-2.5 w-2.5 rounded-full bg-lime" /></span>
          Live GPS tracking
        </motion.div>

        {/* rotating badge */}
        <motion.div style={{ translateZ: 90 }} className="absolute -right-6 -top-6 grid h-32 w-32 place-items-center rounded-full bg-forest-900 shadow-lift">
          <svg viewBox="0 0 120 120" className="absolute inset-0 animate-spin-slow" aria-hidden>
            <defs><path id="badge" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
            <text fill="#c9f26b" fontSize="10.5" fontWeight="700" letterSpacing="2"><textPath href="#badge" textLength="285" lengthAdjust="spacing">{h.badgeText}</textPath></text>
          </svg>
          <TreePine className="relative h-9 w-9 text-lime" strokeWidth={1.5} />
        </motion.div>
      </motion.div>

      {/* drifting leaves */}
      {[0, 1, 2].map((i) => (
        <motion.svg key={i} aria-hidden viewBox="0 0 24 24" fill="currentColor" className="absolute text-lime/80" style={{ left: `${-6 + i * 46}%`, top: `${-4 + i * 8}%`, width: 22 + i * 6, height: 22 + i * 6 }}
          animate={{ y: [0, 40, 0], x: [0, i % 2 ? -20 : 20, 0], rotate: [0, 120, 0], opacity: [0.9, 0.4, 0.9] }} transition={{ duration: 6 + i * 2, repeat: Infinity, ease: "easeInOut", delay: i * 0.7 }}>
          <path d={leafPath} />
        </motion.svg>
      ))}
    </motion.div>
  );
}
