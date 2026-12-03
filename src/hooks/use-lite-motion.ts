import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/** Use the lighter motion path on touch/small screens and for reduced motion. */
export function useLiteMotion() {
  const reduce = useReducedMotion();
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px), (pointer: coarse)");
    const update = () => setCompact(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduce || compact;
}
