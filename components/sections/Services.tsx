import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { content } from "@/data/data";
import { Img } from "@/components/ui/Img";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Heading";
import { ServiceStack } from "./ServiceStack";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

const s = content.services;

export default function Services({ limit }: { limit?: number }) {
  const items = limit ? s.items.slice(0, limit) : s.items;
  return (
    <section className="section-y">
      <div className="container-x">
        <div className="flex flex-col items-center gap-6 text-center">
          <SectionHeading eyebrow={s.eyebrow} title={s.title} highlight={s.highlight} description={s.description} />
          {limit && <Reveal><Button href={s.cta.href} variant="dark">{s.cta.label}</Button></Reveal>}
        </div>

        <ServiceStack items={items} readMore={s.readMore} />

        <Stagger className="mt-14 hidden gap-6 lg:grid lg:grid-cols-4" stagger={0.08}>
          {items.map((it, i) => (
            <StaggerItem key={it.slug} className={limit && i === 0 ? "lg:col-span-2" : ""}>
              <Link href={`/service/${it.slug}`} className="group relative block h-full min-h-[22rem] overflow-hidden rounded-[2rem] bg-forest-900 text-white shadow-soft">
                <div className="absolute inset-0 transition-transform duration-[900ms] ease-out group-hover:scale-110"><Img src={it.image} alt={it.title} sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" /></div>
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/45 to-transparent transition-colors duration-500 group-hover:from-forest-900 group-hover:via-forest-900/70" />
                <div className="relative flex h-full min-h-[22rem] flex-col justify-between p-6">
                  <div className="flex items-start justify-between">
                    <span className="glass grid h-12 w-12 place-items-center rounded-2xl text-lime"><Icon name={it.icon} className="h-6 w-6" /></span>
                    <span className="grid h-10 w-10 -translate-y-2 place-items-center rounded-full bg-lime text-forest-900 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"><ArrowUpRight className="h-4 w-4" /></span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold leading-tight">{it.title}</h3>
                    <p className="mt-2 max-h-0 overflow-hidden text-sm text-white/80 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100 max-lg:max-h-24 max-lg:opacity-100">{it.short}</p>
                    <span className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-lime">{s.readMore}<span className="h-px w-6 bg-lime transition-all duration-300 group-hover:w-12" /></span>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
