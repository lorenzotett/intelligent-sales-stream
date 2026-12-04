import { useReducedMotion } from "framer-motion";

/**
 * True only for visitors who asked for reduced motion. Phones get the full
 * scroll effects: they are transform/opacity only, so they stay smooth.
 */
export function useLiteMotion() {
  return !!useReducedMotion();
}
