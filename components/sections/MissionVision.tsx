import { Check } from "lucide-react";
import { content } from "@/data/data";
import { Img } from "@/components/ui/Img";
import { Icon } from "@/components/ui/Icon";
import { Eyebrow, SectionHeading } from "@/components/ui/Heading";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { ValueCards } from "./ValueCards";
import { ParallaxImage } from "@/components/ui/Parallax";

const m = content.missionVision;

export default function MissionVision() {
  return (
    <>
      <section className="section-y">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal dir="right"><ParallaxImage className="leaf-r aspect-[16/11] shadow-lift sm:aspect-[5/4]"><Img src={m.mission.image} alt="" sizes="(max-width:1024px) 90vw, 600px" /></ParallaxImage></Reveal>
          <div>
            <Reveal className="flex justify-center"><Eyebrow>{m.mission.eyebrow}</Eyebrow></Reveal>
            <Reveal delay={0.08}><h2 className="mt-5 text-[clamp(1.9rem,3.6vw,3rem)] font-semibold text-forest-900">{m.mission.title}</h2></Reveal>
            <Reveal delay={0.14}><p className="mt-5 text-lg text-ink/70">{m.mission.text}</p></Reveal>
            <Stagger className="mt-6 space-y-3" stagger={0.1}>
              {m.mission.points.map((p) => (
                <StaggerItem key={p} className="flex items-center gap-3 font-semibold text-forest-900"><span className="grid h-7 w-7 place-items-center rounded-full bg-lime text-forest-900"><Check className="h-4 w-4" strokeWidth={3} /></span>{p}</StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <section className="grain bg-nature-dark relative overflow-hidden section-y text-white">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="order-2 lg:order-1">
            <Reveal className="flex justify-center"><Eyebrow light>{m.vision.eyebrow}</Eyebrow></Reveal>
            <Reveal delay={0.08}><h2 className="mt-5 text-[clamp(1.9rem,3.6vw,3rem)] font-semibold">{m.vision.title}</h2></Reveal>
            <Reveal delay={0.14}><p className="mt-5 text-lg text-white/70">{m.vision.text}</p></Reveal>
            <Stagger className="mt-9 grid grid-cols-3 gap-3" stagger={0.1}>
              {m.vision.targets.map((t) => (
                <StaggerItem key={t.label} className="rounded-3xl border border-white/10 bg-white/5 p-5 text-center">
                  <p className="font-display text-3xl font-semibold text-lime sm:text-4xl">{t.value}</p>
                  <p className="mt-1 text-xs text-white/65">{t.label}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
          <Reveal dir="left" className="order-1 lg:order-2"><ParallaxImage className="leaf-l aspect-[16/11] ring-1 ring-white/20 sm:aspect-[5/4]"><Img src={m.vision.image} alt="" sizes="(max-width:1024px) 90vw, 600px" /></ParallaxImage></Reveal>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x">
          <SectionHeading eyebrow={m.values.eyebrow} title={m.values.title} align="center" />
          <ValueCards items={m.values.items} />
        </div>
      </section>

      <section className="section-y bg-sky-nature">
        <div className="container-x">
          <SectionHeading eyebrow={m.timeline.eyebrow} title={m.timeline.title} align="center" />
          <div className="relative mx-auto mt-10 max-w-4xl sm:mt-14 lg:mt-16">
            <span className="absolute bottom-0 left-5 top-0 w-px bg-forest-900/15 md:left-1/2" aria-hidden />
            {m.timeline.items.map((t, i) => (
              <Reveal key={t.year} dir={i % 2 ? "left" : "right"} className={`relative mb-12 flex pl-14 md:w-1/2 ${i % 2 ? "md:ml-auto md:pl-12" : "md:pr-12 md:pl-0 md:text-right"}`}>
                <span className={`absolute left-[12px] top-2 h-4 w-4 rounded-full bg-lime ring-4 ring-forest-900 ${i % 2 ? "md:-left-2" : "md:left-auto md:-right-2"}`} aria-hidden />
                <div className={`w-full ${i % 2 ? "md:pl-0" : ""}`}>
                  <p className="font-display text-4xl font-semibold text-forest-500">{t.year}</p>
                  <h3 className="mt-1 font-sans text-xl font-bold text-forest-900">{t.title}</h3>
                  <p className="mt-1 text-ink/65">{t.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
