import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/**
 * Two rows of oversized words that slide in opposite directions as the page
 * scrolls. Decorative: the same words are already readable in the hero map.
 */
export function ScrollMarquee({ words }: { words: readonly string[] }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const a = useTransform(scrollYProgress, [0, 1], ["2%", "-32%"]);
  const b = useTransform(scrollYProgress, [0, 1], ["-32%", "2%"]);
  const row = [...words, ...words, ...words];
  const cls = "flex w-max items-center gap-6 whitespace-nowrap font-display text-[clamp(2.75rem,9vw,7rem)] font-extrabold leading-none sm:gap-10";
  return (
    <div ref={ref} aria-hidden className="select-none overflow-hidden border-y border-border py-8 sm:py-12">
      <motion.div style={{ x: reduce ? 0 : a }} className={`${cls} text-foreground will-change-transform`}>
        {row.map((w, i) => <span key={i} className="flex items-center gap-6 sm:gap-10">{w}<span className="h-3 w-3 rounded-full bg-sky sm:h-4 sm:w-4" /></span>)}
      </motion.div>
      <motion.div style={{ x: reduce ? 0 : b }} className={`${cls} mt-3 text-sky will-change-transform sm:mt-5`}>
        {row.map((w, i) => <span key={i} className="flex items-center gap-6 sm:gap-10">{w}<span className="h-3 w-3 rounded-full bg-foreground sm:h-4 sm:w-4" /></span>)}
      </motion.div>
    </div>
  );
}
