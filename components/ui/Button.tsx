import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "lime" | "dark" | "light" | "outline" | "outline-dark" | "clay";

const styles: Record<Variant, string> = {
  lime: "bg-lime text-forest-900 hover:bg-white",
  dark: "bg-forest-800 text-white hover:bg-forest-600",
  light: "bg-white text-forest-900 hover:bg-lime",
  clay: "bg-clay text-white hover:bg-clay-dark",
  outline: "border border-white/60 bg-black/25 text-white backdrop-blur-md hover:bg-white hover:text-forest-900",
  "outline-dark": "border border-forest-800/25 text-forest-900 hover:bg-forest-800 hover:text-white",
};
const dot: Record<Variant, string> = {
  lime: "bg-forest-900 text-lime", dark: "bg-lime text-forest-900", light: "bg-forest-900 text-lime",
  clay: "bg-white text-clay", outline: "bg-white text-forest-900", "outline-dark": "bg-forest-800 text-white",
};

export function Button({
  href, children, variant = "lime", className = "", arrow = true, type, onClick, disabled,
}: {
  href?: string; children: ReactNode; variant?: Variant; className?: string; arrow?: boolean;
  type?: "button" | "submit"; onClick?: () => void; disabled?: boolean;
}) {
  const cls = `group inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 text-sm font-bold transition-all duration-300 active:scale-[0.97] disabled:opacity-60 ${styles[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {arrow && (
        <span className={`grid h-9 w-9 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${dot[variant]}`}>
          <ArrowUpRight className="h-4 w-4" />
        </span>
      )}
    </>
  );
  if (href) return <Link href={href} className={cls}>{inner}</Link>;
  return <button type={type ?? "button"} onClick={onClick} disabled={disabled} className={cls}>{inner}</button>;
}
