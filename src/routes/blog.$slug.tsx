import { useEffect, useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PageShell } from "@/components/cooverly/PageShell";
import { Reveal } from "@/components/cooverly/Reveal";
import { BlogCta, BlogMissing, Checklist, fmtDate } from "@/components/cooverly/BlogParts";
import { useLang } from "@/i18n/LanguageContext";
import { LINKEDIN_URL } from "@/i18n/site";
import { AUTHOR, blogUi, getPost, getPosts } from "@/i18n/blog";
import { abs, BASE, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params, context }) => {
    const post = getPost(context.lang, params.slug);
    if (!post) throw notFound();
    return { slug: post.slug, title: post.title, desc: post.desc, date: post.date, lang: context.lang };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Article not found — Cooverly" }, { name: "robots", content: "noindex" }] };
    const lang = loaderData.lang;
    const url = abs(lang, `/blog/${loaderData.slug}`);
    return {
      ...pageHead(`/blog/${loaderData.slug}`, lang, `${loaderData.title} — Cooverly`, loaderData.desc, "article"),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: loaderData.title,
            description: loaderData.desc,
            datePublished: loaderData.date,
            dateModified: loaderData.date,
            inLanguage: lang,
            mainEntityOfPage: url,
            author: { "@type": "Person", name: AUTHOR, ...(LINKEDIN_URL ? { url: LINKEDIN_URL, sameAs: [LINKEDIN_URL] } : {}) },
            publisher: { "@type": "Organization", name: "Cooverly", url: BASE },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: abs(lang, "/") },
              { "@type": "ListItem", position: 2, name: "Blog", item: abs(lang, "/blog") },
              { "@type": "ListItem", position: 3, name: loaderData.title, item: url },
            ],
          }),
        },
      ],
    };
  },
  component: ArticlePage,
  notFoundComponent: ArticleNotFound,
  errorComponent: ArticleError,
});

function ArticleNotFound() {
  return <BlogMissing />;
}

function ArticleError() {
  return <BlogMissing />;
}

function ArticlePage() {
  const { slug } = Route.useParams();
  return <Article key={slug} slug={slug} />;
}

function Article({ slug }: { slug: string }) {
  const { lang } = useLang();
  const u = blogUi(lang);
  const posts = getPosts(lang);
  const idx = posts.findIndex((p) => p.slug === slug);
  const post = posts[idx];
  const enTitle = getPost("en", slug)?.title ?? "";
  const [done, setDone] = useState<ReadonlySet<number>>(() => new Set());
  const [active, setActive] = useState(0);
  const count = post?.sections.length ?? 0;

  // Highlight the section being read in the table of contents.
  useEffect(() => {
    const els = Array.from({ length: count }, (_, i) => document.getElementById(`s-${i + 1}`)).filter((e): e is HTMLElement => e !== null);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(Number(e.target.id.slice(2)) - 1);
    }, { rootMargin: "-30% 0px -55% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [count]);

  if (!post) return <BlogMissing />;
  const next = posts[(idx + 1) % posts.length];
  const toggle = (i: number) => setDone((prev) => {
    const s = new Set(prev);
    if (s.has(i)) s.delete(i); else s.add(i);
    return s;
  });

  return (
    <PageShell>
      <article data-guide="blog">
        <header className="container-site relative pb-10 pt-12 sm:pt-16">
          <span aria-hidden className="rule-tri absolute inset-x-0 top-0" />
          <Link to="/blog" className="inline-flex items-center gap-2 text-[15px] font-medium text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> {u.back}</Link>
          <p className="mt-8"><span className="rounded-full bg-sky/25 px-3 py-1 text-[13px] font-semibold">{post.tag}</span></p>
          <h1 className="mt-5 max-w-4xl font-display text-[clamp(2rem,1.4rem+2.6vw,3.6rem)] font-extrabold leading-[1.08]">{post.title}</h1>
          <p className="mt-5 max-w-[66ch] text-lg text-muted-foreground">{post.desc}</p>
          <p className="mt-6 text-[15px] text-muted-foreground">
            {u.by.replace("{a}", AUTHOR)} · <time dateTime={post.date}>{fmtDate(post.date, lang)}</time> · {post.minutes} {u.minutes}
          </p>
        </header>

        <div className="container-site grid gap-10 pb-16 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <nav aria-label={u.toc} className="rounded-xl border border-border bg-card p-5 lg:sticky lg:top-24">
              <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">{u.toc}</p>
              <ol className="mt-4 space-y-1">
                {post.sections.map((s, i) => (
                  <li key={s.h}>
                    <a href={`#s-${i + 1}`} aria-current={active === i ? "true" : undefined}
                      className={`grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-lg px-3 py-2 text-[15px] ${active === i ? "bg-sky/20 font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                      <span className="font-display font-bold">{String(i + 1).padStart(2, "0")}</span>
                      <span className="min-w-0">{s.h}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="space-y-12 lg:col-span-8">
            <section className="rounded-2xl bg-navy p-6 text-navy-foreground sm:p-8">
              <h2 className="text-[13px] font-semibold uppercase tracking-[0.16em] text-sky">{u.takeaways}</h2>
              <ul className="mt-4 space-y-3">
                {post.takeaways.map((k) => (
                  <li key={k} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-lg"><span aria-hidden className="mt-3 h-2 w-2 rounded-full bg-sky" /><span>{k}</span></li>
                ))}
              </ul>
            </section>

            {post.sections.map((s, i) => (
              <Reveal key={s.h} depth={0.4}>
                <section id={`s-${i + 1}`} className="scroll-mt-24">
                  <p className="font-display text-sm font-bold text-sky-deep">{String(i + 1).padStart(2, "0")}</p>
                  <h2 className="mt-2 text-2xl font-bold sm:text-3xl">{s.h}</h2>
                  <p className="mt-4 max-w-[68ch] text-lg leading-relaxed text-muted-foreground">{s.p}</p>
                </section>
              </Reveal>
            ))}

            <Reveal depth={0.4}><Checklist post={post} enTitle={enTitle} done={done} onToggle={toggle} /></Reveal>

            <section>
              <h2 className="text-2xl font-bold sm:text-3xl">{u.faq}</h2>
              <Accordion type="single" collapsible className="mt-4">
                {post.faq.map((f) => (
                  <AccordionItem key={f.q} value={f.q}>
                    <AccordionTrigger className="text-left text-lg font-semibold">{f.q}</AccordionTrigger>
                    <AccordionContent className="text-base text-muted-foreground">{f.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          </div>
        </div>
      </article>

      <section className="container-site pb-10"><Reveal depth={0.5}><BlogCta enTitle={enTitle} done={done.size} total={post.check.length} /></Reveal></section>

      {next && next.slug !== post.slug ? (
        <section className="container-site pb-20">
          <Link to="/blog/$slug" params={{ slug: next.slug }} className="depth-card group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-xl p-6">
            <span className="min-w-0">
              <span className="block text-[13px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">{u.next}</span>
              <span className="mt-1 block text-xl font-bold group-hover:text-sky-deep">{next.title}</span>
            </span>
            <ArrowRight className="h-6 w-6 shrink-0 transition-transform group-hover:translate-x-1" />
          </Link>
        </section>
      ) : null}
    </PageShell>
  );
}
