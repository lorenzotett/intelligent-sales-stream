type RibbonProps = { dark?: boolean; kicker: string; title: string };

/** Static vector artwork; the browser moves its HTML layers with scroll. */
export function ScrollRibbon({ dark = false, kicker, title }: RibbonProps) {
  return (
    <section data-guide="film" className={`scroll-ribbon relative isolate overflow-hidden ${dark ? "bg-navy text-navy-foreground" : "bg-accent text-foreground"}`}>
      <div aria-hidden="true" className="ribbon-art pointer-events-none absolute inset-0">
        <div className="ribbon-layer ribbon-back absolute inset-0 text-sky-deep/25">
          <svg viewBox="0 0 1440 600" preserveAspectRatio="xMidYMid slice" className="h-full w-full" fill="none">
            <path d="M-150 520C160 520 200 70 540 70S970 570 1590 90" stroke="currentColor" strokeWidth="2" />
            <path d="M-150 550C160 550 200 100 540 100S970 600 1590 120" stroke="currentColor" strokeWidth="2" />
            <path d="M-150 580C160 580 200 130 540 130S970 630 1590 150" stroke="currentColor" strokeWidth="2" />
          </svg>
        </div>
        <div className="ribbon-layer ribbon-front absolute inset-0 text-sky">
          <svg viewBox="0 0 1440 600" preserveAspectRatio="xMidYMid slice" className="h-full w-full" fill="none">
            <path d="M-160 460C240 660 380 160 740 210S1080 470 1600-80" stroke="currentColor" strokeWidth="42" />
          </svg>
        </div>
      </div>
      <div className="container-site relative z-10 flex min-h-[360px] flex-col justify-center py-20 sm:min-h-[460px] sm:py-24">
        <div className="ribbon-copy max-w-3xl">
          <p className="text-[13px] font-semibold uppercase tracking-[0.18em]">{kicker}</p>
          <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-6xl">{title}</h2>
        </div>
      </div>
      <span aria-hidden="true" className="rule-tri absolute inset-x-0 bottom-0" />
    </section>
  );
}