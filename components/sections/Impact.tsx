import { Download } from "lucide-react";
import { content } from "@/data/data";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/Heading";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { BarChart, DonutChart } from "./Charts";

const m = content.impact;

export default function Impact() {
  return (
    <section className="section-y">
      <div className="container-x">
        <SectionHeading eyebrow={m.eyebrow} title={m.title} highlight={m.highlight} description={m.description} align="center" />

        <Stagger className="mt-14 grid grid-cols-2 gap-5 lg:grid-cols-3" stagger={0.08}>
          {m.headline.map((h) => (
            <StaggerItem key={h.label} className="group rounded-[2rem] bg-white p-7 shadow-soft ring-1 ring-forest-900/5 transition-all duration-500 hover:-translate-y-2 hover:bg-forest-900 hover:shadow-lift">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-mint text-forest-600 transition-colors group-hover:bg-lime group-hover:text-forest-900"><Icon name={h.icon} className="h-6 w-6" /></span>
              <p className="mt-5 font-display text-4xl font-semibold text-forest-900 transition-colors group-hover:text-lime sm:text-5xl"><CountUp value={h.value} decimals={"decimals" in h ? h.decimals : 0} suffix={h.suffix} /></p>
              <p className="mt-1 text-sm text-ink/60 transition-colors group-hover:text-white/70">{h.label}</p>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-8 grid gap-7 lg:grid-cols-5">
          <Reveal className="rounded-[2rem] bg-white p-8 shadow-soft ring-1 ring-forest-900/5 lg:col-span-3">
            <h3 className="font-display text-2xl font-semibold text-forest-900">{m.yearly.title}</h3>
            <BarChart series={m.yearly.series} unit={m.yearly.unit} />
          </Reveal>
          <Reveal delay={0.1} className="rounded-[2rem] bg-forest-900 p-8 text-white lg:col-span-2">
            <h3 className="font-display text-2xl font-semibold">{m.allocationTitle}</h3>
            <DonutChart data={content.donate.allocation} />
          </Reveal>
        </div>

        <div className="mt-12 sm:mt-16 lg:mt-20">
          <Reveal><h3 className="text-center font-display text-3xl font-semibold text-forest-900">{m.sdgTitle}</h3></Reveal>
          <Stagger className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5" stagger={0.08}>
            {m.sdgs.map((s) => (
              <StaggerItem key={s.num} className="rounded-3xl p-6 text-white transition-transform duration-300 hover:-translate-y-2" >
                <div className="rounded-3xl p-6" style={{ background: s.color, margin: "-1.5rem" }}>
                  <p className="font-display text-5xl font-bold leading-none">{s.num}</p>
                  <p className="mt-3 text-sm font-bold uppercase tracking-wider">{s.title}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <div className="mt-12 sm:mt-16 lg:mt-20">
          <Reveal><h3 className="font-display text-3xl font-semibold text-forest-900">{m.reportsTitle}</h3></Reveal>
          <div className="mt-6 divide-y divide-forest-900/10 rounded-[2rem] bg-white shadow-soft ring-1 ring-forest-900/5">
            {m.reports.map((r) => (
              <Reveal key={r.title + r.year}>
                <a href="#reports" className="group flex items-center justify-between gap-4 p-6 transition-colors first:rounded-t-[2rem] last:rounded-b-[2rem] hover:bg-mint/60">
                  <span className="flex items-center gap-4"><span className="font-display text-2xl text-forest-500">{r.year}</span><span className="font-bold text-forest-900">{r.title}</span></span>
                  <span className="flex items-center gap-3 text-sm text-ink/55">{r.size}<span className="grid h-10 w-10 place-items-center rounded-full bg-mint text-forest-700 transition group-hover:bg-lime"><Download className="h-4 w-4" /></span></span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
