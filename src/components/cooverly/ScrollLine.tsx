import { useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

/** A native, one-shot line drawing: no scroll measurement after it appears. */
export function ScrollLine({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  return (
    <div ref={ref} aria-hidden className={`h-0.5 overflow-hidden rounded-full bg-current/15 ${className}`}>
      <div
        className="h-full origin-left bg-sky"
        style={{
          transform: `scaleX(${reduce || seen ? 1 : 0})`,
          transition: reduce ? undefined : "transform 420ms cubic-bezier(.22,1,.36,1)",
        }}
      />
    </div>
  );
}
