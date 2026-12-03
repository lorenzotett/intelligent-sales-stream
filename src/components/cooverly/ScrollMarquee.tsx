import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useLiteMotion } from "@/hooks/use-lite-motion";

type Words = { words: readonly string[] };
const rowClass = "flex w-max items-center gap-6 whitespace-nowrap font-display text-[clamp(2.75rem,9vw,7rem)] font-extrabold leading-none sm:gap-10";

export function ScrollMarquee({ words }: Words) {
  const lite = useLiteMotion();
  return lite ? <LiteMarquee words={words} /> : <DesktopMarquee words={words} />;
}

function WordsRow({ words, className }: { words: readonly string[]; className: string }) {
  const row = [...words, ...words, ...words];
  return (
    <div className={className}>
      {row.map((w, i) => <span key={i} className="flex items-center gap-6 sm:gap-10">{w}<span className="h-3 w-3 rounded-full bg-current sm:h-4 sm:w-4" /></span>)}
    </div>
  );
}

function LiteMarquee({ words }: Words) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { margin: "120px 0px 120px 0px" });
  return (
    <div ref={ref} aria-hidden className={`select-none overflow-hidden border-y border-border py-8 ${seen ? "" : "motion-paused"}`}>
      <WordsRow words={words} className={`${rowClass} marquee-drift text-foreground`} />
      <WordsRow words={words} className={`${rowClass} marquee-drift marquee-reverse mt-3 text-sky`} />
    </div>
  );
}

function DesktopMarquee({ words }: Words) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { margin: "160px 0px 160px 0px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const a = useTransform(scrollYProgress, [0, 1], ["2%", "-32%"]);
  const b = useTransform(scrollYProgress, [0, 1], ["-32%", "2%"]);
  return (
    <div ref={ref} aria-hidden className="relative select-none overflow-hidden border-y border-border py-8 sm:py-12">
      <motion.div style={{ x: a }} className={`${rowClass} text-foreground ${seen ? "will-change-transform" : ""}`}>
        <WordsRow words={words} className="contents" />
      </motion.div>
      <motion.div style={{ x: b }} className={`${rowClass} mt-3 text-sky ${seen ? "will-change-transform" : ""} sm:mt-5`}>
        <WordsRow words={words} className="contents" />
      </motion.div>
    </div>
  );
}
