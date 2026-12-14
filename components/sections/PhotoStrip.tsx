import { content } from "@/data/data";
import { Img } from "@/components/ui/Img";
import { SectionHeading } from "@/components/ui/Heading";
import { LeafDeco } from "@/components/ui/LeafDeco";
import { Reveal } from "@/components/ui/Reveal";

const p = content.photoStrip;
const tilt = [-4, 3, -2, 5, -5, 2, -3, 4, -2, 3];
const lift = ["lg:mt-0", "lg:mt-14", "lg:mt-4", "lg:mt-20", "lg:mt-2", "lg:mt-16", "lg:mt-0", "lg:mt-12", "lg:mt-6", "lg:mt-16"];
const tape = ["bg-lime/70", "bg-clay/50", "bg-sand", "bg-leaf/50"];

export default function PhotoStrip() {
  return (
    <section className="relative overflow-hidden bg-sky-nature section-y">
      <div aria-hidden className="bg-leaves-dark absolute inset-0" />
      <LeafDeco className="-left-8 top-10 h-44 w-44 animate-drift" tone="text-leaf/25" />
      <LeafDeco className="-right-6 bottom-10 h-52 w-52" tone="text-clay/15" />
      <div className="container-x relative">
        <SectionHeading eyebrow={p.eyebrow} title={p.title} highlight={p.highlight} align="center" />
        <div className="mt-10 grid grid-cols-2 sm:mt-14 lg:mt-16 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-5">
          {p.photos.map((ph, i) => (
            <Reveal key={ph.image} delay={(i % 5) * 0.08} distance={50} className={lift[i]}>
              <figure
                style={{ rotate: `${tilt[i]}deg` }}
                className="group relative rounded-sm bg-white p-2.5 pb-10 shadow-lift transition-all duration-500 hover:z-10 hover:!rotate-0 hover:-translate-y-3 hover:scale-105 sm:p-3 sm:pb-12"
              >
                <span aria-hidden className={`absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-[-3deg] ${tape[i % 4]} shadow-sm backdrop-blur-sm`} />
                <div className="relative aspect-[4/5] overflow-hidden bg-mint">
                  <Img src={ph.image} alt={ph.caption} sizes="(max-width:1024px) 45vw, 240px" className="transition-transform duration-700 group-hover:scale-110" />
                </div>
                <figcaption className="absolute inset-x-3 bottom-2.5 truncate text-center font-display text-sm italic text-forest-800 sm:bottom-3.5 sm:text-base">{ph.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
