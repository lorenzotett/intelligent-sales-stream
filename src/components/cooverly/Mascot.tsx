import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

export type MascotPose = "wave" | "point" | "cheer" | "idle";

const MINT = "var(--sky)";
const SIDE = "var(--danger-brand)";
const INK = "var(--foreground)";
const ARM: Record<MascotPose, number> = { wave: 0, cheer: -10, point: 58, idle: 96 };

/**
 * Jerry's body is a static vector; only HTML eye layers move. Animating SVG
 * paths forced layout on every frame, while these layers stay composited.
 */
export function Mascot({
  pose = "wave",
  look = { x: 0, y: 0 },
  flip = false,
  active = true,
  className,
}: {
  pose?: MascotPose;
  look?: { x: number; y: number } | { x: MotionValue<number>; y: MotionValue<number> };
  flip?: boolean;
  active?: boolean;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const lx = look.x;
  const ly = look.y;
  useEffect(() => {
    if (typeof lx === "number" || typeof ly === "number") {
      if (typeof lx === "number") mx.set(lx);
      if (typeof ly === "number") my.set(ly);
      return;
    }
    mx.set(lx.get());
    my.set(ly.get());
    const offX = lx.on("change", (v) => mx.set(v));
    const offY = ly.on("change", (v) => my.set(v));
    return () => { offX(); offY(); };
  }, [lx, ly, mx, my]);
  const sx = useSpring(mx, { stiffness: 180, damping: 22 });
  const sy = useSpring(my, { stiffness: 180, damping: 22 });
  const eyeX = useTransform(sx, (v) => v * 2.4 * (flip ? -1 : 1));
  const eyeY = useTransform(sy, (v) => v * 2);
  const eyeMotion = reduce || !active ? undefined : { x: eyeX, y: eyeY };
  const eyeClass = "absolute top-[46%] h-[8.3%] w-[5.7%] rounded-full bg-foreground";

  return (
    <span className={cn("relative block aspect-square", className)} style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <svg viewBox="0 0 120 120" aria-hidden className="block h-auto w-full overflow-visible">
        <g transform="translate(3 4)">
          <rect x="25" y="31" width="62" height="62" rx="17" transform="rotate(-20 56 62)" fill={SIDE} />
        </g>
        <g transform={`rotate(${ARM[pose]} 82 72)`}>
          <path d="M82 72 C95 70 101 58 102 46" fill="none" stroke={MINT} strokeWidth="11" strokeLinecap="round" />
          <circle cx="103" cy="39" r="9.5" fill={MINT} />
          <circle cx="95.5" cy="33" r="4.6" fill={MINT} />
          <circle cx="103" cy="28.5" r="4.6" fill={MINT} />
          <circle cx="110.5" cy="33" r="4.6" fill={MINT} />
        </g>
        <rect x="25" y="31" width="62" height="62" rx="17" transform="rotate(-20 56 62)" fill={MINT} />
        <ellipse cx="29" cy="92" rx="9.5" ry="7.5" fill={MINT} />
        <circle cx="22" cy="88" r="4.4" fill={MINT} />
        <circle cx="28" cy="85" r="4.4" fill={MINT} />
        <circle cx="35" cy="87" r="4.4" fill={MINT} />
        <path d={pose === "cheer" ? "M52 69 q5 7 10 0 z" : "M53 70 q4 4.6 8 0"} fill={pose === "cheer" ? INK : "none"} stroke={INK} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <motion.span aria-hidden className="pointer-events-none absolute inset-0" style={eyeMotion}>
        <span className={`${eyeClass} left-[37.15%] ${reduce || !active ? "" : "mascot-eyes"}`} />
        <span className={`${eyeClass} left-[52.15%] ${reduce || !active ? "" : "mascot-eyes"}`} />
      </motion.span>
    </span>
  );
}

/** Jerry peeks over the top edge of the following card. */
export function MascotPeek({ pose = "wave", flip = false, className }: { pose?: MascotPose; flip?: boolean; className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0.5, margin: "0px 0px -12% 0px" });
  const [duck, setDuck] = useState(false);
  useEffect(() => {
    if (!duck) return;
    const back = window.setTimeout(() => setDuck(false), 700);
    return () => window.clearTimeout(back);
  }, [duck]);
  const up = (seen || !!reduce) && !duck;
  return (
    <div ref={ref} aria-hidden onPointerDown={() => setDuck(true)} className={cn("h-16 w-24 cursor-pointer overflow-hidden sm:h-20 sm:w-28", className)}>
      <motion.div
        initial={false}
        animate={{ y: up ? "0%" : "100%", rotate: up ? 0 : flip ? 14 : -14 }}
        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 170, damping: 20, delay: up ? 0.1 : 0 }}
      >
        <Mascot pose={duck ? "cheer" : pose} flip={flip} active={seen} className="w-full" />
      </motion.div>
    </div>
  );
}
