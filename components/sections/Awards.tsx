import { content } from "@/data/data";
import { Img } from "@/components/ui/Img";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/Heading";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

const a = content.awards;

export default function Awards() {
  return (
    <section className="section-y">
      <div className="container-x">
        <SectionHeading eyebrow={a.eyebrow} title={a.title} description={a.description} align="center" />
        <Reveal className="mx-auto mt-12 grid max-w-3xl grid-cols-3 gap-3 rounded-[2rem] bg-forest-900 p-6 text-center text-white sm:p-8">
          {a.counters.map((c) => (
            <div key={c.label}><p className="font-display text-3xl font-semibold text-lime sm:text-5xl"><CountUp value={c.value} suffix={c.suffix} /></p><p className="mt-1 text-xs text-white/70 sm:text-sm">{c.label}</p></div>
          ))}
        </Reveal>
        <Stagger className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3" stagger={0.09}>
          {a.items.map((it) => (
            <StaggerItem key={it.title} className="group overflow-hidden rounded-[2rem] bg-white shadow-soft ring-1 ring-forest-900/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-lift">
              <div className="relative h-52 overflow-hidden"><div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"><Img src={it.image} alt="" sizes="400px" /></div><div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 to-transparent" /><span className="absolute left-5 top-5 rounded-full bg-lime px-3.5 py-1 text-xs font-extrabold text-forest-900">{it.year}</span><span className="absolute -bottom-7 right-6 grid h-14 w-14 place-items-center rounded-full bg-clay text-white ring-4 ring-white"><Icon name={it.icon} className="h-6 w-6" /></span></div>
              <div className="p-6"><p className="text-xs font-bold uppercase tracking-[0.2em] text-clay">{it.org}</p><h3 className="mt-1.5 font-sans text-xl font-bold text-forest-900">{it.title}</h3><p className="mt-1.5 text-ink/65">{it.text}</p></div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
