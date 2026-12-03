import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Eyebrow } from "@/components/cooverly/PageShell";
import { Reveal } from "@/components/cooverly/Reveal";
import { BlogCta, PostCard } from "@/components/cooverly/BlogParts";
import { useLang } from "@/i18n/LanguageContext";
import { AUTHOR, blogUi, getPosts } from "@/i18n/blog";
import { pageHead } from "@/lib/seo";

const BASE = "https://cooverly.com";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    ...pageHead("/blog", "Blog: venture building, validation & MVP guides — Cooverly",
      "Practical guides from Cooverly on venture building, how to validate a business idea, customer discovery, MVP development and corporate spin-offs."),
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "Cooverly blog",
        url: `${BASE}/blog`,
        publisher: { "@type": "Organization", name: "Cooverly", url: BASE },
        blogPost: getPosts("en").map((p) => ({
          "@type": "BlogPosting", headline: p.title, url: `${BASE}/blog/${p.slug}`, datePublished: p.date,
          author: { "@type": "Person", name: AUTHOR },
        })),
      }),
    }],
  }),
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
