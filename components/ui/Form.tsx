"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2, ArrowUpRight } from "lucide-react";

export type FieldSpec = {
  name: string; label: string; type?: "text" | "email" | "tel" | "date" | "number" | "select" | "textarea";
  options?: string[]; required?: boolean; full?: boolean;
};

const base = "peer w-full rounded-2xl border border-forest-900/10 bg-white px-5 pb-2.5 pt-6 text-[15px] text-forest-900 outline-none transition focus:border-forest-500 focus:ring-4 focus:ring-leaf/25";

export function EnvForm({
  fields, submit, errors, redirect = "/thankyou", className = "",
}: {
  fields: FieldSpec[]; submit: string; errors: { required: string; email: string }; redirect?: string; className?: string;
}) {
  const router = useRouter();
  const [values, setValues] = useState<Record<string, string>>({});
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  const set = (k: string, v: string) => { setValues((s) => ({ ...s, [k]: v })); if (errs[k]) setErrs((e) => ({ ...e, [k]: "" })); };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    for (const f of fields) {
      const v = (values[f.name] ?? "").trim();
      if (f.required && !v) next[f.name] = errors.required;
      else if (f.type === "email" && v && !/^\S+@\S+\.\S+$/.test(v)) next[f.name] = errors.email;
    }
    setErrs(next);
    if (Object.keys(next).length) return;
    setBusy(true);
    setTimeout(() => router.push(redirect), 700);
  };

  return (
    <form onSubmit={onSubmit} noValidate className={`grid gap-4 sm:grid-cols-2 ${className}`}>
      {fields.map((f) => {
        const v = values[f.name] ?? "";
        const err = errs[f.name];
        const common = { id: f.name, name: f.name, value: v, "aria-invalid": !!err, onChange: (ev: React.ChangeEvent<HTMLInputElement & HTMLTextAreaElement & HTMLSelectElement>) => set(f.name, ev.target.value) };
        return (
          <div key={f.name} className={f.full || f.type === "textarea" ? "sm:col-span-2" : ""}>
            <div className="relative">
              {f.type === "textarea" ? (
                <textarea {...common} rows={5} placeholder=" " className={`${base} resize-none`} />
              ) : f.type === "select" ? (
                <select {...common} className={`${base} appearance-none`}>
                  <option value="" disabled />
                  {f.options?.map((o) => <option key={o}>{o}</option>)}
                </select>
              ) : (
                <input {...common} type={f.type ?? "text"} placeholder=" " className={base} />
              )}
              <label htmlFor={f.name} className={`pointer-events-none absolute left-5 origin-left text-forest-900/55 transition-all duration-200 ${
                f.type === "select" || f.type === "date" || v ? "top-2 text-[11px] font-bold uppercase tracking-wider" : "top-[1.1rem] text-[15px] peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-wider peer-placeholder-shown:top-[1.1rem]"
              } ${f.type !== "select" && f.type !== "date" ? "peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:font-bold peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-wider" : ""} ${err ? "!text-clay-dark" : ""}`}>
                {f.label}{f.required && " *"}
              </label>
            </div>
            {err && <p role="alert" className="mt-1.5 pl-2 text-xs font-semibold text-clay-dark">{err}</p>}
          </div>
        );
      })}
      <div className="sm:col-span-2">
        <button disabled={busy} className="group inline-flex items-center gap-3 rounded-full bg-forest-800 py-2 pl-7 pr-2 text-sm font-bold text-white transition hover:bg-forest-600 active:scale-[0.97] disabled:opacity-70">
          {busy ? "Sending…" : submit}
          <span className="grid h-10 w-10 place-items-center rounded-full bg-lime text-forest-900">{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />}</span>
        </button>
      </div>
    </form>
  );
}
