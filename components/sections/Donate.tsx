"use client";

import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import { useState } from "react";
import { content } from "@/data/data";
import { Img } from "@/components/ui/Img";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { DonutChart } from "./Charts";

const d = content.donate;

export default function Donate() {
  const router = useRouter();
  const [freq, setFreq] = useState("once");
  const [amt, setAmt] = useState<number>(d.amounts[1].value);
  const [custom, setCustom] = useState("");
  const [v, setV] = useState({ name: "", email: "", phone: "", pan: "" });
  const [err, setErr] = useState("");

  const value = custom ? Number(custom) || 0 : amt;
  const impact = d.amounts.find((a) => a.value === amt)?.impact;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!v.name.trim() || !/^\S+@\S+\.\S+$/.test(v.email) || value < 50) { setErr("Please enter your name, a valid email and an amount of at least ₹50."); return; }
    setErr("");
    router.push("/thankyou");
  };

  const input = "w-full rounded-2xl border border-forest-900/10 bg-white px-5 py-4 text-[15px] outline-none transition focus:border-forest-500 focus:ring-4 focus:ring-leaf/25";

  return (
    <section className="section-y">
      <div className="container-x grid items-start gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <div className="rounded-[2.25rem] bg-white p-6 shadow-lift ring-1 ring-forest-900/5 sm:p-10">
            <SectionHeading eyebrow={d.eyebrow} title={d.title} highlight={d.highlight} description={d.text} />

            <div className="mt-8 grid grid-cols-2 gap-1.5 rounded-full bg-mint p-1.5">
              {d.frequencies.map((f) => (
                <button key={f.key} type="button" onClick={() => setFreq(f.key)} aria-pressed={freq === f.key} className={`relative rounded-full py-3 text-sm font-bold transition-colors ${freq === f.key ? "text-white" : "text-forest-700"}`}>
                  {freq === f.key && <motion.span layoutId="freq" className="absolute inset-0 rounded-full bg-forest-800" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                  <span className="relative z-10">{f.label}</span>
                </button>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
              {d.amounts.map((a) => {
                const on = !custom && amt === a.value;
                return (
                  <button key={a.value} type="button" onClick={() => { setAmt(a.value); setCustom(""); }} aria-pressed={on}
                    className={`rounded-2xl border-2 py-4 font-display text-xl font-semibold transition-all duration-300 ${on ? "scale-105 border-forest-700 bg-forest-800 text-lime shadow-lift" : "border-forest-900/10 text-forest-900 hover:border-leaf"}`}>
                    {d.currency}{a.value.toLocaleString("en-IN")}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex items-center gap-3">
              <span className="font-display text-2xl text-forest-700">{d.currency}</span>
              <input type="number" min={50} inputMode="numeric" value={custom} onChange={(e) => setCustom(e.target.value)} placeholder={d.customLabel} aria-label={d.customLabel} className={input} />
            </div>

            <AnimatePresence mode="wait">
              <motion.p key={impact ?? "custom"} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-5 flex items-start gap-3 rounded-2xl bg-lime/30 px-5 py-4 text-sm font-semibold text-forest-900">
                <Icon name="Sprout" className="mt-0.5 h-5 w-5 shrink-0 text-forest-600" />
                {custom ? `Your ${d.currency}${value.toLocaleString("en-IN")} ${freq === "monthly" ? "every month " : ""}will go straight to the field where it is needed most.` : `${freq === "monthly" ? "Every month, " : ""}${d.currency}${amt.toLocaleString("en-IN")} ${impact?.[0].toLowerCase()}${impact?.slice(1)}`}
              </motion.p>
            </AnimatePresence>

            <form onSubmit={submit} noValidate className="mt-7 grid gap-4 sm:grid-cols-2">
              <input className={input} placeholder={d.fields.name} aria-label={d.fields.name} value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} />
              <input className={input} type="email" placeholder={d.fields.email} aria-label={d.fields.email} value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} />
              <input className={input} type="tel" placeholder={d.fields.phone} aria-label={d.fields.phone} value={v.phone} onChange={(e) => setV({ ...v, phone: e.target.value })} />
              <input className={input} placeholder={d.fields.pan} aria-label={d.fields.pan} value={v.pan} onChange={(e) => setV({ ...v, pan: e.target.value.toUpperCase() })} maxLength={10} />
              {err && <p role="alert" className="text-sm font-semibold text-clay-dark sm:col-span-2">{err}</p>}
              <button className="group flex items-center justify-between rounded-full bg-lime py-2.5 pl-8 pr-2.5 text-base font-bold text-forest-900 transition hover:bg-leaf active:scale-[0.98] sm:col-span-2">
                <span>{d.submit} · {d.currency}{value.toLocaleString("en-IN")}{freq === "monthly" ? " / mo" : ""}</span>
                <span className="grid h-12 w-12 place-items-center rounded-full bg-forest-900 text-lime"><ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" /></span>
              </button>
              <p className="flex items-center justify-center gap-2 text-xs text-ink/55 sm:col-span-2"><Lock className="h-3.5 w-3.5" />{d.secureNote}</p>
            </form>
          </div>
        </Reveal>

        <div className="space-y-7 lg:col-span-5">
          <Reveal dir="left" className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift"><Img src={d.image} alt="Hands holding a young plant" sizes="(max-width:1024px) 90vw, 480px" /></Reveal>
          <Reveal className="rounded-[2rem] bg-forest-900 p-7 text-white">
            <h3 className="font-display text-2xl font-semibold">{content.impact.allocationTitle}</h3>
            <DonutChart data={d.allocation} />
          </Reveal>
          <Stagger className="grid grid-cols-2 gap-4" stagger={0.1}>
            {d.whyGive.map((w) => (
              <StaggerItem key={w.title} className="rounded-3xl bg-white p-5 shadow-soft ring-1 ring-forest-900/5">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-mint text-forest-600"><Icon name={w.icon} className="h-5 w-5" /></span>
                <p className="mt-3 text-sm font-bold text-forest-900">{w.title}</p><p className="text-xs text-ink/60">{w.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
