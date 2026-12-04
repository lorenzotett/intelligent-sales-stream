import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { useLiteMotion } from "@/hooks/use-lite-motion";

type FilmProps = { src: string; dark?: boolean; kicker?: string; title?: string };

/**
 * Phones and reduced-motion visitors get the same film frame without starting
 * a video decoder or a full-screen scroll animation.
 */
export function ScrollVideo(props: FilmProps) {
  const lite = useLiteMotion();
  return lite ? <StaticFilm {...props} /> : <DesktopFilm {...props} />;
}

function FilmCopy({ kicker, title, animated = false }: { kicker?: string; title?: string; animated?: boolean }) {
  if (!title) return null;
  const copy = (
    <>
      {kicker && <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-navy-foreground">{kicker}</p>}
      <p className="mt-3 max-w-3xl font-display text-3xl font-extrabold leading-[1.08] text-navy-foreground sm:text-5xl lg:text-6xl">{title}</p>
    </>
  );
  return animated ? copy : <div className="container-site absolute inset-x-0 bottom-0 pb-12 sm:pb-20">{copy}</div>;
}

function FilmOverlays() {
  return (
    <>
      <div aria-hidden className="absolute inset-0 bg-sky/20" />
      <div aria-hidden className="absolute inset-0 bg-navy/15" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent" />
      <span aria-hidden className="rule-tri absolute inset-x-0 bottom-0" />
    </>
  );
}

function StaticFilm({ src, dark = false, kicker, title }: FilmProps) {
  return (
    <div data-guide="film" className={`relative h-[70vh] min-h-[380px] overflow-hidden ${dark ? "bg-navy" : "bg-background"}`}>
      <img src={src.replace(/\.mp4$/, ".webp")} alt="" aria-hidden loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
      <FilmOverlays />
      <FilmCopy kicker={kicker} title={title} />
    </div>
  );
}

function DesktopFilm({ src, dark = false, kicker, title }: FilmProps) {
  const ref = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.16, 1]);
  const y = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);
  const shade = useTransform(scrollYProgress, [0.6, 1], [0, 0.35]);
  const textY = useTransform(scrollYProgress, [0.2, 0.55], [42, 0]);
  const textO = useTransform(scrollYProgress, [0.25, 0.5, 0.85], [0, 1, 0.8]);

  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    let visible = false;
    const sync = () => {
      if (visible && !document.hidden) void v.play().catch(() => {});
      else v.pause();
    };
    const io = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; sync(); }, { threshold: 0.1 });
    io.observe(v);
    const near = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      v.preload = "auto";
      v.load();
      near.disconnect();
    }, { rootMargin: "700px 0px" });
    near.observe(v);
    document.addEventListener("visibilitychange", sync);
    return () => { io.disconnect(); near.disconnect(); document.removeEventListener("visibilitychange", sync); v.pause(); };
  }, []);

  return (
    <div ref={ref} data-guide="film" className={`relative h-[78vh] min-h-[420px] sm:h-[95vh] sm:min-h-[480px] ${dark ? "bg-navy" : "bg-background"}`}>
      <div className="sticky top-0 h-full overflow-hidden">
        <motion.video
          ref={vid} src={src} poster={src.replace(/\.mp4$/, ".webp")} aria-hidden muted loop playsInline preload="none"
          style={{ scale, y, willChange: "transform" }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div aria-hidden className="absolute inset-0 bg-sky/20" />
        <motion.div style={{ opacity: shade }} className="absolute inset-0 bg-navy" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent" />
        {title && (
          <motion.div style={{ y: textY, opacity: textO }} className="container-site absolute inset-x-0 bottom-0 pb-12 sm:pb-20">
            <FilmCopy kicker={kicker} title={title} animated />
          </motion.div>
        )}
        <span aria-hidden className="rule-tri absolute inset-x-0 bottom-0" />
      </div>
    </div>
  );
}
