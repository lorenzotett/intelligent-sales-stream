import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

export type MascotPose = "wave" | "point" | "cheer" | "idle";

const MINT = "var(--sky)";
const SIDE = "var(--danger-brand)";
const INK = "var(--foreground)";

/** Arm rotation around the shoulder for each pose. 0 = raised, as in the logo. */
const ARM: Record<MascotPose, number[]> = {
  wave: [0, -16, 8, -16, 0],
  cheer: [-10, -28, -10, -28, -10],
  point: [58, 64, 58],
  idle: [96, 100, 96],
};

/**
 * The character from the Cooverly logo, drawn as vector so it can blink, wave,
 * point and look around. Purely decorative: always hidden from assistive tech.
 */
export function Mascot({
  pose = "wave",
  look = { x: 0, y: 0 },
  flip = false,
  className,
}: {
  pose?: MascotPose;
  /** Where the eyes look, each axis from -1 to 1. Motion values let the eyes follow the pointer without re-rendering. */
  look?: { x: number; y: number } | { x: MotionValue<number>; y: MotionValue<number> };
  /** Mirror the character so the arm is on the left. */
  flip?: boolean;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const quick = pose === "wave" || pose === "cheer";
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
  const sx = useSpring(mx, { stiffness: 160, damping: 16 });
  const sy = useSpring(my, { stiffness: 160, damping: 16 });
  const eyeX = useTransform(sx, (v) => v * 3.8 * (flip ? -1 : 1));
  const eyeY = useTransform(sy, (v) => v * 3.2);
  return (
    <svg viewBox="0 0 120 120" aria-hidden className={cn("overflow-visible", className)} style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <g transform="translate(3 4)">
        <rect x="25" y="31" width="62" height="62" rx="17" transform="rotate(-20 56 62)" fill={SIDE} />
      </g>
      <motion.g
        style={{ transformBox: "view-box", transformOrigin: "82px 72px" }}
        initial={false}
        animate={{ rotate: reduce ? ARM[pose][0] : ARM[pose] }}
        transition={reduce ? { duration: 0 } : { duration: quick ? 1.5 : 2.6, repeat: Infinity, repeatDelay: quick ? 1.4 : 0, ease: "easeInOut" }}
      >
        <path d="M82 72 C95 70 101 58 102 46" fill="none" stroke={MINT} strokeWidth="11" strokeLinecap="round" />
        <circle cx="103" cy="39" r="9.5" fill={MINT} />
        <circle cx="95.5" cy="33" r="4.6" fill={MINT} />
        <circle cx="103" cy="28.5" r="4.6" fill={MINT} />
        <circle cx="110.5" cy="33" r="4.6" fill={MINT} />
      </motion.g>
      <rect x="25" y="31" width="62" height="62" rx="17" transform="rotate(-20 56 62)" fill={MINT} />
      <ellipse cx="29" cy="92" rx="9.5" ry="7.5" fill={MINT} />
      <circle cx="22" cy="88" r="4.4" fill={MINT} />
      <circle cx="28" cy="85" r="4.4" fill={MINT} />
      <circle cx="35" cy="87" r="4.4" fill={MINT} />
      <motion.g style={{ x: eyeX, y: eyeY }}>
        <g className="mascot-eyes">
          <ellipse cx="48" cy="61" rx="3.4" ry="5" fill={INK} />
          <ellipse cx="66" cy="61" rx="3.4" ry="5" fill={INK} />
        </g>
        <path d={pose === "cheer" ? "M52 69 q5 7 10 0 z" : "M53 70 q4 4.6 8 0"} fill={pose === "cheer" ? INK : "none"} stroke={INK} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>
    </svg>
  );
}

/**
 * The character peeking over the top edge of whatever follows it, the way it
 * peeks out of the "o" in the logo. Place it with `absolute bottom-full`.
 */
export function MascotPeek({ pose = "wave", flip = false, className }: { pose?: MascotPose; flip?: boolean; className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  // Watch the frame, not the character: the character starts hidden below the edge.
  const seen = useInView(ref, { amount: 0.5, margin: "0px 0px -12% 0px" });
  // Tap the character and it ducks behind the edge, then pops back up.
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
        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 150, damping: 13, delay: up ? 0.15 : 0 }}
      >
        <Mascot pose={duck ? "cheer" : pose} flip={flip} className="w-full" />
      </motion.div>
    </div>
  );
}
