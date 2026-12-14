import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa6";

const map: Record<string, React.ComponentType<{ className?: string }>> = {
  Instagram: FaInstagram, Facebook: FaFacebookF, YouTube: FaYoutube, LinkedIn: FaLinkedinIn,
};

export function Social({ platform, href, className = "" }: { platform: string; href: string; className?: string }) {
  const I = map[platform] ?? FaInstagram;
  return (
    <a
      href={href} target="_blank" rel="noopener noreferrer" aria-label={platform}
      className={`grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white/80 transition-all duration-300 hover:-translate-y-1 hover:border-lime hover:bg-lime hover:text-forest-900 ${className}`}
    >
      <I className="h-4 w-4" />
    </a>
  );
}
