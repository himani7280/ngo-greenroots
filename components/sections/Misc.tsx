import Link from "next/link";
import { ArrowUpRight, Leaf } from "lucide-react";
import { content } from "@/data/data";
import { Button } from "@/components/ui/Button";
import { Hl } from "@/components/ui/Heading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

export function Sitemap() {
  return (
    <section className="section-y">
      <div className="container-x">
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
          {content.sitemap.groups.map((g) => (
            <StaggerItem key={g.title} className="rounded-[2rem] bg-white p-8 shadow-soft ring-1 ring-forest-900/5">
              <h2 className="flex items-center gap-3 font-display text-2xl font-semibold text-forest-900"><Leaf className="h-5 w-5 text-leaf" />{g.title}</h2>
              <ul className="mt-5 space-y-1">
                {g.links.map((l) => (
                  <li key={l.href}><Link href={l.href} className="group flex items-center justify-between rounded-xl px-3 py-2.5 font-semibold text-forest-900/75 transition hover:bg-mint hover:text-forest-900">{l.label}<ArrowUpRight className="h-4 w-4 opacity-0 transition group-hover:opacity-100" /></Link></li>
                ))}
              </ul>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export function ThankYou() {
  const t = content.thankYou;
  return (
    <section className="section-y">
      <div className="container-x">
        <Reveal dir="scale">
          <div className="mx-auto max-w-3xl rounded-[2.5rem] bg-white p-10 text-center shadow-lift ring-1 ring-forest-900/5 sm:p-16">
            <div className="relative mx-auto grid h-24 w-24 place-items-center">
              <span className="absolute inset-0 animate-pulse-ring rounded-full bg-lime/60" />
              <span className="relative grid h-24 w-24 place-items-center rounded-full bg-lime text-forest-900"><svg viewBox="0 0 24 24" className="h-11 w-11" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5L20 7" /></svg></span>
            </div>
            <p className="mt-8 text-xs font-bold uppercase tracking-[0.25em] text-forest-500">{t.eyebrow}</p>
            <h2 className="mt-3 text-[clamp(2rem,4.5vw,3.4rem)] font-semibold text-forest-900"><Hl text={t.title} highlight={t.highlight} /></h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-ink/65">{t.text}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-4"><Button href={t.primary.href} variant="dark">{t.primary.label}</Button><Button href={t.secondary.href} variant="outline-dark">{t.secondary.label}</Button></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
