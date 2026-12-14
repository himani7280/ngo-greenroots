"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Img } from "@/components/ui/Img";

type Step = { number: string; title: string; text: string; image: string };

const leafPath = "M12 22V10M12 12C12 6 16 3 21 3c0 6-3.5 10-9 9ZM12 16c0-4-3-7-8-7 0 5 3 8 8 7Z";
const tones = ["#7ccf5b", "#c9f26b", "#4fa84a", "#e8b04a", "#a6d96a"];

// a few real leaves drift down over every card as it opens
const leaves = Array.from({ length: 7 }, (_, i) => ({
  left: 6 + ((i * 14) % 84),
  size: 18 + ((i * 7) % 14),
  delay: (i % 4) * 0.18,
  dur: 2.6 + ((i * 3) % 4) * 0.3,
  sway: 26 + ((i * 11) % 30),
  spin: (i % 2 ? 1 : -1) * (140 + ((i * 13) % 140)),
  tone: tones[i % tones.length],
}));

function useIsDesktop() {
  const [d, setD] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(min-width: 1024px)");
    const on = () => setD(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return d;
}

function StepCard({ s, i, desktop }: { s: Step; i: number; desktop: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  // each card opens when ITS OWN top reaches the screen, so phone users see every fall
  const seen = useInView(ref, { once: true, amount: desktop ? 0.2 : 0.35 });
  const dir = i % 2 ? 1 : -1;
  const drop = desktop ? 520 : 300;
  const delay = desktop ? 0.3 + i * 0.28 : 0.1;
  const dur = desktop ? 2.3 : 1.9;

  return (
    <motion.li
      ref={ref}
      className={`relative ${i % 2 ? "lg:mt-14" : ""}`}
      initial={{ y: -drop, x: dir * 50, rotate: dir * 34, opacity: 0 }}
      animate={seen ? {
        y: [-drop, -drop * 0.64, -drop * 0.36, -drop * 0.13, 0],
        x: [dir * 50, -dir * 38, dir * 24, -dir * 8, 0],
        rotate: [dir * 34, -dir * 22, dir * 12, -dir * 4, 0],
        opacity: [0, 1, 1, 1, 1],
      } : undefined}
      transition={{ duration: dur, delay, ease: "easeInOut", times: [0, 0.3, 0.55, 0.8, 1] }}
      style={{ transformOrigin: "50% 0%" }}
    >
      <div className="group relative h-[26rem] overflow-hidden rounded-[2rem] shadow-soft transition-shadow duration-500 hover:shadow-lift lg:h-[30rem] lg:rounded-t-[999px]">
        <div className="absolute inset-0 transition-transform duration-[900ms] group-hover:scale-110"><Img src={s.image} alt={s.title} sizes="(max-width:1024px) 50vw, 260px" /></div>
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-900/20 to-transparent" />
        <span className="absolute left-1/2 top-5 -translate-x-1/2 rounded-full bg-lime px-3.5 py-1 text-xs font-extrabold tracking-widest text-forest-900 lg:top-8">{s.number}</span>
        <div className="absolute inset-x-0 bottom-0 p-6 text-white">
          <h3 className="text-2xl font-semibold leading-tight">{s.title}</h3>
          <p className="mt-2 max-h-0 overflow-hidden text-sm text-white/85 opacity-0 transition-all duration-500 group-hover:max-h-28 group-hover:opacity-100 max-lg:max-h-28 max-lg:opacity-100">{s.text}</p>
        </div>
      </div>

      <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-6 bottom-0 z-20 overflow-hidden">
        {seen && leaves.map((l, k) => (
          <motion.svg
            key={k}
            viewBox="0 0 24 24"
            width={l.size}
            height={l.size}
            fill={l.tone}
            className="absolute top-0"
            style={{ left: `${l.left}%` }}
            initial={{ y: -30, opacity: 0 }}
            animate={{
              y: [-30, 120, 250, 380, 520],
              x: [0, l.sway, -l.sway, l.sway * 0.6, 0],
              rotate: [0, l.spin * 0.3, l.spin * 0.6, l.spin * 0.85, l.spin],
              opacity: [0, 1, 1, 0.8, 0],
            }}
            transition={{ duration: l.dur, delay: delay + l.delay, ease: "easeInOut" }}
          >
            <path d={leafPath} stroke={l.tone} strokeWidth="1" />
          </motion.svg>
        ))}
      </div>
    </motion.li>
  );
}

export function ProcessSteps({ steps }: { steps: Step[] }) {
  const desktop = useIsDesktop();
  return (
    <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
      {steps.map((s, i) => (
        <StepCard key={s.number} s={s} i={i} desktop={desktop} />
      ))}
    </ol>
  );
}
