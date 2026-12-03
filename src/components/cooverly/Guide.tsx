import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { AnimatePresence, motion, useAnimationControls, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import { WHATSAPP_HREF, type SiteCopy } from "@/i18n/site";
import { Mascot, type MascotPose } from "./Mascot";

type TipKey = keyof SiteCopy["guide"]["tips"];

const ROUTE_TIP: Record<string, TipKey> = {
  "/": "hero",
  "/approach": "approach",
  "/method": "methodPage",
  "/about": "about",
  "/contact": "contact",
  "/privacy": "privacy",
  "/blog": "blog",
};
const POSE: Partial<Record<TipKey, MascotPose>> = { hero: "wave", closing: "cheer", film: "idle", quiz: "cheer" };
const MUTE_KEY = "cooverly-guide-muted";
const COOKIE_KEY = "cooverly-cookie-consent";
const SHOW_MS = 9000;
const SHOW_MS_PHONE = 5000;

const SPARKS = ["bg-sky", "bg-foreground", "bg-danger-brand"] as const;

/** Sparks thrown out when Jerry is tapped, dropped or reaches the end of the page. */
function Burst() {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0">
      {Array.from({ length: 12 }, (_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        const reach = 44 + (i % 3) * 14;
        return (
          <motion.span
            key={i}
            className={`absolute left-1/2 top-1/2 -ml-1 -mt-1 h-2 w-2 rounded-full ${SPARKS[i % 3] ?? "bg-sky"}`}
            initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
            animate={{ x: Math.cos(angle) * reach, y: Math.sin(angle) * reach - 10, scale: [0.4, 1.3, 0.2], opacity: [1, 1, 0] }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        );
      })}
    </span>
  );
}

/**
 * The logo character as a companion: it stays in the corner, follows the scroll,
 * and explains the section you are reading. Sections opt in with `data-guide`.
 */
export function Guide() {
  const { t } = useLang();
  const g = t.guide;
  const reduce = useReducedMotion();
  const { pathname } = useLocation();
  const fallback = ROUTE_TIP[pathname] ?? "hero";
  const [tip, setTip] = useState<TipKey>(fallback);
  const [bubble, setBubble] = useState(false);
  const [menu, setMenu] = useState(false);
  const [muted, setMuted] = useState(false);
  const [lifted, setLifted] = useState(false);
  const [hot, setHot] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [burst, setBurst] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLButtonElement>(null);
  const dragged = useRef(false);
  const pointerAt = useRef(0);
  const celebrated = useRef(false);
  const hop = useAnimationControls();
  const lookX = useMotionValue(-1);
  const lookY = useMotionValue(0);
  const turn = useSpring(0, { stiffness: 140, damping: 16 });

  const { scrollY, scrollYProgress } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 120, damping: 22 });
  const rotateX = useTransform(velocity, [-2500, 0, 2500], [28, 0, -28]);
  const rotateZ = useTransform(velocity, [-2500, 0, 2500], [-10, 0, 10]);
  const lean = useTransform(velocity, [-2500, 0, 2500], [-10, 0, 10]);
  const ring = useSpring(scrollYProgress, { stiffness: 140, damping: 26 });

  const celebrate = () => {
    if (reduce) return;
    setBurst((n) => n + 1);
    void hop.start({ y: [0, -22, 0, -8, 0], scaleY: [1, 1.12, 0.86, 1.04, 1], transition: { duration: 0.7, ease: "easeOut" } });
  };

  // Reaching the end of a long page earns a small celebration, once per visit to the bottom.
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v < 0.6) celebrated.current = false;
    if (v > 0.985 && !celebrated.current && document.documentElement.scrollHeight > window.innerHeight * 1.5) {
      celebrated.current = true;
      celebrate();
    }
  });

  // Jerry's eyes and body follow the pointer or the last touch, and he perks up over links and buttons.
  useEffect(() => {
    const follow = (e: PointerEvent) => {
      const el = body.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const dist = Math.hypot(dx, dy) || 1;
      const pull = Math.min(1, dist / 140);
      lookX.set((dx / dist) * pull);
      lookY.set((dy / dist) * pull);
      turn.set(Math.max(-1, Math.min(1, dx / 320)) * 22);
      pointerAt.current = performance.now();
      const target = e.target instanceof Element ? e.target.closest("a, button") : null;
      setHot(!!target && !root.current?.contains(target));
    };
    const rest = () => { turn.set(0); setHot(false); };
    window.addEventListener("pointermove", follow, { passive: true });
    window.addEventListener("pointerdown", follow, { passive: true });
    window.addEventListener("pointerup", rest, { passive: true });
    document.addEventListener("pointerleave", rest);
    return () => {
      window.removeEventListener("pointermove", follow);
      window.removeEventListener("pointerdown", follow);
      window.removeEventListener("pointerup", rest);
      document.removeEventListener("pointerleave", rest);
    };
  }, [lookX, lookY, turn]);

  // Stored choices are read after hydration so server and client render the same thing.
  useEffect(() => {
    try {
      setMuted(window.sessionStorage.getItem(MUTE_KEY) === "1");
      setLifted(!window.localStorage.getItem(COOKIE_KEY));
    } catch { /* storage unavailable: keep defaults */ }
    const onClick = () => {
      try { setLifted(!window.localStorage.getItem(COOKIE_KEY)); } catch { /* noop */ }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Which section is under the reader's eyes.
  useEffect(() => {
    let frame = 0;
    let last = window.scrollY;
    const measure = () => {
      frame = 0;
      const line = window.innerHeight * 0.55;
      let found: TipKey = fallback;
      document.querySelectorAll<HTMLElement>("[data-guide]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= line && r.bottom >= line) found = el.dataset["guide"] as TipKey;
      });
      setTip(found);
      // With no pointer around (a phone mid-scroll), the eyes follow the direction of travel.
      if (Math.abs(window.scrollY - last) > 4 && performance.now() - pointerAt.current > 1200) {
        lookX.set(-0.8);
        lookY.set(window.scrollY > last ? 0.8 : -0.8);
      }
      last = window.scrollY;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(measure); };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [fallback, lookX, lookY]);

  // A new section brings a new tip, which steps back after a few seconds.
  useEffect(() => {
    if (muted) return;
    const show = window.setTimeout(() => setBubble(true), 500);
    // On a phone the tip sits over the text, so it steps back sooner.
    const ms = window.matchMedia("(min-width: 640px)").matches ? SHOW_MS : SHOW_MS_PHONE;
    const hide = window.setTimeout(() => setBubble(false), 500 + ms);
    return () => { window.clearTimeout(show); window.clearTimeout(hide); };
  }, [tip, muted]);

  useEffect(() => { setMenu(false); }, [pathname]);
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    const onDown = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setMenu(false); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("pointerdown", onDown); };
  }, [menu]);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    setBubble(!next);
    try { window.sessionStorage.setItem(MUTE_KEY, next ? "1" : "0"); } catch { /* noop */ }
  };

  const text = g.tips[tip] ?? g.tips[fallback];
  const pose: MascotPose = menu ? "wave" : dragging || hot ? "cheer" : POSE[tip] ?? "point";
  const press = () => {
    // A drag ends with a click too: that one must not open the menu.
    if (dragged.current) { dragged.current = false; return; }
    setMenu((m) => !m);
    celebrate();
  };
  const linkCls = "flex min-h-11 items-center justify-between gap-3 rounded-xl px-3 py-2 text-[15px] font-medium transition-colors hover:bg-sky/20";

  return (
    <div
      ref={root}
      className={`pointer-events-none fixed right-3 z-30 flex flex-col items-end gap-2 transition-[bottom] duration-500 sm:right-5 ${lifted ? "bottom-48 sm:bottom-32 xl:bottom-5" : "bottom-3 sm:bottom-5"}`}
    >
      <AnimatePresence mode="wait">
        {menu ? (
          <motion.div
            key="menu" id="guide-menu" role="dialog" aria-label={g.label}
            initial={{ opacity: 0, y: 12, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="pointer-events-auto w-[min(19rem,calc(100vw-1.5rem))] origin-bottom-right rounded-2xl border border-border bg-card p-3 shadow-[var(--shadow-lift)]"
          >
            <div className="flex items-center justify-between gap-2 px-2 pb-2">
              <p className="font-display text-base font-bold">{g.menu}</p>
              <button type="button" onClick={() => setMenu(false)} aria-label={g.close} className="grid h-9 w-9 place-items-center rounded-full hover:bg-muted"><X className="h-4 w-4" /></button>
            </div>
            <a href="/#quiz" onClick={() => setMenu(false)} className={linkCls}>{g.links.quiz}<ArrowRight className="h-4 w-4 shrink-0 text-sky-deep" /></a>
            <Link to="/method" className={linkCls}>{g.links.method}<ArrowRight className="h-4 w-4 shrink-0 text-sky-deep" /></Link>
            <Link to="/contact" className={linkCls}>{g.links.contact}<ArrowRight className="h-4 w-4 shrink-0 text-sky-deep" /></Link>
            <a href={WHATSAPP_HREF} target="_blank" rel="noreferrer" className={linkCls}>{g.links.whatsapp}<ArrowRight className="h-4 w-4 shrink-0 text-sky-deep" /></a>
            <button type="button" onClick={toggleMute} className="mt-1 w-full rounded-xl border-t border-border px-3 pt-3 pb-1 text-left text-[13px] text-muted-foreground hover:text-foreground">
              {muted ? g.unmute : g.mute}
            </button>
          </motion.div>
        ) : bubble && !muted ? (
          <motion.div
            key={tip}
            initial={{ opacity: 0, y: 10, scale: 0.9, rotateX: reduce ? 0 : -35 }} animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }} exit={{ opacity: 0, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 240, damping: 20 }}
            style={{ transformPerspective: 600 }}
            className="pointer-events-auto relative mr-2 w-[min(17rem,calc(100vw-2rem))] origin-bottom-right rounded-2xl rounded-br-md border border-border bg-card py-3 pl-4 pr-9 shadow-[var(--shadow-lift)]"
          >
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-sky-deep">{g.label}</p>
            <p className="mt-1 text-[15px] leading-snug">{text}</p>
            {tip === "closing" && (
              <Link to="/contact" className="mt-2 inline-flex items-center gap-1 text-[14px] font-semibold underline decoration-sky decoration-2 underline-offset-4">{g.links.contact}<ArrowRight className="h-3.5 w-3.5" /></Link>
            )}
            <button type="button" onClick={() => setBubble(false)} aria-label={g.dismiss} className="absolute right-1 top-1 grid h-8 w-8 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"><X className="h-3.5 w-3.5" /></button>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.div
        style={{ perspective: 500 }}
        className="pointer-events-auto relative touch-none"
        drag={!reduce} dragSnapToOrigin dragElastic={0.5} dragConstraints={{ top: -260, left: -240, right: 12, bottom: 12 }}
        dragTransition={{ bounceStiffness: 260, bounceDamping: 14 }}
        whileDrag={{ scale: 1.18 }}
        onDragStart={() => { dragged.current = true; setDragging(true); setMenu(false); }}
        onDragEnd={() => { setDragging(false); celebrate(); window.setTimeout(() => { dragged.current = false; }, 80); }}
      >
        <span aria-hidden className={`absolute -bottom-2 left-1/2 h-2.5 w-11 -translate-x-1/2 rounded-full bg-foreground/20 blur-[3px] ${reduce ? "" : "mascot-shadow"}`} />
        {!reduce && (
          <motion.span
            key={tip} aria-hidden
            className="absolute inset-0 rounded-full border-2 border-sky"
            initial={{ scale: 1, opacity: 0.7 }} animate={{ scale: 1.9, opacity: 0 }} transition={{ duration: 1.1, ease: "easeOut" }}
          />
        )}
        {burst > 0 && <Burst key={burst} />}
        <motion.button
          ref={body}
          type="button" onClick={press} aria-label={menu ? g.close : g.open} aria-expanded={menu} aria-controls="guide-menu"
          style={reduce ? undefined : { rotateX, rotateY: turn, rotateZ, y: lean }}
          whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.94 }}
          className="pointer-events-auto relative grid h-16 w-16 cursor-grab place-items-center rounded-full border border-border bg-card shadow-[var(--shadow-lift)] active:cursor-grabbing sm:h-20 sm:w-20"
        >
          <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 h-full w-full -rotate-90">
            <motion.circle cx="50" cy="50" r="47" fill="none" stroke="var(--sky)" strokeWidth="4" strokeLinecap="round" style={{ pathLength: ring }} />
          </svg>
          <motion.span key={tip} className="block w-[82%]" initial={reduce ? false : { scale: 0.7, rotateY: -90 }} animate={{ scale: 1, rotateY: 0 }} transition={{ type: "spring", stiffness: 220, damping: 14 }}>
            <motion.span className="block" animate={hop}>
              <span className={reduce ? "block" : "mascot-float block"}>
                <Mascot pose={pose} flip look={{ x: lookX, y: lookY }} />
              </span>
            </motion.span>
          </motion.span>
        </motion.button>
      </motion.div>
    </div>
  );
}
