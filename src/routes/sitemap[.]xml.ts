import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { POSTS } from "@/i18n/blog";
import { LANGS } from "@/lib/locale";
import { abs } from "@/lib/seo";

const ROUTES = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/approach", changefreq: "monthly", priority: "0.8" },
  { path: "/method", changefreq: "monthly", priority: "0.8" },
  { path: "/about", changefreq: "monthly", priority: "0.7" },
  { path: "/contact", changefreq: "monthly", priority: "0.8" },
  { path: "/blog", changefreq: "weekly", priority: "0.8" },
  { path: "/privacy", changefreq: "yearly", priority: "0.3" },
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        // One entry per page and language, each listing its translations.
        const entry = (path: string, extra: string[] = []) => LANGS.map((lang) => [
          `  <url>`,
          `    <loc>${abs(lang, path)}</loc>`,
          ...LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${abs(l, path)}"/>`),
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${abs("en", path)}"/>`,
          ...extra,
          `  </url>`,
        ].join("\n"));
        const urls = ROUTES.flatMap((e) => entry(e.path, [`    <changefreq>${e.changefreq}</changefreq>`, `    <priority>${e.priority}</priority>`]));
        const posts = POSTS.flatMap((p) => entry(`/blog/${p.slug}`, [`    <lastmod>${p.date}</lastmod>`]));

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">`,
          ...urls,
          ...posts,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});