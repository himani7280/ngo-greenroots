/** Decorative, softly swaying leaves — purely visual. */
const leaf = "M12 22V10M12 12C12 6 16 3 21 3c0 6-3.5 10-9 9ZM12 16c0-4-3-7-8-7 0 5 3 8 8 7Z";

export function LeafDeco({ className = "", tone = "text-leaf/30", sway = true }: { className?: string; tone?: string; sway?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className={`pointer-events-none absolute origin-bottom ${sway ? "animate-sway" : ""} ${tone} ${className}`}>
      <path d={leaf} />
    </svg>
  );
}

export function Wave({ className = "", flip = false, color = "text-cream" }: { className?: string; flip?: boolean; color?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 1440 90" preserveAspectRatio="none" className={`absolute inset-x-0 h-12 w-full sm:h-20 ${flip ? "bottom-0 rotate-180" : "top-0"} ${color} ${className}`}>
      <path fill="currentColor" d="M0 0h1440v30c-180 50-360 60-540 30S540 0 360 18 90 70 0 50z" />
    </svg>
  );
}
