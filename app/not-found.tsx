import Link from "next/link";
import { chrome } from "@/data/data";
import { Button } from "@/components/ui/Button";

const n = chrome.notFound;

export default function NotFound() {
  return (
    <section className="grain relative isolate flex min-h-[80svh] items-center overflow-hidden bg-forest-900 pb-16 pt-32 text-white lg:min-h-screen">
      <div className="absolute -right-32 top-20 -z-10 h-[34rem] w-[34rem] rounded-full bg-leaf/20 blur-3xl" />
      <div className="container-x text-center">
        <p className="text-stroke font-display text-[clamp(7rem,26vw,20rem)] font-bold leading-none">404</p>
        <h1 className="-mt-4 text-4xl font-semibold sm:text-5xl">{n.titleStart} <em className="hl hl-dark">{n.titleHighlight}</em></h1>
        <p className="mx-auto mt-5 max-w-lg text-white/70">{n.descriptionLines.join(" ")}</p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
          <Button href={n.homeHref}>{n.homeButtonText}</Button>
          <Link href={n.servicesHref} className="text-sm font-semibold text-lime underline-offset-4 hover:underline">{n.servicesPrompt} →</Link>
        </div>
      </div>
    </section>
  );
}
