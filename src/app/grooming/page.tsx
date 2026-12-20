import { CalendarClock, Camera, Mail, MessageCircle, Phone, Scissors } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { fmt } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { BUSINESS } from "@/lib/business";
import { GROOMING_BEFORE_AFTER, GROOMING_ROOM_PHOTOS } from "@/lib/grooming";

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  return { title: m.grooming.metaTitle, description: m.grooming.intro };
}

function PhotoSoon({ label, tall }: { label: string; tall?: boolean }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-brand-blue/25 bg-white/60 text-sm font-bold text-brand-navy/50 ${
        tall ? "aspect-[3/4]" : "aspect-[4/3]"
      }`}
    >
      <Camera className="h-8 w-8" />
      {label}
    </div>
  );
}

export default async function GroomingPage() {
  const { m } = await getI18n();
  const g = m.grooming;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      {/* Contact first: online booking is not available yet. */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-blue to-brand-navy p-6 text-white shadow-lg sm:p-10">
        <Scissors aria-hidden className="absolute -right-6 -bottom-6 h-44 w-44 -rotate-12 text-white/10" />
        <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-extrabold tracking-wide uppercase">
          <CalendarClock className="h-4 w-4" />
          {g.bookingSoon}
        </span>
        <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">{g.title}</h1>
        <p className="mt-3 max-w-2xl text-white/85">{g.intro}</p>

        <div className="relative mt-7 rounded-2xl bg-white p-5 text-brand-navy sm:p-6">
          <h2 className="text-xl font-extrabold">{g.contactTitle}</h2>
          <p className="mt-1 text-brand-navy/70">{g.contactText}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-5 py-3 text-sm font-extrabold text-white shadow transition hover:bg-brand-orange-hover"
            >
              <Phone className="h-4 w-4" />
              {fmt(g.call, { phone: BUSINESS.phone })}
            </a>
            <a
              href={`mailto:${BUSINESS.email}?subject=Grooming`}
              className="inline-flex items-center gap-2 rounded-full bg-brand-sky px-5 py-3 text-sm font-extrabold text-brand-navy transition hover:bg-brand-sky-wave"
            >
              <Mail className="h-4 w-4" />
              {g.email}
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-brand-sky px-5 py-3 text-sm font-extrabold text-brand-navy transition hover:bg-brand-sky-wave"
            >
              <MessageCircle className="h-4 w-4" />
              {g.message}
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold tracking-wide text-brand-blue uppercase">{g.roomTitle}</h2>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GROOMING_ROOM_PHOTOS.length > 0
            ? GROOMING_ROOM_PHOTOS.map((photo) => (
                <Image
                  key={photo.src}
                  src={photo.src}
                  alt={g.roomTitle}
                  width={photo.width}
                  height={photo.height}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="aspect-[4/3] w-full rounded-2xl object-cover shadow-sm"
                />
              ))
            : [0, 1, 2].map((i) => <PhotoSoon key={i} label={g.photosSoon} />)}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold tracking-wide text-brand-blue uppercase">{g.beforeAfterTitle}</h2>
        <div className="mt-5 grid gap-6 md:grid-cols-2">
          {GROOMING_BEFORE_AFTER.length > 0
            ? GROOMING_BEFORE_AFTER.map((pair) => (
                <div key={pair.before.src} className="grid grid-cols-2 gap-3 rounded-3xl bg-white p-3 shadow-sm">
                  {(
                    [
                      [pair.before, g.before],
                      [pair.after, g.after],
                    ] as const
                  ).map(([photo, label]) => (
                    <figure key={label} className="relative">
                      <Image
                        src={photo.src}
                        alt={label}
                        width={photo.width}
                        height={photo.height}
                        sizes="(max-width: 768px) 50vw, 25vw"
                        className="aspect-[3/4] w-full rounded-2xl object-cover"
                      />
                      <figcaption className="absolute top-2 left-2 rounded-full bg-white/90 px-3 py-1 text-xs font-extrabold text-brand-navy uppercase">
                        {label}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              ))
            : [0, 1].map((i) => (
                <div key={i} className="grid grid-cols-2 gap-3 rounded-3xl bg-white/40 p-3">
                  <PhotoSoon label={`${g.before} · ${g.photosSoon}`} tall />
                  <PhotoSoon label={`${g.after} · ${g.photosSoon}`} tall />
                </div>
              ))}
        </div>
      </section>
    </div>
  );
}
