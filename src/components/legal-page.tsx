import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import type { Locale } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { LEGAL, LEGAL_UPDATED, type LegalSlug } from "@/legal/content";

/** Turns [[slug]] in a policy paragraph into a link to that policy, titled in the same language. */
function withLinks(text: string, locale: Locale) {
  const parts = text.split(/\[\[([a-z-]+)\]\]/);
  return parts.map((part, i) => {
    if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>;
    const slug = part as LegalSlug;
    const title = LEGAL[slug]?.[locale].title ?? part;
    const label = locale === "en" ? title : `«${title}»`;
    return (
      <Link key={i} href={`/${slug}`} className="font-bold text-brand-blue underline underline-offset-2">
        {label}
      </Link>
    );
  });
}

export async function legalMetadata(slug: LegalSlug): Promise<Metadata> {
  const { locale } = await getI18n();
  return { title: `${LEGAL[slug][locale].title} — Doggy's Shop` };
}

export default async function LegalPage({ slug }: { slug: LegalSlug }) {
  const { locale, m } = await getI18n();
  const doc = LEGAL[slug][locale];
  const updated = new Date(LEGAL_UPDATED).toLocaleDateString({ en: "en-GB", hy: "hy-AM", ru: "ru-RU" }[locale], {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <article className="mx-auto max-w-3xl px-6 py-12">
      <div className="rounded-3xl bg-white p-6 shadow-sm sm:p-10">
        <h1 className="text-3xl font-extrabold text-brand-navy">{doc.title}</h1>
        <p className="mt-2 text-sm text-brand-navy/60">
          {m.legal.updated}: {updated}
        </p>
        <div className="mt-8 space-y-7 text-brand-navy/85">
          {doc.sections.map((section, i) => (
            <section key={i}>
              {section.heading ? <h2 className="text-lg font-extrabold text-brand-navy">{section.heading}</h2> : null}
              {section.paragraphs?.map((p, j) => (
                <p key={j} className="mt-2 leading-relaxed">
                  {withLinks(p, locale)}
                </p>
              ))}
              {section.list ? (
                <ul className="mt-2 list-disc space-y-1 pl-6 leading-relaxed">
                  {section.list.map((item, j) => (
                    <li key={j}>{withLinks(item, locale)}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
