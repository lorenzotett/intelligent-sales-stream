import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, MessageSquare } from "lucide-react";
import { Reveal } from "./Reveal";
import { Tilt3D } from "./Tilt3D";
import { DepthBand } from "./DepthBand";
import { Eyebrow, PageShell } from "./PageShell";
import { useLang } from "@/i18n/LanguageContext";
import { CONTACT, LINKEDIN_URL, type Lang } from "@/i18n/site";
import { blogUi, blogWhatsappText, checkBand, getPosts, type BlogPost } from "@/i18n/blog";

const LOCALE: Record<Lang, string> = { en: "en-GB", it: "it-IT", es: "es-ES" };

export function fmtDate(date: string, lang: Lang) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString(LOCALE[lang], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export function waHref(enTitle: string, done: number, total: number) {
  return `${CONTACT.whatsapp}?text=${encodeURIComponent(blogWhatsappText(enTitle, done, total))}`;
}

export function PostCard({ post, index }: { post: BlogPost; index: number }) {
  const { lang } = useLang();
  const u = blogUi(lang);
  return (
    <Tilt3D max={5} className="h-full">
      <Link to="/blog/$slug" params={{ slug: post.slug }}
        className="depth-card group flex h-full flex-col rounded-xl p-6 sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full bg-sky/25 px-3 py-1 text-[13px] font-semibold">{post.tag}</span>
          <span className="font-display text-sm font-bold text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <h3 className="mt-5 text-xl font-bold leading-snug group-hover:text-sky-deep">{post.title}</h3>
        <p className="mt-3 flex-1 text-[15px] text-muted-foreground">{post.desc}</p>
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4 text-[13px] text-muted-foreground">
          <span>{post.minutes} {u.minutes}</span>
          <span className="inline-flex items-center gap-1 font-semibold text-foreground">{u.read} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
        </div>
      </Link>
    </Tilt3D>
  );
}

/** Three latest guides, shown on the home page before the closing block. */
export function BlogStrip() {
  const { lang } = useLang();
  const u = blogUi(lang);
  const posts = getPosts(lang).slice(0, 3);
  return (
    <section data-guide="blog" className="container-site py-16 sm:py-20">
      <Reveal depth={0.5}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow tone="sky">{u.eyebrow}</Eyebrow>
            <h2 className="h2-fluid mt-4 font-bold">{u.homeTitle}</h2>
            <p className="mt-3 max-w-[56ch] text-muted-foreground">{u.homeSub}</p>
          </div>
          <Link to="/blog" className="inline-flex items-center gap-1 font-semibold hover:text-sky-deep">{u.all} <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </Reveal>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {posts.map((p, i) => <Reveal key={p.slug} depth={0.5} delay={i * 0.06} className="h-full"><PostCard post={p} index={i} /></Reveal>)}
      </div>
    </section>
  );
}

export function Checklist({ post, enTitle, done, onToggle }: { post: BlogPost; enTitle: string; done: ReadonlySet<number>; onToggle: (i: number) => void }) {
  const { lang } = useLang();
  const u = blogUi(lang);
  const total = post.check.length;
  const n = done.size;
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <section aria-labelledby="check-title" className="depth-card relative overflow-hidden rounded-2xl p-6 sm:p-8">
      <span aria-hidden className="rule-tri absolute inset-x-0 top-0" />
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
        <div className="min-w-0">
          <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-sky-deep">{u.checkEyebrow}</p>
          <h2 id="check-title" className="mt-2 text-2xl font-bold">{post.checkTitle}</h2>
          <p className="mt-1 text-[15px] text-muted-foreground">{u.checkHint}</p>
        </div>
        <div className="relative grid h-16 w-16 shrink-0 place-items-center" role="img" aria-label={u.checkCount.replace("{n}", String(n)).replace("{t}", String(total))}>
          <svg viewBox="0 0 64 64" className="absolute inset-0 -rotate-90">
            <circle cx="32" cy="32" r={r} fill="none" strokeWidth="6" className="stroke-border" />
            <circle cx="32" cy="32" r={r} fill="none" strokeWidth="6" strokeLinecap="round" className="stroke-sky transition-[stroke-dashoffset] duration-500"
              strokeDasharray={c} strokeDashoffset={c * (1 - n / total)} />
          </svg>
          <span className="font-display text-sm font-bold">{n}/{total}</span>
        </div>
      </div>
      <ul className="mt-6 space-y-2">
        {post.check.map((item, i) => {
          const on = done.has(i);
          return (
            <li key={item}>
              <button type="button" aria-pressed={on} onClick={() => onToggle(i)}
                className={`grid w-full grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-lg border px-4 py-3 text-left ${on ? "border-sky-deep/50 bg-sky/15" : "border-border bg-background hover:border-foreground/30"}`}>
                <span aria-hidden className={`grid h-6 w-6 place-items-center rounded-md border ${on ? "border-sky bg-sky text-foreground" : "border-foreground/30"}`}>{on ? <Check className="h-4 w-4" /> : null}</span>
                <span className="min-w-0">{item}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div aria-live="polite" className="mt-5 min-h-6">
        {n > 0 ? (
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-medium">{u.bands[checkBand(n, total)]}</p>
            <a href={waHref(enTitle, n, total)} target="_blank" rel="noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-foreground px-5 text-[15px] font-semibold text-background hover:bg-foreground/85">
              <MessageSquare className="h-4 w-4" /> {u.checkSend}
            </a>
          </div>
        ) : null}
      </div>
    </section>
  );
}

/** Every article and the blog index end here: WhatsApp and LinkedIn, straight to Lorenzo. */
export function BlogCta({ enTitle, done = 0, total = 0 }: { enTitle?: string; done?: number; total?: number }) {
  const { lang } = useLang();
  const u = blogUi(lang);
  const href = enTitle ? waHref(enTitle, done, total) : `${CONTACT.whatsapp}?text=${encodeURIComponent("Hi Lorenzo, I found you through the Cooverly blog. I'd like to talk about my project.")}`;
  return (
    <div className="relative isolate overflow-hidden rounded-3xl bg-navy px-6 py-12 text-navy-foreground sm:px-12 sm:py-14">
      <DepthBand />
      <span aria-hidden className="absolute -bottom-12 -right-12 h-44 w-44 rounded-full border-[20px] border-sky/40" />
      <h2 className="h2-fluid relative max-w-2xl font-bold">{u.ctaTitle}</h2>
      <p className="relative mt-4 max-w-[58ch] text-navy-muted">{u.ctaText}</p>
      <div className="relative mt-8 flex flex-col gap-3 sm:flex-row">
        <a href={href} target="_blank" rel="noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-sky px-7 text-base font-semibold text-foreground hover:bg-sky/85">
          <MessageSquare className="h-5 w-5" /> {u.whatsapp}
        </a>
        {LINKEDIN_URL ? (
          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-navy-foreground/40 px-7 text-base font-semibold hover:border-sky hover:text-sky">
            <span aria-hidden className="grid h-5 w-5 place-items-center rounded-[4px] bg-navy-foreground text-[11px] font-bold leading-none text-navy">in</span> {u.linkedin}
          </a>
        ) : null}
      </div>
    </div>
  );
}

export function BlogMissing() {
  const { lang } = useLang();
  const u = blogUi(lang);
  return (
    <PageShell>
      <section className="container-site py-24 text-center">
        <p className="text-lg text-muted-foreground">{u.missing}</p>
        <Link to="/blog" className="mt-6 inline-flex items-center gap-2 font-semibold hover:text-sky-deep"><ArrowLeft className="h-4 w-4" /> {u.back}</Link>
      </section>
    </PageShell>
  );
}
