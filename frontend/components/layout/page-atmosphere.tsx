import Image from "next/image";

/**
 * Subtle atmospheric header backdrop for inner pages, connecting them visually
 * to the homepage hero landscape while smoothly fading into the page surface.
 */
export function PageAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[340px] overflow-hidden select-none"
    >
      <Image
        src="/images/hero-landscape.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-[center_60%] opacity-25 blur-[2px] saturate-75 dark:opacity-20 dark:brightness-50"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background" />
    </div>
  );
}
