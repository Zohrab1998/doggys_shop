import Link from "next/link";
import { fmt } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { formatPrice } from "@/lib/catalog";
import { MIN_ORDER_AMD } from "@/lib/delivery";
import { BUSINESS } from "@/lib/business";
import { LEGAL, LEGAL_SLUGS } from "@/legal/content";
import { Mail, MapPin, Phone } from "lucide-react";
import PaymentLogos from "@/components/payment-logos";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M13.5 21v-7.5H16l.5-3H13.5V8.3c0-.87.24-1.46 1.5-1.46H16.6V4.14C16.3 4.1 15.3 4 14.1 4c-2.4 0-4.1 1.47-4.1 4.17v2.33H7.5v3H10V21h3.5Z" />
    </svg>
  );
}

export default async function SiteFooter() {
  const { locale, m } = await getI18n();
  const socials = [
    { href: BUSINESS.social.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: BUSINESS.social.facebook, label: "Facebook", Icon: FacebookIcon },
  ].filter((s) => s.href);

  return (
    <footer className="relative z-10 mt-16 bg-brand-navy text-sky-100">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-lg font-extrabold text-white">Doggy&apos;s Shop</p>
          <p className="mt-2 text-sm text-sky-100/70">
            {m.footer.tagline}
          </p>
          <p className="mt-2 text-sm text-sky-100/70">
            {fmt(m.delivery.bar, { min: formatPrice(MIN_ORDER_AMD) })}
          </p>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-sky-100/80">{m.footer.quickLinks}</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/shop" className="transition hover:text-orange-400">
                {m.nav.shop}
              </Link>
            </li>
            <li>
              <Link href="/grooming" className="transition hover:text-orange-400">
                {m.nav.grooming}
              </Link>
            </li>
            <li>
              <Link href="/about" className="transition hover:text-orange-400">
                {m.nav.about}
              </Link>
            </li>
            <li>
              <Link href="/contact" className="transition hover:text-orange-400">
                {m.nav.contact}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-sky-100/80">{m.footer.info}</p>
          <ul className="mt-3 space-y-2 text-sm">
            {LEGAL_SLUGS.map((slug) => (
              <li key={slug}>
                <Link href={`/${slug}`} className="transition hover:text-orange-400">
                  {LEGAL[slug][locale].title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-sky-100/80">{m.footer.contacts}</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={BUSINESS.phoneHref} className="flex items-center gap-2 transition hover:text-orange-400">
                <Phone className="h-4 w-4 shrink-0" /> {BUSINESS.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${BUSINESS.email}`} className="flex items-center gap-2 transition hover:text-orange-400">
                <Mail className="h-4 w-4 shrink-0" /> {BUSINESS.email}
              </a>
            </li>
            <li className="flex items-start gap-2 text-sky-100/80">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" /> {BUSINESS.address[locale]}
            </li>
          </ul>
          {socials.length > 0 ? (
            <div className="mt-4 flex gap-3">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={label}
                  aria-label={label}
                  className="rounded-full bg-white/10 p-2 transition hover:bg-orange-500"
                >
                  <Icon />
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl justify-center px-6 pb-6 sm:justify-start">
        <PaymentLogos label={m.footer.weAccept} />
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs text-sky-100/50">
        © {new Date().getFullYear()} Doggy&apos;s Shop · {BUSINESS.legalName[locale]} · {BUSINESS.tin} · {m.footer.rights}
      </p>
    </footer>
  );
}
