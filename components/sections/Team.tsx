import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { content } from "@/data/data";
import { Img } from "@/components/ui/Img";
import { TeamCard } from "./TeamCard";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

const t = content.team;

export default function Team({ limit }: { limit?: number }) {
  const members = limit ? t.members.slice(0, limit) : t.members;
  return (
    <section className="section-y">
      <div className="container-x">
        <div className="flex flex-col items-center gap-6 text-center">
          <SectionHeading eyebrow={t.eyebrow} title={t.title} highlight={t.highlight} description={t.description} />
          {limit && <Reveal><Button href="/ourTeam" variant="dark">Meet everyone</Button></Reveal>}
        </div>
        <Stagger className="mt-14 grid gap-x-4 gap-y-10 grid-cols-2 lg:grid-cols-4" stagger={0.1}>
          {members.map((m, i) => (
            <StaggerItem key={m.slug} className="pb-8"><TeamCard m={m} i={i} /></StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
