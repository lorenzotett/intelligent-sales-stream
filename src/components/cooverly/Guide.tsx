import { useEffect, useRef, useState } from "react";
import { COOKIE_KEY } from "./CookieBanner";
import { Link, useLocation } from "@tanstack/react-router";
import { AnimatePresence, motion, useAnimationControls, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import { WHATSAPP_HREF, type SiteCopy } from "@/i18n/site";
import { Mascot, type MascotPose } from "./Mascot";

type TipKey = keyof SiteCopy["guide"]["tips"];
type LinkKey = keyof SiteCopy["guide"]["links"];

/** What Jerry suggests doing next, section by section. */
const NEXT: Partial<Record<TipKey, LinkKey>> = {
  who: "quiz", capabilities: "method", method: "method", investment: "contact", after: "contact",
  faq: "whatsapp", closing: "contact", approach: "contact", methodPage: "contact", about: "contact",
  contact: "whatsapp", blog: "whatsapp",
};
const IDLE_MS = 9000;
/** Space kept free under the top of the screen for the site header. */
const HEADER_GAP = 80;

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
  const calm = !!reduce;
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
  const [quip, setQuip] = useState<string | null>(null);
  const [pointing, setPointing] = useState(false);
  const [high, setHigh] = useState(false);
  const quips = useRef(0);
  const activeAt = useRef(0);
  const arrowX = useSpring(0, { stiffness: 170, damping: 20 });
  const arrowY = useSpring(0, { stiffness: 170, damping: 20 });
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
  // Jerry rides down the edge of the page with the reader: top of the page, top of the screen.
  const room = useMotionValue(0);
  const travel = useSpring(room, { stiffness: 90, damping: 18 });
  // While the cookie banner is open his corner sits above it.
  const lift = useMotionValue(0);
  const raised = useSpring(lift, { stiffness: 120, damping: 20 });
  const descend = useTransform<number, number>([ring, travel, raised], ([p = 0, d = 0, up = 0]) => -up - (1 - Math.min(1, Math.max(0, p))) * Math.max(0, d - up));
  // While the page is moving he tucks towards the edge, out of the way of the text.
  const speed = useTransform(velocity, (v) => Math.min(1, Math.abs(v) / 1400));
  const tuckX = useTransform(speed, [0, 1], [0, 26]);
  const tuckScale = useTransform(speed, [0, 1], [1, 0.8]);
  const place = () => {
    const next = room.get() > 160 && ring.get() < 0.5;
    setHigh((was) => (was === next ? was : next));
  };
  useMotionValueEvent(ring, "change", place);
  useMotionValueEvent(room, "change", place);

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

  // Pointer work is batched to one frame; touch scrolling never drives Jerry's tilt.
  useEffect(() => {
    let frame = 0;
    let latest: { x: number; y: number; target: EventTarget | null } | null = null;
    let wasHot = false;
    const follow = (e: PointerEvent) => {
      if (e.type === "pointermove" && e.pointerType !== "mouse") return;
      latest = { x: e.clientX, y: e.clientY, target: e.target };
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const el = body.current;
        const point = latest;
        if (!el || !point) return;
        const r = el.getBoundingClientRect();
        const dx = point.x - (r.left + r.width / 2);
        const dy = point.y - (r.top + r.height / 2);
        const dist = Math.hypot(dx, dy) || 1;
        const pull = Math.min(1, dist / 140);
        lookX.set((dx / dist) * pull);
        lookY.set((dy / dist) * pull);
        turn.set(Math.max(-1, Math.min(1, dx / 320)) * 22);
        pointerAt.current = performance.now();
        activeAt.current = pointerAt.current;
        const target = point.target instanceof Element ? point.target.closest("a, button") : null;
        const nextHot = !!target && !root.current?.contains(target);
        if (nextHot !== wasHot) { wasHot = nextHot; setHot(nextHot); }
      });
    };
    const rest = () => { turn.set(0); if (wasHot) { wasHot = false; setHot(false); } };
    window.addEventListener("pointermove", follow, { passive: true });
    window.addEventListener("pointerdown", follow, { passive: true });
    window.addEventListener("pointerup", rest, { passive: true });
    document.addEventListener("pointerleave", rest);
    return () => {
      window.removeEventListener("pointermove", follow);
      window.removeEventListener("pointerdown", follow);
      window.removeEventListener("pointerup", rest);
      document.removeEventListener("pointerleave", rest);
      if (frame) cancelAnimationFrame(frame);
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

  // How far Jerry can travel: from under the header down to his corner.
  useEffect(() => {
    const measure = () => {
      const el = root.current;
      if (!el) return;
      const long = document.documentElement.scrollHeight > window.innerHeight * 1.6;
      const bottom = parseFloat(getComputedStyle(el).bottom) || 12;
      room.set(reduce || !long ? 0 : Math.max(0, window.innerHeight - HEADER_GAP - el.offsetHeight - bottom));
      // The banner is a full-width sheet on phones, a shorter one on tablets and a corner card on wide screens.
      const banner = window.matchMedia("(min-width: 1280px)").matches ? 0 : window.matchMedia("(min-width: 640px)").matches ? 108 : 180;
      lift.set(lifted ? banner : 0);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [pathname, lifted, reduce, room, lift]);

  // Observe sections once, then measure only the active heading while scrolling.
  useEffect(() => {
    let frame = 0;
    let settle = 0;
    let last = window.scrollY;
    let current: HTMLElement | null = null;
    let wasPointing = false;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-guide]"));
    const point = () => {
      if (calm) return;
      const heading = current?.querySelector<HTMLElement>("h1, h2");
      const hr = heading?.getBoundingClientRect();
      const next = !!hr && hr.top > 76 && hr.top < window.innerHeight - 140;
      if (hr && next) {
        arrowX.set(Math.max(1, hr.left - 26));
        arrowY.set(hr.top + Math.min(hr.height, 56) / 2 - 8);
      }
      if (next !== wasPointing) { wasPointing = next; setPointing(next); }
    };
    const measure = () => {
      frame = 0;
      const y = window.scrollY;
      if (Math.abs(y - last) > 4) {
        activeAt.current = performance.now();
        // With no pointer around, the eyes follow the direction of travel.
        if (!calm && performance.now() - pointerAt.current > 1200) {
          lookX.set(-0.8);
          lookY.set(y > last ? 0.8 : -0.8);
        }
      }
      last = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
      // Reading a heading while motion values are being written forces a layout.
      // Hide the pointer in motion and place it once, after the scroll settles.
      if (wasPointing) { wasPointing = false; setPointing(false); }
      window.clearTimeout(settle);
      settle = window.setTimeout(point, 140);
    };
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        current = entry.target as HTMLElement;
        const key = current.dataset["guide"] as TipKey;
        if (key) setTip(key);
      }
      point();
    }, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });
    sections.forEach((section) => observer.observe(section));
    const line = window.innerHeight * 0.55;
    current = sections.find((section) => {
      const r = section.getBoundingClientRect();
      return r.top <= line && r.bottom >= line;
    }) ?? null;
    if (current?.dataset["guide"]) setTip(current.dataset["guide"] as TipKey);
    measure();
    point();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
      window.clearTimeout(settle);
    };
  }, [fallback, lookX, lookY, arrowX, arrowY, calm]);

  // A new section brings a new tip, which steps back after a few seconds.
  useEffect(() => {
    if (muted) return;
    const wide = window.matchMedia("(min-width: 640px)").matches;
    // On a phone the greeting would sit on the headline: Jerry just waves there.
    if (!wide && tip === "hero" && !quip) { setBubble(false); return; }
    const show = window.setTimeout(() => setBubble(true), 500);
    // On a phone the tip sits over the text, so it steps back sooner.
    const ms = wide ? SHOW_MS : SHOW_MS_PHONE;
    const hide = window.setTimeout(() => setBubble(false), 500 + ms);
    return () => { window.clearTimeout(show); window.clearTimeout(hide); };
  }, [tip, muted, quip]);

  // A playful line only lasts until the reader moves on to another part.
  useEffect(() => { setQuip(null); }, [tip]);

  // Left alone for a while, Jerry stretches, wiggles or looks around.
  useEffect(() => {
    if (reduce) return;
    let n = 0;
    const id = window.setInterval(() => {
      if (performance.now() - activeAt.current < IDLE_MS || document.hidden) return;
      n += 1;
      if (n % 3 === 1) void hop.start({ rotate: [0, -14, 12, -8, 0], transition: { duration: 0.9, ease: "easeInOut" } });
      else if (n % 3 === 2) void hop.start({ y: [0, -16, 0], scaleY: [1, 1.1, 0.9, 1], transition: { duration: 0.6, ease: "easeOut" } });
      else { lookX.set(1); lookY.set(-0.4); window.setTimeout(() => { lookX.set(-1); lookY.set(0); }, 900); }
    }, IDLE_MS);
    return () => window.clearInterval(id);
  }, [reduce, hop, lookX, lookY]);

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

  const text = quip ?? g.tips[tip] ?? g.tips[fallback];
  const nextKey = quip ? undefined : NEXT[tip];
  const nextCls = "mt-2 inline-block py-1 text-[14px] font-semibold underline decoration-sky decoration-2 underline-offset-4";
  const drop = () => {
    setDragging(false);
    celebrate();
    if (!muted && g.pokes.length) {
      setQuip(g.pokes[quips.current % g.pokes.length] ?? null);
      quips.current += 1;
    }
    window.setTimeout(() => { dragged.current = false; }, 80);
  };
  const pose: MascotPose = menu ? "wave" : dragging || hot ? "cheer" : POSE[tip] ?? "point";
  const press = () => {
    // A drag ends with a click too: that one must not open the menu.
    if (dragged.current) { dragged.current = false; return; }
    setMenu((m) => !m);
    celebrate();
  };
  const linkCls = "flex min-h-11 items-center justify-between gap-3 rounded-xl px-3 py-2 text-[15px] font-medium transition-colors hover:bg-sky/20";

  return (
    <>
    {!calm && (
      <motion.span
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-20 text-sky"
        style={{ x: arrowX, y: arrowY }}
        initial={false} animate={{ opacity: pointing ? 1 : 0, scale: pointing ? 1 : 0.4 }} transition={{ duration: 0.25 }}
      >
        <motion.svg viewBox="0 0 16 16" className="h-4 w-4 sm:h-5 sm:w-5" animate={{ x: [0, 4, 0] }} transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}>
          <path d="M3 2.5 13 8 3 13.5 5.5 8Z" fill="currentColor" />
        </motion.svg>
      </motion.span>
    )}
    <div
      ref={root}
      className={`pointer-events-none fixed right-3 z-30 bottom-3 sm:right-5 sm:bottom-5`}
    >
     <motion.div className="relative" style={{ y: descend }}>
      <AnimatePresence mode="wait">
        {menu ? (
          <motion.div
            key="menu" id="guide-menu" role="dialog" aria-label={g.label}
            initial={{ opacity: 0, y: calm ? 0 : 12, scale: calm ? 1 : 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: calm ? 0 : 8, scale: calm ? 1 : 0.96 }}
            transition={calm ? { duration: 0.15 } : { type: "spring", stiffness: 260, damping: 22 }}
            className={`pointer-events-auto absolute right-0 w-[min(19rem,calc(100vw-1.5rem))] rounded-2xl border border-border bg-card p-3 shadow-[var(--shadow-lift)] ${high ? "top-full mt-2 origin-top-right" : "bottom-full mb-2 origin-bottom-right"}`}
          >
            <div className="flex items-center justify-between gap-2 px-2 pb-2">
              <p className="font-display text-base font-bold">{g.menu}</p>
              <button type="button" onClick={() => setMenu(false)} aria-label={g.close} className="grid h-9 w-9 place-items-center rounded-full hover:bg-muted"><X className="h-4 w-4" /></button>
            </div>
            <Link to="/" hash="quiz" onClick={() => setMenu(false)} className={linkCls}>{g.links.quiz}<ArrowRight className="h-4 w-4 shrink-0 text-sky-deep" /></Link>
            <Link to="/method" className={linkCls}>{g.links.method}<ArrowRight className="h-4 w-4 shrink-0 text-sky-deep" /></Link>
            <Link to="/contact" className={linkCls}>{g.links.contact}<ArrowRight className="h-4 w-4 shrink-0 text-sky-deep" /></Link>
            <a href={WHATSAPP_HREF} target="_blank" rel="noreferrer" className={linkCls}>{g.links.whatsapp}<ArrowRight className="h-4 w-4 shrink-0 text-sky-deep" /></a>
            <button type="button" onClick={toggleMute} className="mt-1 w-full rounded-xl border-t border-border px-3 pt-3 pb-1 text-left text-[13px] text-muted-foreground hover:text-foreground">
              {muted ? g.unmute : g.mute}
            </button>
          </motion.div>
        ) : bubble && !muted ? (
          <motion.div
            key={quip ?? tip}
            initial={{ opacity: 0, y: calm ? 0 : 10, scale: calm ? 1 : 0.9, rotateX: calm ? 0 : -35 }} animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }} exit={{ opacity: 0, scale: calm ? 1 : 0.94 }}
            transition={calm ? { duration: 0.16 } : { type: "spring", stiffness: 240, damping: 20 }}
            style={{ transformPerspective: 600 }}
            className={`pointer-events-auto absolute right-2 w-[min(17rem,calc(100vw-2rem))] rounded-2xl border border-border bg-card py-3 pl-4 pr-9 shadow-[var(--shadow-lift)] ${high ? "top-full mt-2 origin-top-right rounded-tr-md" : "bottom-full mb-2 origin-bottom-right rounded-br-md"}`}
          >
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-sky-deep">{g.label}</p>
            <p className="mt-1 text-[15px] leading-snug">{text}</p>
            {nextKey === "quiz" && <Link to="/" hash="quiz" className={nextCls}>{g.links.quiz}<ArrowRight className="ml-1 inline h-3.5 w-3.5" /></Link>}
            {nextKey === "method" && <Link to="/method" className={nextCls}>{g.links.method}<ArrowRight className="ml-1 inline h-3.5 w-3.5" /></Link>}
            {nextKey === "contact" && <Link to="/contact" className={nextCls}>{g.links.contact}<ArrowRight className="ml-1 inline h-3.5 w-3.5" /></Link>}
            {nextKey === "whatsapp" && <a href={WHATSAPP_HREF} target="_blank" rel="noreferrer" className={nextCls}>{g.links.whatsapp}<ArrowRight className="ml-1 inline h-3.5 w-3.5" /></a>}
            <button type="button" onClick={() => setBubble(false)} aria-label={g.dismiss} className="absolute right-1 top-1 grid h-8 w-8 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"><X className="h-3.5 w-3.5" /></button>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.div style={calm ? undefined : { x: tuckX, scale: tuckScale }} className="origin-right">
      <motion.div
        style={{ perspective: 500 }}
        className="pointer-events-auto relative touch-none"
        drag={!reduce} dragSnapToOrigin dragElastic={0.5} dragConstraints={{ top: -260, left: -240, right: 12, bottom: 12 }}
        dragTransition={{ bounceStiffness: 260, bounceDamping: 14 }}
        whileDrag={{ scale: 1.18 }}
        onDragStart={() => { dragged.current = true; setDragging(true); setMenu(false); }}
        onDragEnd={drop}
      >
        <span aria-hidden className={`absolute -bottom-2 left-1/2 h-2.5 w-11 -translate-x-1/2 rounded-full bg-foreground/20 blur-[3px] ${reduce ? "" : "mascot-shadow"}`} />
        {!calm && (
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
          style={calm ? undefined : { rotateX, rotateY: turn, rotateZ, y: lean }}
          whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.94 }}
          className="pointer-events-auto relative grid h-16 w-16 cursor-grab place-items-center rounded-full border border-border bg-card shadow-[var(--shadow-lift)] active:cursor-grabbing sm:h-20 sm:w-20"
        >
          <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 h-full w-full -rotate-90">
            <motion.circle cx="50" cy="50" r="47" fill="none" stroke="var(--sky)" strokeWidth="4" strokeLinecap="round" style={{ pathLength: calm ? 1 : ring }} />
          </svg>
          <motion.span key={tip} className="block w-[82%]" initial={calm ? false : { scale: 0.7, rotateY: -90 }} animate={{ scale: 1, rotateY: 0 }} transition={calm ? { duration: 0 } : { type: "spring", stiffness: 220, damping: 14 }}>
            <motion.span className="block" animate={hop}>
              <span className={reduce ? "block" : "mascot-float block"}>
                <Mascot pose={pose} flip look={{ x: lookX, y: lookY }} />
              </span>
            </motion.span>
          </motion.span>
        </motion.button>
      </motion.div>
      </motion.div>
     </motion.div>
    </div>
    </>
  );
}
