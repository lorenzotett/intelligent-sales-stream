import { useInView, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";

/** Native CSS transforms keep entrances off the JavaScript animation loop. */
export function Reveal({
  children,
  className,
  delay = 0,
  depth = 1,
  from,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** 0 = almost flat, 1 = full 3D swing. */
  depth?: number;
  /** Swing in from one side instead of straight up. */
  from?: "left" | "right";
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.12, margin: "0px 0px -36px" });
  if (reduce) return <div className={className}>{children}</div>;

  const side = from === "left" ? -1 : from === "right" ? 1 : 0;
  const hidden = `perspective(1000px) translate3d(${44 * side}px, ${52 * depth}px, 0) rotateX(${16 * depth}deg) rotateY(${-14 * side}deg) scale(.93)`;
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: seen ? 1 : 0,
        transform: seen ? "none" : hidden,
        transitionProperty: "transform, opacity",
        transitionDuration: "700ms, 450ms",
        transitionTimingFunction: "cubic-bezier(.22,1,.36,1), ease-out",
        transitionDelay: `${delay}s, ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}
