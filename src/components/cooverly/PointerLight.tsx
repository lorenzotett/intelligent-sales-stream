import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

type Ripple = { id: number; x: number; y: number };

/**
 * A soft mint light that follows the pointer or the last touch, plus a ring
 * where the visitor taps. Decorative only: it never catches clicks.
 */
export function PointerLight() {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 60, damping: 18, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 60, damping: 18, mass: 0.6 });
  const [on, setOn] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const next = useRef(0);

  useEffect(() => {
    if (reduce) return;
    x.set(window.innerWidth * 0.7);
    y.set(window.innerHeight * 0.3);
    const move = (e: PointerEvent) => { x.set(e.clientX); y.set(e.clientY); setOn(true); };
    const down = (e: PointerEvent) => {
      move(e);
      next.current += 1;
      const r = { id: next.current, x: e.clientX, y: e.clientY };
      setRipples((list) => [...list.slice(-3), r]);
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    return () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerdown", down); };
  }, [reduce, x, y]);

  if (reduce) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
      <motion.div
        className="pointer-light absolute left-0 top-0 -ml-56 -mt-56 h-[28rem] w-[28rem] rounded-full"
        style={{ x: sx, y: sy }}
        animate={{ opacity: on ? 1 : 0 }}
        transition={{ duration: 0.6 }}
      />
      {ripples.map((r) => (
        <motion.span
          key={r.id}
          className="absolute -ml-16 -mt-16 h-32 w-32 rounded-full border-2 border-sky"
          style={{ left: r.x, top: r.y }}
          initial={{ scale: 0.1, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 0 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          onAnimationComplete={() => setRipples((list) => list.filter((i) => i.id !== r.id))}
        />
      ))}
    </div>
  );
}
