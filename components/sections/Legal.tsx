import { content } from "@/data/data";
import { Reveal } from "@/components/ui/Reveal";

type Doc = { updated: string; intro: string; sections: { title: string; paragraphs: string[]; list?: string[] }[] };

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

function Legal({ doc }: { doc: Doc }) {
  return (
    <section className="section-y">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <aside className="lg:col-span-4">
          <nav aria-label="Contents" className="rounded-[2rem] bg-white p-7 shadow-soft ring-1 ring-forest-900/5 lg:sticky lg:top-32">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-500">On this page</p>
            <ol className="mt-4 space-y-1">
              {doc.sections.map((s, i) => (
                <li key={s.title}><a href={`#${slug(s.title)}`} className="group flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold text-forest-900/70 transition hover:bg-mint hover:text-forest-900"><span className="font-display text-forest-500">{String(i + 1).padStart(2, "0")}</span>{s.title}</a></li>
              ))}
            </ol>
          </nav>
        </aside>
        <article className="prose-env lg:col-span-8">
          <Reveal><p className="rounded-2xl bg-lime/30 px-5 py-3 text-sm font-bold !text-forest-900">Last updated: {doc.updated}</p></Reveal>
          <Reveal><p className="mt-6 !text-xl !leading-relaxed">{doc.intro}</p></Reveal>
          {doc.sections.map((s, i) => (
            <Reveal key={s.title}>
              <h2 id={slug(s.title)} className="scroll-mt-32 font-display text-forest-900"><span className="mr-3 text-forest-500">{String(i + 1).padStart(2, "0")}.</span>{s.title}</h2>
              {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
              {s.list && <ul>{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
            </Reveal>
          ))}
        </article>
      </div>
    </section>
  );
}

export const PrivacyPolicy = () => <Legal doc={content.privacyPolicy} />;
export const Terms = () => <Legal doc={content.terms} />;
export const Disclaimer = () => <Legal doc={content.disclaimer} />;
