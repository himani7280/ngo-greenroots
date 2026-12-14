"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, Home } from "lucide-react";
import { Img } from "@/components/ui/Img";
import type { HeroData } from "@/data/data";

export default function PageHero({ hero, title, subtitle, image }: { hero: HeroData; title?: string; subtitle?: string; image?: string }) {
  const t = title ?? hero.title;
  const sub = subtitle ?? hero.subtitle;
  const words = t.split(" ");
  return (
    <section className="relative isolate overflow-hidden bg-forest-900 pb-14 pt-32 text-white sm:pb-16 sm:pt-36 md:pb-20 md:pt-40 lg:pt-44">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 animate-kenburns"><Img src={image ?? hero.image} alt="" sizes="100vw" priority /></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/25" />
      </div>

      <div className="container-x">
        <motion.nav aria-label="Breadcrumb" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="glass inline-flex flex-wrap items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium">
          <Link href="/" className="flex items-center gap-1.5 hover:text-lime"><Home className="h-3.5 w-3.5" />Home</Link>
          {hero.parent && (<><ChevronRight className="h-3.5 w-3.5 opacity-60" /><Link href={hero.parent.href} className="hover:text-lime">{hero.parent.label}</Link></>)}
          <ChevronRight className="h-3.5 w-3.5 opacity-60" />
          <span className="max-w-[200px] truncate text-lime sm:max-w-md">{t}</span>
        </motion.nav>

        <h1 className="mt-7 max-w-4xl text-[clamp(2.4rem,6.4vw,5.2rem)] font-semibold leading-[1.02] [text-shadow:0_2px_24px_rgba(0,0,0,.5)]" aria-label={t}>
          {words.map((w, i) => (
            <span key={i} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
              <motion.span className="inline-block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.2 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}>{w}</motion.span>
            </span>
          ))}
        </h1>
        {sub && (
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8 }} className="mt-5 max-w-xl text-lg text-white/80">
            {sub}
          </motion.p>
        )}
      </div>

      <svg className="absolute inset-x-0 -bottom-px h-14 w-full text-cream sm:h-20" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
        <path fill="currentColor" d="M0 80V40C240 0 480 0 720 28s480 40 720 0v52z" />
      </svg>
    </section>
  );
}
