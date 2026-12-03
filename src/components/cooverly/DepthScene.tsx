import { motion, useScroll, useTransform } from "framer-motion";
import { useLiteMotion } from "@/hooks/use-lite-motion";

const glow = (strength: number) =>
  `radial-gradient(circle at center, color-mix(in oklab, var(--sky) ${strength}%, transparent), transparent 70%)`;

export function DepthScene() {
  const lite = useLiteMotion();
  if (lite) {
    return (
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 overflow-hidden">
        <div className="absolute -left-32 -top-24 h-[30rem] w-[30rem] rounded-full" style={{ background: glow(22) }} />
        <div className="grid3d absolute inset-x-0 bottom-0 h-1/2" />
      </div>
    );
  }
  return <DesktopDepthScene />;
}

function DesktopDepthScene() {
  const { scrollY } = useScroll();
  const fade = useTransform(scrollY, [0, 600, 1100], [1, 0.45, 0]);
  const yBack = useTransform(scrollY, [0, 900], [0, -140]);
  const yMid = useTransform(scrollY, [0, 900], [0, -260]);
  const yGrid = useTransform(scrollY, [0, 900], [0, -70]);

  return (
    <motion.div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 overflow-hidden" style={{ opacity: fade }}>
      <motion.div style={{ y: yBack }} className="absolute -left-32 -top-24 h-[30rem] w-[30rem] rounded-full">
        <div className="h-full w-full" style={{ background: glow(26) }} />
      </motion.div>
      <motion.div style={{ y: yMid }} className="absolute right-[4%] top-[30%] h-96 w-96 rounded-full">
        <div className="h-full w-full" style={{ background: glow(18) }} />
      </motion.div>
      <motion.div style={{ y: yMid }} className="dot-field absolute right-0 top-0 hidden h-64 w-72 [mask-image:radial-gradient(closest-side,black,transparent)] sm:block" />
      <motion.div style={{ y: yGrid }} className="grid3d absolute inset-x-0 bottom-0 h-1/2" />
    </motion.div>
  );
}
