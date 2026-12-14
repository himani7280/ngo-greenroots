"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { chrome } from "@/data/data";
import { Social } from "./Social";

const f = chrome.footer;

const ring = ["/img/forest-mist.webp", "/img/waterfall.webp", "/img/kingfisher.webp", "/img/elephant.webp", "/img/turtle.webp", "/img/leopard.webp", "/img/lone-tree.webp"];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      {/* Earth */}
      <div className="grain relative overflow-hidden bg-[#0f2c1b] text-white">
        <Image src="/img/big-tree.webp" alt="" fill sizes="100vw" quality={85} className="object-cover object-[50%_30%]" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-forest-900/75 via-forest-900/80 to-[#0a2316]/94" />
        <div aria-hidden className="ring3d ring3d-bg pointer-events-none absolute inset-x-0 top-1/2 z-[1] -translate-y-1/2 opacity-55">
          <div className="ring3d-track">
            {ring.map((src, i) => (
              <div key={src} className={`ring3d-card overflow-hidden border-[3px] border-white/70 ${i % 2 ? "rounded-[2.4rem_0.8rem_2.4rem_0.8rem]" : "rounded-[0.8rem_2.4rem_0.8rem_2.4rem]"}`} style={{ ["--a" as string]: `${(360 / ring.length) * i}deg` }}>
                <Image src={src} alt="" fill sizes="260px" quality={80} className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/50 to-transparent" />
              </div>
            ))}
          </div>
        </div>
        <div className="container-x relative z-10 grid gap-12 py-12 sm:py-14 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-3">
              <Image src="/logo-footer.png" alt={chrome.brandName} width={900} height={242} className="h-14 w-auto transition-transform duration-500 hover:scale-105" />
            </Link>
            <p className="mt-5 max-w-sm text-white/70">{f.description}</p>
            <div className="mt-6 flex gap-2.5">{f.socials.map((s) => <Social key={s.platform} {...s} />)}</div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            {f.columns.map((col) => (
              <div key={col.title}>
                <h4 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-lime">{col.title}</h4>
                <ul className="mt-5 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.href}><Link href={l.href} className="group inline-flex items-center gap-1.5 text-white/75 transition-colors hover:text-white"><span className="h-px w-0 bg-lime transition-all duration-300 group-hover:w-3" />{l.label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-lime">{f.contactTitle}</h4>
            <ul className="mt-5 space-y-4 text-white/75">
              <li className="flex gap-3"><MapPin className="mt-1 h-4 w-4 shrink-0 text-lime" /><span>{f.addressLines.join(" ")}</span></li>
              <li><a href={f.phoneHref} className="flex gap-3 hover:text-white"><Phone className="mt-1 h-4 w-4 shrink-0 text-lime" />{f.phone}</a></li>
              <li><a href={f.emailHref} className="flex gap-3 hover:text-white"><Mail className="mt-1 h-4 w-4 shrink-0 text-lime" />{f.email}</a></li>
            </ul>
          </div>
        </div>

        <div className="relative z-10 border-t border-white/10 bg-black/15">
          <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-center text-[13px] text-white/60 md:flex-row md:flex-wrap md:text-left lg:flex-nowrap">
            <p>{f.copyright} {f.poweredBy.label}{" "}<a href={f.poweredBy.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-white/80 underline-offset-4 transition hover:text-lime hover:underline">{f.poweredBy.name}</a></p>
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1">
              {f.legalLinks.map((l) => <li key={l.href}><Link href={l.href} className="hover:text-lime">{l.label}</Link></li>)}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
