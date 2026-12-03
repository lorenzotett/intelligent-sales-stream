import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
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
};
const POSE: Partial<Record<TipKey, MascotPose>> = { hero: "wave", closing: "cheer", film: "idle", quiz: "cheer" };
const MUTE_KEY = "cooverly-guide-muted";
const COOKIE_KEY = "cooverly-cookie-consent";
const SHOW_MS = 9000;
const SHOW_MS_PHONE = 5000;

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
  const [down, setDown] = useState(true);
  const root = useRef<HTMLDivElement>(null);

  const { scrollY, scrollYProgress } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 120, damping: 22 });
  const rotateX = useTransform(velocity, [-2500, 0, 2500], [28, 0, -28]);
  const rotateZ = useTransform(velocity, [-2500, 0, 2500], [-10, 0, 10]);
  const lean = useTransform(velocity, [-2500, 0, 2500], [-10, 0, 10]);
  const ring = useSpring(scrollYProgress, { stiffness: 140, damping: 26 });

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
      if (Math.abs(window.scrollY - last) > 4) setDown(window.scrollY > last);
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
  }, [fallback]);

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
  const pose: MascotPose = menu ? "wave" : POSE[tip] ?? "point";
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

      <div style={{ perspective: 500 }}>
        <motion.button
          type="button" onClick={() => setMenu((m) => !m)} aria-label={menu ? g.close : g.open} aria-expanded={menu} aria-controls="guide-menu"
          style={reduce ? undefined : { rotateX, rotateZ, y: lean }}
          whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.94 }}
          className="pointer-events-auto relative grid h-16 w-16 place-items-center rounded-full border border-border bg-card shadow-[var(--shadow-lift)] sm:h-20 sm:w-20"
        >
          <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 h-full w-full -rotate-90">
            <motion.circle cx="50" cy="50" r="47" fill="none" stroke="var(--sky)" strokeWidth="4" strokeLinecap="round" style={{ pathLength: ring }} />
          </svg>
          <motion.span key={tip} className="block w-[82%]" initial={reduce ? false : { scale: 0.7, rotateY: -90 }} animate={{ scale: 1, rotateY: 0 }} transition={{ type: "spring", stiffness: 220, damping: 14 }}>
            <span className={reduce ? "block" : "mascot-float block"}>
              <Mascot pose={pose} flip look={{ x: menu ? 0 : -1, y: menu ? 0 : down ? 0.8 : -0.8 }} />
            </span>
          </motion.span>
        </motion.button>
      </div>
    </div>
  );
}
