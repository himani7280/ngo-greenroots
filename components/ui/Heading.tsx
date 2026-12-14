import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Hl({ text, highlight }: { text: string; highlight?: string }) {
  if (!highlight || !text.includes(highlight)) return <>{text}</>;
  const [a, b] = text.split(highlight);
  return (
    <>
      {a}
      <em className="hl not-italic-fallback">{highlight}</em>
      {b}
    </>
  );
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center justify-center gap-2.5 rounded-full px-5 py-2 text-[13px] font-bold uppercase tracking-[0.18em] sm:text-sm ${
        light ? "bg-white/10 text-lime ring-1 ring-white/15" : "bg-mint text-forest-600"
      }`}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 22V10M12 12C12 6 16 3 21 3c0 6-3.5 10-9 9ZM12 16c0-4-3-7-8-7 0 5 3 8 8 7Z" fill="currentColor" stroke="currentColor" strokeWidth="1" /></svg>
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow, title, highlight, description, align = "left", light = false, className = "", as: Tag = "h2",
}: {
  eyebrow?: string; title: string; highlight?: string; description?: string; align?: "left" | "center"; light?: boolean; className?: string; as?: "h1" | "h2";
}) {
  const center = true; void align;
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${light ? "on-dark" : ""} ${className}`}>
      {eyebrow && (
        <Reveal distance={16} className="flex justify-center">
          <Eyebrow light={light}>{eyebrow}</Eyebrow>
        </Reveal>
      )}
      <Reveal delay={0.08}>
        <Tag className={`mt-5 text-[clamp(2rem,4.6vw,3.6rem)] font-semibold ${light ? "text-white" : "text-forest-900"}`}>
          <Hl text={title} highlight={highlight} />
        </Tag>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p className={`mt-5 text-lg leading-relaxed ${light ? "text-white/75" : "text-ink/70"} ${center ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>{description}</p>
        </Reveal>
      )}
    </div>
  );
}
