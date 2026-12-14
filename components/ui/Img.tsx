import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/** Fill-mode image: parent must be `relative` with a size. Quality 85 for crisp HD output. */
export function Img({ src, alt, className = "", sizes = "(max-width: 768px) 100vw, 50vw", priority }: Props) {
  return <Image src={src} alt={alt} fill sizes={sizes} quality={80} priority={priority} className={`object-cover ${className}`} />;
}
