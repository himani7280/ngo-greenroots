import { content } from "@/data/data";
import { Img } from "@/components/ui/Img";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Heading";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

const w = content.whyChooseUs;

export default function WhyChooseUs() {
  return (
    <section className="section-y">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-12"><SectionHeading eyebrow={w.eyebrow} title={w.title} highlight={w.highlight} description={w.description} /></div>
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal delay={0.1} className="relative mt-10">
              <div className="arch relative mx-auto aspect-[4/4.4] max-w-[22rem] overflow-hidden shadow-lift sm:max-w-md lg:max-w-none"><Img src={w.image} alt="Sunlight through a giant tree" sizes="(max-width:1024px) 90vw, 480px" /></div>
              <div className="absolute -bottom-6 -right-2 hidden w-44 overflow-hidden rounded-3xl border-8 border-cream shadow-lift sm:block"><div className="relative aspect-square"><Img src={w.imageSecondary} alt="" sizes="180px" /></div></div>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-7 lg:pt-6">
          <Stagger className="grid gap-5 sm:grid-cols-2" stagger={0.09}>
            {w.items.map((it, i) => (
              <StaggerItem key={it.title} className="group overflow-hidden rounded-[1.75rem] bg-white shadow-soft ring-1 ring-forest-900/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-lift">
                <div className="relative h-44 overflow-hidden"><div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"><Img src={it.image} alt="" sizes="320px" /></div><div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 to-transparent" /><span className="absolute bottom-3 left-4 grid h-11 w-11 place-items-center rounded-2xl bg-lime text-forest-900"><Icon name={it.icon} className="h-5 w-5" /></span><span className="absolute right-4 top-3 font-display text-3xl font-bold text-white/70">{String(i + 1).padStart(2, "0")}</span></div>
                <div className="p-5"><h3 className="font-sans text-lg font-bold text-forest-900">{it.title}</h3><p className="mt-1.5 text-[15px] leading-relaxed text-ink/65">{it.text}</p></div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-8 grid grid-cols-3 gap-3 rounded-[1.75rem] bg-forest-900 p-6 text-white sm:p-8">
            {w.counters.map((c) => (
              <div key={c.label} className="text-center">
                <p className="font-display text-3xl font-semibold text-lime sm:text-5xl"><CountUp value={c.value} suffix={c.suffix} /></p>
                <p className="mt-1 text-xs text-white/70 sm:text-sm">{c.label}</p>
              </div>
            ))}
          </Reveal>
          <Reveal className="mt-8"><Button href={w.cta.href} variant="dark">{w.cta.label}</Button></Reveal>
        </div>
      </div>
    </section>
  );
}
