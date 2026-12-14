import Link from "next/link";
import { Users, Timer } from "lucide-react";
import { content, formatINR } from "@/data/data";
import { Img } from "@/components/ui/Img";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Heading";
import { Progress } from "@/components/ui/Progress";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

const c = content.campaigns;

export default function Campaigns({ limit }: { limit?: number }) {
  const items = limit ? c.items.slice(0, limit) : c.items;
  return (
    <section className="section-y bg-sky-nature">
      <div className="container-x">
        <SectionHeading eyebrow={c.eyebrow} title={c.title} highlight={c.highlight} description={c.description} />
        <Stagger className="mt-14 grid gap-7 lg:grid-cols-2" stagger={0.12}>
          {items.map((it) => {
            const pct = (it.raised / it.goal) * 100;
            return (
              <StaggerItem key={it.title} className="group flex flex-col overflow-hidden rounded-[2rem] bg-white shadow-soft ring-1 ring-forest-900/5 transition-shadow duration-500 hover:shadow-lift sm:flex-row">
                <div className="relative aspect-[4/3] shrink-0 overflow-hidden sm:aspect-auto sm:w-[42%]">
                  <div className="absolute inset-0 transition-transform duration-[900ms] group-hover:scale-110"><Img src={it.image} alt={it.title} sizes="(max-width:640px) 100vw, 300px" /></div>
                  <span className="absolute left-4 top-4 grid h-12 w-12 place-items-center rounded-2xl bg-lime text-forest-900"><Icon name={it.icon} className="h-6 w-6" /></span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="text-2xl font-semibold leading-tight text-forest-900">{it.title}</h3>
                  <p className="mt-2 text-[15px] text-ink/65">{it.text}</p>
                  <div className="mt-auto pt-6">
                    <div className="mb-2 flex items-baseline justify-between text-sm"><span><strong className="text-forest-900">{formatINR(it.raised)}</strong> <span className="text-ink/55">{c.labels.raised}</span></span><span className="font-bold text-forest-500">{Math.round(pct)}%</span></div>
                    <Progress value={pct} />
                    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-ink/55">
                      <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" />{it.supporters.toLocaleString("en-IN")} {c.labels.supporters}</span>
                      <span className="flex items-center gap-1"><Timer className="h-3.5 w-3.5" />{it.daysLeft} {c.labels.daysLeft}</span>
                    </div>
                    <div className="mt-5"><Button href="/donate" variant="dark">{c.labels.join}</Button></div>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
