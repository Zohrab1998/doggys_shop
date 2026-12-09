import { Mail, MapPin, Phone } from "lucide-react";
import { getI18n } from "@/i18n/server";
import { BUSINESS } from "@/lib/business";
import ContactForm from "./contact-form";

export const metadata = { title: "Contact Us — Doggy's Shop" };

export default async function ContactPage() {
  const { locale, m } = await getI18n();
  return (
    <div className="mx-auto grid max-w-5xl gap-8 px-6 py-16 md:grid-cols-[1fr_1.2fr]">
      <div>
        <h1 className="text-3xl font-extrabold text-brand-navy">{m.contact.title}</h1>
        <p className="mt-3 text-brand-navy/70">{m.contact.intro}</p>
        <ul className="mt-6 space-y-3 text-brand-navy">
          <li>
            <a href={BUSINESS.phoneHref} className="flex items-center gap-3 font-bold hover:text-brand-orange">
              <Phone className="h-5 w-5 text-brand-orange" /> {BUSINESS.phone}
            </a>
          </li>
          <li>
            <a href={`mailto:${BUSINESS.email}`} className="flex items-center gap-3 font-bold hover:text-brand-orange">
              <Mail className="h-5 w-5 text-brand-orange" /> {BUSINESS.email}
            </a>
          </li>
          <li className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" /> {BUSINESS.address[locale]}
          </li>
        </ul>
        <div className="mt-6 rounded-2xl bg-white/70 p-4 text-sm text-brand-navy/80">
          <p className="font-bold text-brand-navy">{m.contact.details}</p>
          <p className="mt-1">{BUSINESS.legalName[locale]}</p>
          <p>ՀՎՀՀ / TIN: {BUSINESS.tin}</p>
        </div>
      </div>
      <div>
        <ContactForm />
      </div>
    </div>
  );
}
