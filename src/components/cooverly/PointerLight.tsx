import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useLiteMotion } from "@/hooks/use-lite-motion";

type Ripple = { id: number; x: number; y: number };

/** Fine-pointer decoration only; touch scrolling never drives this effect. */
export function PointerLight() {
  const lite = useLiteMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 75, damping: 22, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 75, damping: 22, mass: 0.5 });
  const [on, setOn] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const next = useRef(0);

  useEffect(() => {
    if (lite) return;
    let frame = 0;
    const point = { x: window.innerWidth * 0.7, y: window.innerHeight * 0.3 };
    x.set(point.x);
    y.set(point.y);
    const paint = () => {
      frame = 0;
      x.set(point.x);
      y.set(point.y);
      setOn((visible) => visible || true);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      point.x = e.clientX;
      point.y = e.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      move(e);
      next.current += 1;
      const r = { id: next.current, x: e.clientX, y: e.clientY };
      setRipples((list) => [...list.slice(-2), r]);
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [lite, x, y]);

  if (lite) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
      <motion.div
        className="pointer-light absolute left-0 top-0 -ml-56 -mt-56 h-[28rem] w-[28rem] rounded-full"
        style={{ x: sx, y: sy }}
        animate={{ opacity: on ? 1 : 0 }}
        transition={{ duration: 0.35 }}
      />
      {ripples.map((r) => (
        <motion.span
          key={r.id}
          className="absolute -ml-16 -mt-16 h-32 w-32 rounded-full border-2 border-sky"
          style={{ left: r.x, top: r.y }}
          initial={{ scale: 0.1, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          onAnimationComplete={() => setRipples((list) => list.filter((i) => i.id !== r.id))}
        />
      ))}
    </div>
  );
}
