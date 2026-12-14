import { content } from "@/data/data";
import { ProcessSteps } from "./ProcessSteps";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Heading";
import { LeafDeco } from "@/components/ui/LeafDeco";
import { Reveal } from "@/components/ui/Reveal";

const p = content.process;

export default function Process() {
  return (
    <section className="bg-sky-nature relative overflow-hidden section-y">
      <div aria-hidden className="bg-leaves-dark absolute inset-0" />
      <LeafDeco className="-left-6 top-24 h-40 w-40 animate-drift" tone="text-leaf/25" />
      <LeafDeco className="-right-10 bottom-20 h-56 w-56 animate-drift" tone="text-forest-500/15" />
      <div className="container-x relative">
        <div className="flex flex-col items-center gap-6 text-center">
          <SectionHeading eyebrow={p.eyebrow} title={p.title} highlight={p.highlight} />
          <Reveal><Button href={p.cta.href} variant="dark">{p.cta.label}</Button></Reveal>
        </div>

        <ProcessSteps steps={p.steps} />
      </div>
    </section>
  );
}
