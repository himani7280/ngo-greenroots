import { content } from "@/data/data";
import { Img } from "@/components/ui/Img";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Heading";
import { CountUp } from "@/components/ui/CountUp";
import { ParallaxImage } from "@/components/ui/Parallax";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

const a = content.about;
const shapes = ["rounded-[1.25rem_2.5rem_1.25rem_2.5rem]", "rounded-[2.5rem_1.25rem_2.5rem_1.25rem]", "rounded-[1.25rem_1.25rem_2.5rem_2.5rem]"];

export default function About() {
  return (
    <section id="about" className="section-y relative overflow-hidden">
      <svg className="pointer-events-none absolute -left-24 top-10 h-96 w-96 text-mint" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 22V10M12 12C12 6 16 3 21 3c0 6-3.5 10-9 9ZM12 16c0-4-3-7-8-7 0 5 3 8 8 7Z" /></svg>
      <div className="container-x relative grid items-center gap-12 sm:gap-14 lg:grid-cols-2 lg:gap-12 xl:gap-24">
        <div className="lg:col-span-2"><SectionHeading eyebrow={a.eyebrow} title={a.title} highlight={a.highlight} /></div>
        <Reveal dir="right" className="relative mx-auto mb-8 w-full max-w-xl sm:mb-6 lg:mx-0 lg:mb-0">
          <ParallaxImage className="leaf-r aspect-[5/4] shadow-lift sm:aspect-[4/5]"><Img src={a.images.main} alt="A lone ancient tree" sizes="(max-width:1024px) 90vw, 560px" /></ParallaxImage>
          <div className="leaf-l absolute -bottom-8 -right-2 aspect-square w-[44%] overflow-hidden border-[6px] border-cream shadow-lift sm:-bottom-10 sm:-right-4 sm:border-[10px] lg:-right-6 xl:-right-10">
            <Img src={a.images.secondary} alt="Hands holding a sapling" sizes="280px" />
          </div>
          <div className="absolute -left-2 top-6 rounded-2xl bg-forest-900 px-4 py-3 text-white shadow-lift sm:-left-4 sm:top-8 sm:px-6 sm:py-5 lg:-left-6 xl:-left-8">
            <p className="font-display text-4xl font-semibold text-lime sm:text-5xl"><CountUp value={a.experience.value} suffix={a.experience.suffix} /></p>
            <p className="mt-1 max-w-[7.5rem] text-xs leading-snug sm:max-w-[9rem] sm:text-sm text-white/75">{a.experience.label}</p>
          </div>
        </Reveal>

        <div>
          <div className="mt-2 space-y-4 text-base text-ink/70 sm:mt-6 sm:text-lg">
            {a.paragraphs.map((p, i) => (<Reveal key={i} delay={0.1 * i}><p>{p}</p></Reveal>))}
          </div>
          <Stagger className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3" stagger={0.14}>
            {a.points.map((p, i) => (
              <StaggerItem key={p.title} className="group flex gap-4 overflow-hidden rounded-[1.75rem] bg-white p-3 shadow-soft ring-1 ring-forest-900/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-lift sm:flex-col sm:gap-0 sm:p-2.5 lg:flex-row lg:gap-4 lg:p-3 xl:flex-col xl:gap-0 xl:p-2.5">
                <div className={`relative h-auto w-28 shrink-0 overflow-hidden sm:h-40 sm:w-full lg:h-auto lg:w-32 xl:h-40 xl:w-full ${shapes[i % shapes.length]}`}>
                  <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"><Img src={p.image} alt={p.title} sizes="(max-width:640px) 120px, 220px" /></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/50 to-transparent sm:from-forest-950/40" />
                  <span className="absolute left-2 top-2 font-display text-lg font-semibold text-white/90">{String(i + 1).padStart(2, "0")}</span>
                  <span className="absolute bottom-2 right-2 grid h-9 w-9 place-items-center rounded-xl bg-lime text-forest-900 shadow-soft transition-transform duration-500 group-hover:rotate-[360deg]"><Icon name={p.icon} className="h-[18px] w-[18px]" /></span>
                </div>
                <div className="flex-1 self-center sm:px-3 sm:pb-3 sm:pt-4 lg:p-0 xl:px-3 xl:pb-3 xl:pt-4">
                  <h3 className="font-sans text-base font-bold text-forest-900">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink/65">{p.text}</p>
                  <span className="mt-3 block h-0.5 w-8 rounded-full bg-leaf transition-all duration-500 group-hover:w-16" />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.2} className="mt-8 flex flex-wrap gap-2 sm:mt-10 sm:gap-4">
            <Button href={a.cta.href} variant="dark" className="gap-2 whitespace-nowrap !pl-4 text-[13px] sm:gap-3 sm:!pl-6 sm:text-sm">{a.cta.label}</Button>
            <Button href={a.ctaSecondary.href} variant="outline-dark" className="gap-2 whitespace-nowrap !pl-4 text-[13px] sm:gap-3 sm:!pl-6 sm:text-sm">{a.ctaSecondary.label}</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
