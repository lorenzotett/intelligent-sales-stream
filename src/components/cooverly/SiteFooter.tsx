import { Link } from "@tanstack/react-router";
import { useLang } from "@/i18n/LanguageContext";
import { CONTACT, LINKEDIN_URL, WHATSAPP_HREF } from "@/i18n/site";
import { Wordmark } from "./Wordmark";

export function SiteFooter() {
  const { t } = useLang();
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy text-navy-foreground">
      <span aria-hidden className="rule-tri block" />
      <div className="container-site grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <Wordmark inverted className="h-12 sm:h-14" />
          <p className="mt-1 text-sm text-navy-muted">{t.descriptor}</p>
          <p className="mt-4 max-w-sm text-[15px] text-navy-muted">{t.footer.tagline}</p>
        </div>
        <div className="md:col-span-2">
          <h2 className="text-[13px] font-semibold uppercase tracking-[0.16em] text-navy-muted">{t.footer.pages}</h2>
          <ul className="mt-4 space-y-2 text-[15px]">
            <li><Link to="/" hash="capabilities" className="hover:text-sky hover:underline">{t.nav.what}</Link></li>
            <li><Link to="/approach" className="hover:text-sky hover:underline">{t.nav.how}</Link></li>
            <li><Link to="/about" className="hover:text-sky hover:underline">{t.nav.about}</Link></li>
            <li><Link to="/method" className="hover:text-sky hover:underline">{t.nav.methodNav}</Link></li>
            <li><Link to="/blog" className="hover:text-sky hover:underline">{t.nav.blog}</Link></li>
            <li><Link to="/contact" className="hover:text-accent-warm hover:underline">{t.contact.eyebrow}</Link></li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <h2 className="text-[13px] font-semibold uppercase tracking-[0.16em] text-navy-muted">{t.footer.contact}</h2>
          <ul className="mt-4 space-y-2 text-[15px]">
            <li><a href={`mailto:${CONTACT.email}`} className="hover:text-sky hover:underline">{CONTACT.email}</a></li>
            <li><a href={CONTACT.phoneHref} className="hover:text-sky hover:underline">{CONTACT.phoneDisplay}</a></li>
            <li><a href={WHATSAPP_HREF} target="_blank" rel="noreferrer" className="hover:text-accent-warm hover:underline">WhatsApp</a></li>
            {LINKEDIN_URL ? <li><a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="hover:text-sky hover:underline">LinkedIn</a></li> : null}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h2 className="text-[13px] font-semibold uppercase tracking-[0.16em] text-navy-muted">{t.footer.legal}</h2>
          <ul className="mt-4 space-y-2 text-[15px]">
            <li><Link to="/privacy" className="hover:underline">{t.footer.privacy}</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-navy-foreground/10">
        <div className="container-site py-6 text-center text-sm text-navy-muted">
          © {year} Cooverly · {t.footer.rights} · {t.footer.vat} {CONTACT.vat}
        </div>
      </div>
    </footer>
  );
}
