import { Leaf } from "lucide-react";
import { content } from "@/data/data";

export default function Ticker() {
  const items = content.ticker.items;
  const row = [...items, ...items];
  return (
    <div className="relative z-10 -mt-px overflow-hidden bg-lime py-5 text-forest-900" aria-hidden>
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap hover:[animation-play-state:paused]">
        {[...row, ...row].map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl font-semibold sm:text-3xl">
            {t}<Leaf className="h-6 w-6 text-forest-600" strokeWidth={1.6} />
          </span>
        ))}
      </div>
    </div>
  );
}
