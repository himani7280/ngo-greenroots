import Link from "next/link";
import { MapPin } from "lucide-react";
import { content, formatDate } from "@/data/data";
import { Img } from "@/components/ui/Img";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";

const e = content.events;

export default function Events({ limit }: { limit?: number }) {
  const items = limit ? e.items.slice(0, limit) : e.items;
  return (
    <section className="section-y bg-sky-nature">
      <div className="container-x">
        <div className="flex flex-col items-center gap-6 text-center">
          <SectionHeading eyebrow={e.eyebrow} title={e.title} highlight={e.highlight} description={e.description} />
          {limit && <Reveal><Button href="/events" variant="dark">All events</Button></Reveal>}
        </div>
        <div className="mt-14 space-y-5">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.05}>
              <article className="group grid items-center gap-5 rounded-[2rem] bg-white p-4 shadow-soft ring-1 ring-forest-900/5 transition-all duration-500 hover:-translate-y-1 hover:shadow-lift md:grid-cols-[auto_220px_1fr_auto] md:gap-7 md:p-5">
                <div className="flex items-center gap-4 rounded-2xl bg-forest-900 px-6 py-4 text-center text-white md:flex-col md:gap-0 md:px-7 md:py-6">
                  <p className="font-display text-5xl font-semibold leading-none text-lime">{formatDate(it.date, { day: "2-digit" })}</p>
                  <p className="text-sm font-bold uppercase tracking-[0.2em] md:mt-1">{formatDate(it.date, { month: "short" })} <span className="text-white/60 md:hidden">{formatDate(it.date, { year: "numeric" })}</span></p>
                </div>
                <div className="relative hidden aspect-[4/3] overflow-hidden rounded-2xl md:block"><div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"><Img src={it.image} alt={it.title} sizes="220px" /></div></div>
                <div>
                  <span className="rounded-full bg-mint px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-forest-600">{it.category}</span>
                  <h3 className="mt-3 text-2xl font-semibold text-forest-900">{it.title}</h3>
                  <p className="mt-1.5 text-[15px] text-ink/65">{it.text}</p>
                  <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink/60"><span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-leaf" />{it.location}</span></p>
                </div>
                <div className="md:text-right">
                  <Button href="/volunteer" variant="dark">{e.labels.register}</Button>
                  <p className="mt-2 text-xs text-ink/50">{it.seats.toLocaleString("en-IN")} {e.labels.seats}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
