import { content } from "@/data/data";
import { Img } from "@/components/ui/Img";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/Heading";
import { EnvForm, type FieldSpec } from "@/components/ui/Form";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

const v = content.visit;

const fields: FieldSpec[] = [
  { name: "name", label: v.form.fields.name, required: true },
  { name: "email", label: v.form.fields.email, type: "email", required: true },
  { name: "phone", label: v.form.fields.phone, type: "tel", required: true },
  { name: "group", label: v.form.fields.group, type: "number", required: true },
  { name: "site", label: v.form.fields.site, type: "select", options: v.form.sites, required: true, full: true },
  { name: "date", label: v.form.fields.date, type: "date", required: true, full: true },
  { name: "message", label: v.form.fields.message, type: "textarea" },
];

export default function Visit() {
  return (
    <section className="section-y">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-12"><SectionHeading eyebrow={v.eyebrow} title={v.title} highlight={v.highlight} description={v.text} /></div>
        <div className="lg:col-span-5">
          <Reveal className="relative mx-auto mt-10 w-full max-w-md">
            <div aria-hidden className="absolute -inset-3 animate-spin-slow rounded-full border-2 border-dashed border-leaf/50" />
            <div className="animate-float relative aspect-square drop-shadow-[0_24px_30px_rgba(15,58,74,0.28)]">
              <div className="star-shape relative h-full w-full overflow-hidden bg-forest-900"><Img src={v.image} alt="Lush jungle trail" sizes="(max-width:1024px) 90vw, 480px" /></div>
            </div>
          </Reveal>
          <Stagger className="mt-8 space-y-3" stagger={0.1}>
            {v.perks.map((p) => (
              <StaggerItem key={p.title} className="flex items-center gap-4 rounded-3xl bg-white p-4 shadow-soft ring-1 ring-forest-900/5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-mint text-forest-600"><Icon name={p.icon} className="h-5 w-5" /></span>
                <span><span className="block font-bold text-forest-900">{p.title}</span><span className="text-sm text-ink/60">{p.text}</span></span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
        <Reveal className="lg:col-span-7">
          <div className="rounded-[2.25rem] bg-white p-6 shadow-lift ring-1 ring-forest-900/5 sm:p-10">
            <EnvForm fields={fields} submit={v.form.submit} errors={content.contactForm.form.errors} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
