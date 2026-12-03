import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Eyebrow } from "@/components/cooverly/PageShell";
import { Reveal } from "@/components/cooverly/Reveal";
import { BlogCta, PostCard } from "@/components/cooverly/BlogParts";
import { useLang } from "@/i18n/LanguageContext";
import { AUTHOR, blogUi, getPosts } from "@/i18n/blog";
import { abs, BASE, pageHead } from "@/lib/seo";
import { copy } from "@/i18n/site";


export const Route = createFileRoute("/blog/")({
  head: ({ match }) => {
    const lang = match.context.lang;
    const m = copy[lang].seo.blog;
    return {
      ...pageHead("/blog", lang, m.title, m.desc),
      scripts: [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "Cooverly blog",
          url: abs(lang, "/blog"),
          inLanguage: lang,
          publisher: { "@type": "Organization", name: "Cooverly", url: BASE },
          blogPost: getPosts(lang).map((p) => ({
            "@type": "BlogPosting", headline: p.title, url: abs(lang, `/blog/${p.slug}`), datePublished: p.date,
            author: { "@type": "Person", name: AUTHOR },
          })),
        }),
      }],
    };
  },
  component: BlogIndex,
});

function BlogIndex() {
  const { lang } = useLang();
  const u = blogUi(lang);
  const posts = getPosts(lang);
  return (
    <PageShell>
      <section data-guide="blog" className="container-site relative py-14 sm:py-20">
        <span aria-hidden className="rule-tri absolute inset-x-0 top-0" />
        <Eyebrow tone="sky">{u.eyebrow}</Eyebrow>
        <h1 className="h1-fluid mt-5 max-w-4xl font-extrabold">{u.title}</h1>
        <p className="mt-6 max-w-[64ch] text-lg text-muted-foreground">{u.sub}</p>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => <Reveal key={p.slug} depth={0.5} delay={(i % 3) * 0.06} className="h-full"><PostCard post={p} index={i} /></Reveal>)}
        </div>
      </section>
      <section className="container-site pb-20"><Reveal depth={0.5}><BlogCta /></Reveal></section>
    </PageShell>
  );
}
