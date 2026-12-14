import { content } from "@/data/data";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

const p = content.partners;

const Logo = ({ it }: { it: (typeof p.items)[number] }) => (
  <div className="flex items-center gap-3 rounded-full bg-white px-6 py-4 shadow-soft ring-1 ring-forest-900/5">
    <span className="grid h-10 w-10 place-items-center rounded-full bg-mint text-forest-600"><Icon name={it.icon} className="h-5 w-5" /></span>
    <span><span className="block whitespace-nowrap text-sm font-bold text-forest-900">{it.name}</span><span className="block text-[11px] uppercase tracking-wider text-ink/50">{it.type}</span></span>
  </div>
);

export default function Partners({ marquee }: { marquee?: boolean }) {
  if (marquee) {
    const half = Math.ceil(p.items.length / 2);
    const rows = [p.items.slice(0, half), p.items.slice(half)];
    return (
      <section className="section-y overflow-hidden bg-sky-nature">
        <div className="container-x"><SectionHeading eyebrow={p.eyebrow} title={p.title} highlight={p.highlight} align="center" /></div>
        <div className="mt-14 space-y-5 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          {rows.map((row, ri) => (
            <div key={ri} className={`flex w-max gap-5 hover:[animation-play-state:paused] ${ri ? "animate-marquee-rev" : "animate-marquee"}`}>
              {[...row, ...row, ...row, ...row].map((it, i) => <Logo key={i} it={it} />)}
            </div>
          ))}
        </div>
      </section>
    );
  }
  return (
    <section className="section-y">
      <div className="container-x">
        <SectionHeading eyebrow={p.eyebrow} title={p.title} highlight={p.highlight} description={p.description} align="center" />
        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.06}>
          {p.items.map((it) => (
            <StaggerItem key={it.name} className="group rounded-[1.75rem] bg-white p-7 text-center shadow-soft ring-1 ring-forest-900/5 transition-all duration-500 hover:-translate-y-2 hover:bg-forest-900 hover:shadow-lift">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-mint text-forest-600 transition-colors group-hover:bg-lime group-hover:text-forest-900"><Icon name={it.icon} className="h-7 w-7" /></span>
              <h3 className="mt-5 font-sans text-base font-bold text-forest-900 transition-colors group-hover:text-white">{it.name}</h3>
              <p className="text-xs uppercase tracking-wider text-ink/50 transition-colors group-hover:text-lime">{it.type}</p>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-14">
          <div className="flex flex-col items-center justify-between gap-6 rounded-[2rem] bg-forest-900 p-8 text-white sm:flex-row sm:p-12">
            <div><h3 className="text-3xl font-semibold">{p.cta.title}</h3><p className="mt-2 max-w-md text-white/70">{p.cta.text}</p></div>
            <Button href={p.cta.href} variant="lime">{p.cta.button}</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
