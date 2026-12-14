import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, Clock, MapPin, Mail, Phone, Users } from "lucide-react";
import { content, formatDate, formatINR, getMember, getPost, getProject, getService } from "@/data/data";
import { Img } from "@/components/ui/Img";
import { TeamCard } from "./TeamCard";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import { Social } from "@/components/chrome/Social";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

/* ───────── Service / Program ───────── */
export function ServiceDetail({ slug }: { slug: string }) {
  const s = getService(slug);
  if (!s) notFound();
  const others = content.services.items.filter((i) => i.slug !== slug);
  return (
    <section className="section-y">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Reveal><div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] shadow-lift"><Img src={s.image} alt={s.title} sizes="(max-width:1024px) 100vw, 800px" priority /></div></Reveal>
          <Stagger className="mt-6 grid grid-cols-3 gap-3" stagger={0.1}>
            {s.kpis.map((k) => (<StaggerItem key={k.label} className="rounded-3xl bg-forest-900 p-5 text-center text-white"><p className="font-display text-2xl font-semibold text-lime sm:text-4xl">{k.value}</p><p className="mt-1 text-[11px] text-white/70 sm:text-sm">{k.label}</p></StaggerItem>))}
          </Stagger>
          <Reveal><h2 className="mt-12 text-4xl font-semibold text-forest-900">About this program</h2></Reveal>
          <div className="prose-env mt-5">{s.overview.map((p) => <Reveal key={p}><p>{p}</p></Reveal>)}</div>
          <Reveal><h3 className="mt-8 text-3xl font-semibold text-forest-900">What we do</h3></Reveal>
          <Stagger className="mt-5 grid gap-3 sm:grid-cols-2" stagger={0.08}>
            {s.highlights.map((h) => (<StaggerItem key={h} className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-soft ring-1 ring-forest-900/5"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-lime text-forest-900"><Check className="h-3.5 w-3.5" strokeWidth={3} /></span><span className="font-semibold text-forest-900">{h}</span></StaggerItem>))}
          </Stagger>
          <Reveal><h3 className="mt-12 text-3xl font-semibold text-forest-900">Our approach</h3></Reveal>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2">
            {s.approach.map((a, i) => (<Reveal as="li" key={a} delay={i * 0.06} className="relative overflow-hidden rounded-3xl bg-sand p-6"><span className="absolute -right-2 -top-4 font-display text-7xl font-bold text-forest-900/10">{i + 1}</span><p className="relative font-semibold text-forest-900">{a}</p></Reveal>))}
          </ol>
          <div className="mt-12 grid grid-cols-3 gap-4">
            {s.gallery.map((g, i) => (<Reveal key={g} delay={i * 0.1}><div className={`relative overflow-hidden rounded-3xl ${i === 1 ? "aspect-[3/4]" : "aspect-square"}`}><Img src={`/img/${g}.webp`} alt="" sizes="260px" /></div></Reveal>))}
          </div>
        </div>

        <aside className="lg:col-span-4">
          <div className="space-y-6 lg:sticky lg:top-32">
            <div className="rounded-[2rem] bg-white p-3 shadow-soft ring-1 ring-forest-900/5">
              <h3 className="px-4 pb-2 pt-4 font-display text-2xl font-semibold text-forest-900">Other programs</h3>
              {others.slice(0, 6).map((o) => (<Link key={o.slug} href={`/service/${o.slug}`} className="group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-forest-900/80 transition hover:bg-mint hover:text-forest-900"><span className="grid h-9 w-9 place-items-center rounded-xl bg-mint text-forest-600 group-hover:bg-lime"><Icon name={o.icon} className="h-4 w-4" /></span>{o.title}<ArrowUpRight className="ml-auto h-4 w-4 opacity-0 transition group-hover:opacity-100" /></Link>))}
            </div>
            <div className="rounded-[2rem] bg-forest-900 p-8 text-white">
              <p className="font-display text-3xl font-semibold">Fund this program</p>
              <p className="mb-6 mt-2 text-white/70">Your gift goes straight to the field and is tracked and reported.</p>
              <Button href="/donate" variant="lime">Donate now</Button>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

/* ───────── Blog post ───────── */
export function BlogDetail({ slug }: { slug: string }) {
  const p = getPost(slug);
  if (!p) notFound();
  const more = content.blog.items.filter((i) => i.slug !== slug).slice(0, 3);
  return (
    <section className="section-y">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <article className="lg:col-span-8">
          <Reveal>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink/60">
              <span className="rounded-full bg-lime px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-forest-900">{p.category}</span>
              <time dateTime={p.date}>{formatDate(p.date)}</time>
              <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" />{p.readTime}</span>
            </div>
            <h2 className="mt-5 text-[clamp(1.9rem,4vw,3.2rem)] font-semibold text-forest-900">{p.title}</h2>
            <p className="mt-4 text-xl text-ink/65">{p.excerpt}</p>
          </Reveal>
          <Reveal className="mt-8"><div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] shadow-lift"><Img src={p.image} alt={p.title} sizes="(max-width:1024px) 100vw, 800px" priority /></div></Reveal>
          <div className="prose-env mt-10">
            {p.content.map((b, i) => {
              if (b.type === "h2") return <Reveal key={i}><h2 className="font-display text-forest-900">{b.text}</h2></Reveal>;
              if (b.type === "quote") return <Reveal key={i}><blockquote className="leaf-r my-8 border-l-4 border-leaf bg-mint/60 p-8 font-display text-2xl italic text-forest-900">“{b.text}”<footer className="mt-3 font-sans text-sm not-italic text-forest-600">— {b.cite}</footer></blockquote></Reveal>;
              if (b.type === "list") return <Reveal key={i}><ul>{b.items?.map((l) => <li key={l}>{l}</li>)}</ul></Reveal>;
              return <Reveal key={i}><p>{b.text}</p></Reveal>;
            })}
          </div>
          <Reveal className="mt-12 flex items-center gap-4 rounded-[2rem] bg-sand p-6">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full"><Img src={p.authorImage} alt={p.author} sizes="64px" className="object-top" /></div>
            <div><p className="text-xs font-bold uppercase tracking-widest text-forest-500">Written by</p><p className="font-display text-xl font-semibold text-forest-900">{p.author}</p></div>
            <div className="ml-auto hidden sm:block"><Button href="/blog" variant="dark">More stories</Button></div>
          </Reveal>
        </article>
        <aside className="lg:col-span-4">
          <div className="space-y-6 lg:sticky lg:top-32">
            <div className="rounded-[2rem] bg-white p-3 shadow-soft ring-1 ring-forest-900/5">
              <h3 className="px-4 pb-2 pt-4 font-display text-2xl font-semibold text-forest-900">Latest stories</h3>
              {more.map((m) => (<Link key={m.slug} href={`/blog/${m.slug}`} className="group flex items-center gap-4 rounded-2xl p-3 transition hover:bg-mint"><div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl"><Img src={m.image} alt="" sizes="80px" /></div><div><p className="line-clamp-2 text-sm font-bold text-forest-900">{m.title}</p><p className="mt-1 text-xs text-ink/55">{formatDate(m.date)}</p></div></Link>))}
            </div>
            <div className="rounded-[2rem] bg-forest-900 p-8 text-white"><p className="font-display text-3xl font-semibold">Help us plant the next story</p><p className="mb-6 mt-2 text-white/70">Fund a native tree and follow it on the map.</p><Button href="/donate" variant="lime">Plant a tree</Button></div>
          </div>
        </aside>
      </div>
    </section>
  );
}

/* ───────── Team member ───────── */
export function TeamDetail({ slug }: { slug: string }) {
  const m = getMember(slug);
  if (!m) notFound();
  const others = content.team.members.filter((i) => i.slug !== slug).slice(0, 4);
  return (
    <>
      <section className="section-y">
        <div className="container-x grid items-start gap-14 lg:grid-cols-12">
          <Reveal dir="right" className="lg:col-span-5">
            <div className="arch relative mx-auto aspect-[3/4] max-w-xs overflow-hidden shadow-lift sm:max-w-md"><Img src={m.image} alt={m.name} sizes="(max-width:1024px) 90vw, 440px" className="object-top" priority /></div>
          </Reveal>
          <div className="lg:col-span-7">
            <Reveal><p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-500">{m.role}</p><h2 className="mt-3 text-[clamp(2.2rem,5vw,4rem)] font-semibold text-forest-900">{m.name}</h2></Reveal>
            <Reveal delay={0.1}><blockquote className="leaf-r mt-6 border-l-4 border-leaf bg-mint/60 p-6 font-display text-2xl italic text-forest-900">“{m.quote}”</blockquote></Reveal>
            <div className="prose-env mt-8">{m.bio.map((b) => <Reveal key={b}><p>{b}</p></Reveal>)}</div>
            <Reveal className="mt-6"><div className="flex flex-wrap gap-2">{m.expertise.map((e) => <span key={e} className="rounded-full bg-forest-800 px-4 py-2 text-sm font-semibold text-white">{e}</span>)}<span className="rounded-full bg-lime px-4 py-2 text-sm font-bold text-forest-900">{m.years} yrs experience</span></div></Reveal>
            <Reveal className="mt-8 flex flex-wrap items-center gap-4 rounded-[2rem] bg-white p-6 shadow-soft ring-1 ring-forest-900/5">
              <a href={`mailto:${m.email}`} className="flex items-center gap-2 font-semibold text-forest-900 hover:text-forest-500"><Mail className="h-4 w-4 text-leaf" />{m.email}</a>
              <a href={`tel:${m.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 font-semibold text-forest-900 hover:text-forest-500"><Phone className="h-4 w-4 text-leaf" />{m.phone}</a>
              <div className="ml-auto flex gap-2">{m.socials.map((s) => <Social key={s.platform} {...s} className="!border-forest-900/15 !text-forest-900" />)}</div>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="section-y bg-sky-nature !pt-16">
        <div className="container-x">
          <Reveal><h3 className="font-display text-3xl font-semibold text-forest-900">Meet more of the team</h3></Reveal>
          <Stagger className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4" stagger={0.08}>
            {others.map((o, i) => (<StaggerItem key={o.slug} className="pb-8"><TeamCard m={o} i={i} /></StaggerItem>))}
          </Stagger>
        </div>
      </section>
    </>
  );
}

/* ───────── Project ───────── */
export function ProjectDetail({ slug }: { slug: string }) {
  const p = getProject(slug);
  if (!p) notFound();
  const L = content.projects.labels;
  const pct = (p.raised / p.goal) * 100;
  const done = p.milestones.filter((m) => m.done).length;
  const related = content.projects.items.filter((i) => i.slug !== slug).slice(0, 3);
  return (
    <>
      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Reveal><div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] shadow-lift"><Img src={p.image} alt={p.title} sizes="(max-width:1024px) 100vw, 800px" priority /><span className="absolute left-5 top-5 rounded-full bg-lime px-4 py-2 text-xs font-bold uppercase tracking-wider text-forest-900">{p.category}</span></div></Reveal>
            <Reveal><h2 className="mt-10 text-[clamp(2rem,4vw,3.2rem)] font-semibold text-forest-900">{p.title}</h2><p className="mt-3 flex items-center gap-2 text-ink/60"><MapPin className="h-4 w-4 text-leaf" />{p.location} · {p.status}</p></Reveal>
            <div className="prose-env mt-6">{p.overview.map((o) => <Reveal key={o}><p>{o}</p></Reveal>)}</div>
            <div className="mt-8 grid grid-cols-3 gap-4">{p.gallery.map((g, i) => (<Reveal key={g} delay={i * 0.1}><div className={`relative overflow-hidden rounded-3xl ${i === 1 ? "aspect-[3/4]" : "aspect-square"}`}><Img src={`/img/${g}.webp`} alt="" sizes="260px" /></div></Reveal>))}</div>
            <Reveal><h3 className="mt-12 text-3xl font-semibold text-forest-900">{L.milestones}</h3></Reveal>
            <ol className="relative mt-6 space-y-3 pl-8 before:absolute before:bottom-3 before:left-[11px] before:top-3 before:w-px before:bg-forest-900/15">
              {p.milestones.map((m) => (<Reveal as="li" key={m.label} className="relative"><span className={`absolute -left-8 top-3.5 grid h-6 w-6 place-items-center rounded-full ${m.done ? "bg-lime text-forest-900" : "bg-white ring-2 ring-forest-900/15"}`}>{m.done && <Check className="h-3.5 w-3.5" strokeWidth={3} />}</span><div className={`rounded-2xl p-4 font-semibold ${m.done ? "bg-white text-forest-900 shadow-soft" : "bg-sand/70 text-ink/60"}`}>{m.label}</div></Reveal>))}
            </ol>
          </div>
          <aside className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-32">
              <div className="rounded-[2rem] bg-forest-900 p-8 text-white shadow-lift">
                <p className="font-display text-5xl font-semibold text-lime">{formatINR(p.raised)}</p>
                <p className="mt-1 text-white/70">{L.raised} of {formatINR(p.goal)} {L.goal}</p>
                <Progress value={pct} light className="mt-5" />
                <div className="mt-5 flex justify-between text-sm text-white/75"><span className="flex items-center gap-1.5"><Users className="h-4 w-4" />{p.supporters.toLocaleString("en-IN")} {L.supporters}</span><span>{Math.round(pct)}%</span></div>
                <div className="mt-6 flex items-center justify-between rounded-2xl bg-white/10 p-4 text-sm"><span>{done}/{p.milestones.length} {L.milestones.toLowerCase()}</span><span className="font-display text-xl font-semibold text-lime">{p.stat.value} <span className="font-sans text-xs font-normal text-white/70">{p.stat.label}</span></span></div>
                <div className="mt-6"><Button href="/donate" variant="lime">{L.support}</Button></div>
              </div>
              <div className="rounded-[2rem] bg-white p-6 shadow-soft ring-1 ring-forest-900/5"><p className="font-display text-xl font-semibold text-forest-900">Want to see it yourself?</p><p className="mb-4 mt-1 text-sm text-ink/60">Book a guided field visit to this landscape.</p><Button href="/bookVisit" variant="dark">Plan a visit</Button></div>
            </div>
          </aside>
        </div>
      </section>
      <section className="section-y bg-sky-nature !pt-16">
        <div className="container-x">
          <Reveal><h3 className="font-display text-3xl font-semibold text-forest-900">{L.related}</h3></Reveal>
          <Stagger className="mt-8 grid gap-6 md:grid-cols-3" stagger={0.1}>
            {related.map((r) => (<StaggerItem key={r.slug}><Link href={`/projects/${r.slug}`} className="group block overflow-hidden rounded-[2rem] bg-white shadow-soft"><div className="relative aspect-[4/3] overflow-hidden"><div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"><Img src={r.image} alt={r.title} sizes="400px" /></div></div><div className="p-5"><p className="text-xs font-bold uppercase tracking-wider text-forest-500">{r.location}</p><p className="mt-1 font-display text-xl font-semibold text-forest-900">{r.title}</p></div></Link></StaggerItem>))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
