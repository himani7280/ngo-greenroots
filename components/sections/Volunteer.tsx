import { Check } from "lucide-react";
import { content } from "@/data/data";
import { Img } from "@/components/ui/Img";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/Heading";
import { EnvForm, type FieldSpec } from "@/components/ui/Form";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

const v = content.volunteer;

const fields: FieldSpec[] = [
  { name: "name", label: v.form.fields.name, required: true },
  { name: "email", label: v.form.fields.email, type: "email", required: true },
  { name: "phone", label: v.form.fields.phone, type: "tel", required: true },
  { name: "city", label: v.form.fields.city, required: true },
  { name: "interest", label: v.form.fields.interest, type: "select", options: v.form.interests, required: true },
  { name: "availability", label: v.form.fields.availability, type: "select", options: v.form.availabilities },
  { name: "message", label: v.form.fields.message, type: "textarea" },
];

export default function Volunteer() {
  return (
    <>
      <section className="section-y">
        <div className="container-x">
          <div className="flex flex-col gap-10">
            <div><SectionHeading eyebrow={v.eyebrow} title={v.title} highlight={v.highlight} description={v.text} /></div>
            <Reveal><div className="leaf-r relative aspect-[16/10] overflow-hidden shadow-lift sm:aspect-[2/1] lg:aspect-[21/8]"><Img src={v.image} alt="Volunteers in a plantation drive" sizes="(max-width:1280px) 100vw, 1200px" /></div></Reveal>
          </div>
          <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {v.roles.map((r) => (
              <StaggerItem key={r.title} className="group overflow-hidden rounded-[1.75rem] bg-white shadow-soft ring-1 ring-forest-900/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-lift">
                <div className="relative h-48 overflow-hidden"><div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"><Img src={r.image} alt="" sizes="380px" /></div><div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 to-transparent" /><span className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-2xl bg-lime text-forest-900"><Icon name={r.icon} className="h-5 w-5" /></span><span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-forest-700">{r.commitment}</span></div>
                <div className="p-5"><h3 className="font-sans text-lg font-bold text-forest-900">{r.title}</h3><p className="mt-1.5 text-[15px] text-ink/65">{r.text}</p></div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="grain bg-nature-dark relative overflow-hidden section-y text-white">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal><h2 className="text-[clamp(2rem,4vw,3.2rem)] font-semibold">{v.form.title}</h2></Reveal>
            <Stagger className="mt-8 space-y-4" stagger={0.1}>
              {v.benefits.map((b) => (<StaggerItem key={b} className="flex items-center gap-3 text-lg text-white/85"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-lime text-forest-900"><Check className="h-4 w-4" strokeWidth={3} /></span>{b}</StaggerItem>))}
            </Stagger>
          </div>
          <Reveal className="rounded-[2rem] bg-cream p-6 text-ink sm:p-10 lg:col-span-7">
            <EnvForm fields={fields} submit={v.form.submit} errors={content.contactForm.form.errors} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
