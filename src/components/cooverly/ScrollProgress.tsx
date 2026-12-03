import { motion, useScroll } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden
      style={{ scaleX: scrollYProgress }}
      className="progress-glow fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-sky"
    />
  );
}
