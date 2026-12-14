import { content } from "@/data/data";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import ProjectsGrid from "./ProjectsGrid";

const p = content.projects;

export default function Projects({ limit, filters = true }: { limit?: number; filters?: boolean }) {
  return (
    <section className="section-y">
      <div className="container-x">
        <div className="flex flex-col items-center gap-6 text-center">
          <SectionHeading eyebrow={p.eyebrow} title={p.title} highlight={p.highlight} description={p.description} />
          {limit && <Reveal><Button href="/projects" variant="dark">All projects</Button></Reveal>}
        </div>
        <ProjectsGrid items={limit ? p.items.slice(0, limit) : p.items} filters={filters ? p.filters : []} labels={p.labels} />
      </div>
    </section>
  );
}
