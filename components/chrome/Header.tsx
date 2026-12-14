"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Mail, Menu, Phone, Plus, X } from "lucide-react";
import { useEffect, useState } from "react";
import { chrome } from "@/data/data";
import { Button } from "@/components/ui/Button";
import { Img } from "@/components/ui/Img";
import { LeafDeco } from "@/components/ui/LeafDeco";
import { Social } from "./Social";

const { header, announcement } = chrome;
const items = header.navigation.items;

const isActive = (paths: string[], pathname: string) =>
  paths.some((p) => (p === "/" ? pathname === "/" : pathname === p || pathname.startsWith(p + "/")));

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const [mobileSub, setMobileSub] = useState<string | null>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => { setOpen(false); setHover(null); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      {/* Announcement + contact strip */}
      <div className="relative z-40 bg-forest-950 text-[13px] text-white/80">
        <div className="container-x flex h-10 items-center justify-between gap-3">
          <p className="hidden items-center gap-3 lg:flex">
            <a href={header.phoneHref} className="flex items-center gap-1.5 hover:text-lime"><Phone className="h-3.5 w-3.5" />{header.phone}</a>
            <span className="h-3 w-px bg-white/20" />
            <a href={header.emailHref} className="flex items-center gap-1.5 hover:text-lime"><Mail className="h-3.5 w-3.5" />{header.email}</a>
          </p>
          <p className="mx-auto flex min-w-0 items-center gap-2 text-[12px] sm:text-[13px] lg:mx-0">
            <span className="relative flex h-2 w-2"><span className="absolute inset-0 animate-pulse-ring rounded-full bg-lime" /><span className="relative h-2 w-2 rounded-full bg-lime" /></span>
            <span className="min-w-0 truncate">{announcement.text}</span>
            <Link href={announcement.href} className="shrink-0 font-bold text-lime underline-offset-4 hover:underline">{announcement.cta} →</Link>
          </p>
          <p className="hidden shrink-0 text-lime/90 xl:block">{header.tagline}</p>
        </div>
      </div>

      {/* Floating nav */}
      <header
        className={`fixed inset-x-0 z-50 transition-all duration-500 ${scrolled ? "top-2" : "top-[54px]"}`}
        onMouseLeave={() => setHover(null)}
      >
        <div className="container-x">
          <nav
            className={`relative flex items-center justify-between rounded-full py-2 pl-3 pr-2 transition-all duration-500 sm:pl-4 ${
              scrolled ? "bg-white/90 shadow-lift backdrop-blur-xl" : "bg-white/95 shadow-soft backdrop-blur-md"
            }`}
            aria-label="Main"
          >
            <Link href="/" className="flex items-center gap-2.5" aria-label={chrome.brandName}>
              <Image src="/logo-full.png" alt={chrome.brandName} width={900} height={242} priority className="h-9 w-auto lg:h-10 xl:h-12 transition-transform duration-500 hover:scale-105" />
            </Link>

            <ul className="hidden min-w-0 items-center gap-0 lg:flex xl:gap-0.5">
              {items.map((it) => {
                const active = isActive(it.activePaths, pathname);
                const has = it.children.length > 0;
                return (
                  <li key={it.key} onMouseEnter={() => setHover(has ? it.key : null)} className="relative">
                    <Link
                      href={it.href}
                      className={`relative flex items-center gap-1 rounded-full whitespace-nowrap px-2.5 py-2.5 text-[13px] font-semibold transition-colors xl:px-4 xl:text-sm ${
                        active ? "text-forest-900" : "text-forest-900/65 hover:text-forest-900"
                      }`}
                    >
                      {(active || hover === it.key) && (
                        <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-mint" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                      )}
                      {it.label}
                      {has && <ChevronDown className={`h-3.5 w-3.5 transition-transform ${hover === it.key ? "rotate-180" : ""}`} />}
                    </Link>

                    <AnimatePresence>
                      {has && hover === it.key && (
                        <motion.div
                          initial={{ opacity: 0, y: 12, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.98 }}
                          transition={{ duration: 0.22 }}
                          className="absolute left-1/2 top-full w-[420px] -translate-x-1/2 pt-4"
                        >
                          <div className="grid grid-cols-1 gap-1 rounded-3xl border border-forest-900/5 bg-white p-3 shadow-lift">
                            {it.children.map((c) => (
                              <Link key={c.href} href={c.href} className="group flex items-center gap-3 rounded-2xl px-4 py-3 transition-colors hover:bg-mint">
                                <span className="h-2 w-2 shrink-0 rounded-full bg-leaf transition-transform group-hover:scale-150" />
                                <span>
                                  <span className="block text-sm font-bold text-forest-900">{c.label}</span>
                                  <span className="block text-xs text-ink/55">{c.text}</span>
                                </span>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2">
              <div className="hidden sm:block">
                <Button href={header.navigation.consultationButton.href} variant="dark" className="!py-1.5">
                  {header.navigation.consultationButton.label}
                </Button>
              </div>
              <button
                onClick={() => setOpen(true)} aria-label={header.navigation.openMenuLabel}
                className="grid h-11 w-11 place-items-center rounded-full bg-forest-800 text-white lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
          <motion.button
            type="button" aria-label={header.navigation.closeMenuLabel} onClick={() => setOpen(false)}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[69] cursor-default bg-black/55 backdrop-blur-[2px] lg:hidden"
          />
          <motion.aside
            initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="bg-nature-dark grain fixed inset-y-0 left-0 z-[70] w-[86%] max-w-[360px] overflow-y-auto text-white shadow-2xl lg:hidden"
          >
            <div aria-hidden className="bg-leaves pointer-events-none absolute inset-0" />
            <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(255,224,138,.35),transparent_65%)]" />
            <LeafDeco className="-left-6 bottom-72 h-40 w-40 animate-drift" tone="text-leaf/15" />
            <LeafDeco className="-right-8 top-72 h-36 w-36" tone="text-lime/10" />

            <div className="relative flex min-h-full flex-col px-5 py-5">
              <div className="flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2.5">
                  <span className="rounded-2xl bg-white/95 px-3 py-1.5"><Image src="/logo-full.png" alt={chrome.brandName} width={900} height={242} className="h-9 w-auto" /></span>
                </Link>
                <button onClick={() => setOpen(false)} aria-label={header.navigation.closeMenuLabel} className="grid h-11 w-11 place-items-center rounded-full bg-lime text-forest-900 transition-transform active:scale-90">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <ul className="mt-6 flex-1">
                {items.map((it, i) => {
                  const act = isActive(it.activePaths, pathname);
                  const exp = mobileSub === it.key;
                  return (
                    <motion.li key={it.key} initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="border-b border-white/10">
                      <div className="flex items-center gap-4">
                        <span className="w-6 font-display text-sm italic text-lime/60">{String(i + 1).padStart(2, "0")}</span>
                        <Link href={it.href} className={`flex-1 py-3 font-display text-[1.6rem] leading-none transition-colors ${act ? "text-lime" : "text-white hover:text-lime"}`}>
                          {it.label}{act && <span className="ml-2 inline-block h-2 w-2 rounded-full bg-lime align-middle" />}
                        </Link>
                        {it.children.length > 0 && (
                          <button onClick={() => setMobileSub(exp ? null : it.key)} aria-expanded={exp} aria-label={`Toggle ${it.label}`} className={`grid h-10 w-10 place-items-center rounded-full transition-all duration-300 ${exp ? "rotate-45 bg-lime text-forest-900" : "bg-white/10 text-white"}`}>
                            <Plus className="h-5 w-5" />
                          </button>
                        )}
                      </div>
                      <AnimatePresence initial={false}>
                        {exp && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                            <div className="flex flex-wrap gap-2 pb-4 pl-10">
                              {it.children.map((c) => (
                                <Link key={c.href} href={c.href} className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur transition hover:border-lime hover:bg-lime hover:text-forest-900">{c.label}</Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.li>
                  );
                })}
              </ul>

              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.7 }} className="relative mt-8 overflow-hidden rounded-[1.75rem]">
                <Img src="/img/forest-sun.webp" alt="" sizes="420px" />
                <div className="absolute inset-0 bg-gradient-to-r from-forest-950/90 via-forest-900/70 to-forest-900/30" />
                <div className="relative p-6">
                  <p className="font-display text-2xl font-semibold leading-tight">Plant a tree for ₹150</p>
                  <p className="mb-4 mt-1 text-sm text-white/75">Get its GPS pin and follow it grow.</p>
                  <Button href="/donate" variant="lime">Donate now</Button>
                </div>
              </motion.div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pb-4">
                <div className="space-y-1 text-sm text-white/70">
                  <a href={header.phoneHref} className="flex items-center gap-2 hover:text-lime"><Phone className="h-4 w-4 text-lime" />{header.phone}</a>
                  <a href={header.emailHref} className="flex items-center gap-2 hover:text-lime"><Mail className="h-4 w-4 text-lime" />{header.email}</a>
                </div>
                <div className="flex gap-2">{header.socials.map((x) => <Social key={x.platform} {...x} className="!h-9 !w-9" />)}</div>
              </div>
            </div>
          </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
