import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Img } from "@/components/ui/Img";

type Person = { slug: string; name: string; role: string; image: string; quote?: string };

const blobs = ["bg-lime/80", "bg-[#f6b98a]", "bg-[#7fd0d2]", "bg-[#f19a86]"];

/** Orbit portrait: organic photo blob, tilted colour backdrop, orbiting dot, floating name plate. */
export function TeamCard({ m, i = 0 }: { m: Person; i?: number }) {
  return (
    <Link href={`/ourTeam/${m.slug}`} className="group relative block">
      <div className="relative mx-auto aspect-[4/5] w-full max-w-[17rem]">
        <div aria-hidden className={`absolute inset-3 -rotate-6 rounded-[46%_54%_50%_50%/54%_46%_54%_46%] ${blobs[i % blobs.length]} transition-transform duration-700 group-hover:rotate-6 group-hover:scale-105`} />
        <div aria-hidden className="absolute -inset-2 animate-spin-slow" style={{ animationDuration: `${22 + (i % 3) * 6}s` }}>
          <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-forest-800 ring-4 ring-white/70" />
          <span className="absolute inset-0 rounded-[48%_52%_50%_50%/52%_48%_52%_48%] border border-dashed border-forest-900/25" />
        </div>
        <div className="absolute inset-4 overflow-hidden rounded-[55%_45%_52%_48%/48%_54%_46%_52%] border-[5px] border-white bg-mint shadow-lift transition-all duration-700 group-hover:-translate-y-2 group-hover:rounded-[46%_54%_44%_56%/56%_44%_56%_44%]">
          <div className="absolute inset-0 transition-transform duration-[900ms] group-hover:scale-110"><Img src={m.image} alt={m.name} sizes="(max-width:640px) 45vw, 280px" className="object-top" /></div>
        </div>
        <div className="absolute inset-x-0 -bottom-5 z-10 mx-auto flex w-[92%] items-center justify-between gap-2 rounded-full bg-white/90 py-2 pl-5 pr-2 shadow-lift ring-1 ring-white backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-1.5">
          <span className="min-w-0">
            <span className="block truncate text-[15px] font-bold leading-tight text-forest-900">{m.name}</span>
            <span className="block truncate text-xs text-forest-500">{m.role}</span>
          </span>
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-forest-800 text-lime transition-all duration-300 group-hover:rotate-45 group-hover:bg-lime group-hover:text-forest-900"><ArrowUpRight className="h-4 w-4" /></span>
        </div>
      </div>
    </Link>
  );
}
