import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { useLiteMotion } from "@/hooks/use-lite-motion";

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  /** Pixels of drift across the full scroll pass. Positive = lags behind. */
  speed?: number;
};

export function Parallax(props: ParallaxProps) {
  const lite = useLiteMotion();
  if (lite) return <div className={props.className}>{props.children}</div>;
  return <DesktopParallax {...props} />;
}

function DesktopParallax({ children, className, speed = 40 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);
  return <motion.div ref={ref} className={`relative ${className ?? ""}`} style={{ y }}>{children}</motion.div>;
}
