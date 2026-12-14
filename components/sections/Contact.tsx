import { ArrowUpRight } from "lucide-react";
import { content } from "@/data/data";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/Heading";
import { EnvForm, type FieldSpec } from "@/components/ui/Form";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

const c = content.contactForm;
const loc = content.contactLocation;

const fields: FieldSpec[] = [
  { name: "name", label: c.form.fields.name, required: true },
  { name: "email", label: c.form.fields.email, type: "email", required: true },
  { name: "phone", label: c.form.fields.phone, type: "tel" },
  { name: "subject", label: c.form.fields.subject, type: "select", options: c.form.subjects, required: true },
  { name: "message", label: c.form.fields.message, type: "textarea", required: true },
];

export function ContactForm() {
  return (
    <section className="section-y">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-12"><SectionHeading eyebrow={c.eyebrow} title={c.title} highlight={c.highlight} description={c.text} /></div>
        <div className="lg:col-span-5">
          <Stagger className="mt-10 space-y-4" stagger={0.1}>
            {c.cards.map((card) => {
              const body = (
                <>
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-mint text-forest-600 transition-colors group-hover:bg-lime"><Icon name={card.icon} className="h-6 w-6" /></span>
                  <span className="flex-1"><span className="block text-xs font-bold uppercase tracking-widest text-ink/50">{card.title}</span><span className="block text-lg font-bold text-forest-900">{card.text}</span></span>
                  {card.href && <ArrowUpRight className="h-5 w-5 text-forest-600 transition-transform group-hover:rotate-45" />}
                </>
              );
              const cls = "group flex items-center gap-4 rounded-3xl bg-white p-5 shadow-soft ring-1 ring-forest-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift";
              return <StaggerItem key={card.title}>{card.href ? <a href={card.href} className={cls}>{body}</a> : <div className={cls}>{body}</div>}</StaggerItem>;
            })}
          </Stagger>
        </div>
        <Reveal className="lg:col-span-7">
          <div className="rounded-[2.25rem] bg-white p-6 shadow-lift ring-1 ring-forest-900/5 sm:p-10">
            <EnvForm fields={fields} submit={c.form.submit} errors={c.form.errors} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Location() {
  return (
    <section className="pb-12 sm:pb-16 lg:pb-28">
      <div className="container-x">
        <Reveal>
          <div className="grid overflow-hidden rounded-[2.25rem] bg-forest-900 text-white shadow-lift lg:grid-cols-5">
            <div className="p-8 sm:p-12 lg:col-span-2">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime">{loc.eyebrow}</p>
              <h2 className="mt-3 text-4xl font-semibold">{loc.title}</h2>
              <address className="mt-6 space-y-1 not-italic text-white/80">{loc.address.map((l) => <p key={l}>{l}</p>)}</address>
              <p className="mt-5 text-sm text-white/60">{loc.note}</p>
              <a href={loc.directions.href} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-bold text-forest-900 transition hover:bg-white">{loc.directions.label}<ArrowUpRight className="h-4 w-4" /></a>
            </div>
            <div className="min-h-[260px] sm:min-h-[320px] lg:col-span-3 lg:min-h-[340px]">
              <iframe title="GreenRoots headquarters map" src={loc.mapEmbed} className="h-full min-h-[260px] w-full border-0 sm:min-h-[320px] lg:min-h-[340px]" loading="lazy" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
