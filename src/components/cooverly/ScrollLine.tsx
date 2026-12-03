import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";

/** A thin line that draws itself from left to right while its block scrolls through the screen. */
export function ScrollLine({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 90%", "start 35%"] });
  const scaleX = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), { stiffness: 120, damping: 24 });
  return (
    <div ref={ref} aria-hidden className={`h-0.5 overflow-hidden rounded-full bg-current/15 ${className}`}>
      <motion.div style={{ scaleX: reduce ? 1 : scaleX }} className="h-full origin-left bg-sky" />
    </div>
  );
}
