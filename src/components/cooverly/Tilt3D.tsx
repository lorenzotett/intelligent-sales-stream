import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { ReactNode, PointerEvent } from "react";
import { useLiteMotion } from "@/hooks/use-lite-motion";

/** `depth` lets the card lean in and out of the page as it scrolls past (CSS scroll timeline). */
export function Tilt3D({ children, className, max = 10, depth = true }: { children: ReactNode; className?: string; max?: number; depth?: boolean }) {
  const lite = useLiteMotion();
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rx = useSpring(useTransform(y, [0, 1], [max, -max]), { stiffness: 180, damping: 22 });
  const ry = useSpring(useTransform(x, [0, 1], [-max, max]), { stiffness: 180, damping: 22 });
  if (lite) return <div className={className}>{children}</div>;

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width);
    y.set((e.clientY - r.top) / r.height);
  };
  const leave = () => { x.set(0.5); y.set(0.5); };
  return (
    <div className={`${depth ? "scroll-depth " : ""}${className ?? ""}`} style={{ perspective: 1100 }} onPointerMove={move} onPointerLeave={leave}>
      <motion.div className="relative h-full" style={{ rotateX: rx, rotateY: ry }}>
        {children}
      </motion.div>
    </div>
  );
}
