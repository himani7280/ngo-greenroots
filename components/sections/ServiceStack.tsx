"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Img } from "@/components/ui/Img";
import { Icon } from "@/components/ui/Icon";

type Item = { slug: string; title: string; short: string; image: string; icon: string };

// a different way of opening for every card
const entries = [
  { initial: { y: 90, opacity: 0 }, animate: { y: 0, opacity: 1 } },
  { initial: { x: -90, rotate: -5, opacity: 0 }, animate: { x: 0, rotate: 0, opacity: 1 } },
  { initial: { clipPath: "circle(0% at 100% 100%)" }, animate: { clipPath: "circle(150% at 100% 100%)" } },
  { initial: { x: 90, rotate: 5, opacity: 0 }, animate: { x: 0, rotate: 0, opacity: 1 } },
  { initial: { scale: 0.78, opacity: 0 }, animate: { scale: 1, opacity: 1 } },
  { initial: { rotateX: 35, y: 60, opacity: 0 }, animate: { rotateX: 0, y: 0, opacity: 1 } },
];

function StackCard({ item, i, n, progress, readMore }: { item: Item; i: number; n: number; progress: MotionValue<number>; readMore: string }) {
  const covered = n - 1 - i;
  const scale = useTransform(progress, [i / n, 1], [1, 1 - covered * 0.05]);
  const dim = useTransform(progress, [i / n, 1], [0, Math.min(covered * 0.18, 0.5)]);
  const e = entries[i % entries.length];
  return (
    <motion.div style={{ scale, top: `${5.2 + i * 0.9}rem`, transformOrigin: "top center" }} className="sticky mb-6 last:mb-0">
      <motion.div
        initial={e.initial}
        whileInView={e.animate}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={{ perspective: 900 }}
      >
        <Link href={`/service/${item.slug}`} className="group relative block h-[27rem] overflow-hidden rounded-[2rem] bg-forest-900 text-white shadow-lift sm:h-[30rem]">
          <div className="absolute inset-0 transition-transform duration-[900ms] ease-out group-hover:scale-110"><Img src={item.image} alt={item.title} sizes="(max-width:1024px) 100vw, 50vw" /></div>
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/45 to-transparent" />
          <motion.div style={{ opacity: dim }} className="absolute inset-0 bg-forest-950" />
          <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
            <div className="flex items-start justify-between">
              <span className="glass grid h-12 w-12 place-items-center rounded-2xl text-lime"><Icon name={item.icon} className="h-6 w-6" /></span>
              <span className="font-display text-5xl font-semibold text-white/25">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <div>
              <h3 className="text-2xl font-semibold leading-tight sm:text-3xl">{item.title}</h3>
              <p className="mt-2 max-w-md text-sm text-white/80">{item.short}</p>
              <span className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-lime">{readMore}<ArrowUpRight className="h-4 w-4" /></span>
            </div>
          </div>
        </Link>
      </motion.div>
    </motion.div>
  );
}

export function ServiceStack({ items, readMore }: { items: Item[]; readMore: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <div ref={ref} className="mt-10 lg:hidden">
      {items.map((it, i) => (
        <StackCard key={it.slug} item={it} i={i} n={items.length} progress={scrollYProgress} readMore={readMore} />
      ))}
    </div>
  );
}
