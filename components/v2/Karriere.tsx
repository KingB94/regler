"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check, Phone } from "lucide-react";
import { business, jobs } from "@/data/business";

gsap.registerPlugin(ScrollTrigger);

const applyHref = (title?: string) =>
  `mailto:${business.email}?subject=${encodeURIComponent(
    `Bewerbung${title ? `: ${title}` : ""}`,
  )}`;

// Auf der Startseite ein Teaser, der auf /karriere verlinkt. Mit
// asPage die vollständige Stellenanzeige (Ziel der Instagram-Werbung).
export default function Karriere({ asPage = false }: { asPage?: boolean }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".job-reveal", {
        scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
      });
      gsap.from(".job-photo", {
        scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.inOut",
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="karriere"
      ref={root}
      className={`relative overflow-hidden bg-v2-surface ${
        asPage
          ? "pb-24 pt-36 sm:pb-32 sm:pt-44"
          : "border-t border-v2-line/60 py-24 sm:py-32"
      }`}
    >
      <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-v2-ember/10 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Text */}
          <div className="lg:col-span-6">
            <p className="job-reveal flex items-center gap-2.5 font-mono text-[0.66rem] uppercase tracking-[0.24em] text-v2-ember">
              <span className="v2-ring-pulse h-1.5 w-1.5 rounded-full bg-v2-ember" />
              {asPage ? "Stellenanzeige · Hettenshausen" : "Karriere bei Regler"}
            </p>
            {asPage ? (
              <h1 className="job-reveal mt-5 font-v2-display text-4xl font-extrabold leading-[1.02] tracking-tighter text-v2-text sm:text-6xl">
                Wir suchen Verstärkung.
                <span className="mt-1 block font-v2-serif text-[2.6rem] font-normal italic tracking-tight text-v2-ember sm:text-[4.2rem]">
                  Zwei Stellen, ein Team.
                </span>
              </h1>
            ) : (
              <h2 className="job-reveal mt-5 font-v2-display text-4xl font-extrabold leading-[1.02] tracking-tighter text-v2-text sm:text-6xl">
                Wir suchen dich.
                <span className="mt-1 block font-v2-serif text-[2.6rem] font-normal italic tracking-tight text-v2-ember sm:text-[4.2rem]">
                  Komm ins Team Regler.
                </span>
              </h2>
            )}
            <p className="job-reveal mt-7 max-w-lg text-[0.98rem] leading-relaxed text-v2-muted sm:text-lg">
              {jobs.intro}
            </p>
            {asPage && (
              <blockquote className="job-reveal mt-8 max-w-lg border-l-2 border-v2-ember/70 pl-5 font-v2-serif text-xl italic leading-snug text-v2-text/90 sm:text-2xl">
                „{jobs.quote}“
              </blockquote>
            )}

            {asPage && (
              <ol className="mt-12 space-y-4">
                {jobs.positions.map((p) => (
                  <li
                    key={p.slug}
                    id={p.slug}
                    className="job-reveal scroll-mt-28 rounded-2xl border border-v2-line/70 bg-v2-deep/40 p-6 sm:p-7"
                  >
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-v2-ember/80">
                      {p.label}
                    </p>
                    <h2 className="mt-2 font-v2-display text-2xl font-bold leading-tight tracking-tight text-v2-text sm:text-[1.7rem]">
                      {p.title}{" "}
                      <span className="font-v2-serif font-normal italic text-v2-ember">
                        {p.suffix}
                      </span>
                    </h2>
                    <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-v2-muted">
                      {p.note}
                    </p>
                    <a
                      href={applyHref(p.title)}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-v2-ember transition-colors hover:text-v2-text"
                    >
                      Auf diese Stelle bewerben
                      <ArrowUpRight size={15} strokeWidth={2.5} />
                    </a>
                  </li>
                ))}
              </ol>
            )}

            {!asPage && (
              <ul className="mt-10 border-t border-v2-line/70">
                {jobs.positions.map((p) => (
                  <li key={p.title} className="job-reveal border-b border-v2-line/70">
                    <Link href={`/karriere#${p.slug}`} className="group flex items-center gap-4 py-5">
                      <span className="min-w-0 flex-1">
                        <span className="block font-mono text-[0.6rem] uppercase tracking-[0.18em] text-v2-ember/80">
                          {p.label}
                        </span>
                        <span className="mt-1.5 block font-v2-display text-lg font-bold leading-snug tracking-tight text-v2-text transition-colors group-hover:text-v2-ember sm:text-xl">
                          {p.title} {p.suffix}
                        </span>
                      </span>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-v2-line text-v2-text/70 transition-all group-hover:border-v2-ember group-hover:bg-v2-ember group-hover:text-v2-deep">
                        <ArrowUpRight size={16} strokeWidth={2.4} />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            {asPage && (
              <p className="job-reveal mt-12 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-v2-muted">
                Für beide Stellen
              </p>
            )}
            <ul className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${asPage ? "mt-5" : "mt-8"}`}>
              {jobs.perks.map((perk) => (
                <li key={perk.title} className="job-reveal flex items-start gap-2.5">
                  <Check
                    size={14}
                    strokeWidth={3}
                    className="mt-1 shrink-0 text-v2-ember"
                  />
                  <span className="text-[0.92rem] leading-snug">
                    <span className="block font-semibold text-v2-text">
                      {perk.title}
                    </span>
                    <span className="block text-v2-muted">{perk.detail}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="job-reveal mt-10 flex flex-wrap items-center gap-3">
              <a
                href={applyHref()}
                className="v2-btn inline-flex items-center gap-2 rounded-full bg-v2-ember px-6 py-3.5 text-sm font-semibold text-v2-deep shadow-xl shadow-v2-ember/20"
              >
                {jobs.cta}
                <ArrowUpRight size={16} strokeWidth={2.6} />
              </a>
              <a
                href={business.phoneHref}
                className="v2-btn inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-v2-text"
              >
                <Phone size={15} strokeWidth={2.3} />
                Lieber kurz anrufen
              </a>
            </div>
            {!asPage && (
              <Link
                href="/karriere"
                className="job-reveal mt-5 inline-flex items-center gap-1.5 text-[0.85rem] font-medium text-v2-muted transition-colors hover:text-v2-ember"
              >
                Zur Stellenanzeige
                <ArrowUpRight size={14} strokeWidth={2.4} />
              </Link>
            )}
          </div>

          {/* Fotos */}
          <div className="relative lg:col-span-6">
            <div className="job-photo relative aspect-[4/5] overflow-hidden rounded-3xl border border-v2-line/70 sm:ml-16">
              <Image
                src="/images/team-monteur.jpg"
                alt="Monteur im REGLER-Poloshirt lacht bei der Arbeit an einer Anlage unter Rohrleitungen"
                fill
                sizes="(max-width: 1024px) 90vw, 520px"
                className="object-cover object-[45%_30%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-v2-deep/60 via-transparent to-transparent" />
            </div>
            <div className="job-photo relative -mt-24 mr-10 aspect-[4/3] overflow-hidden rounded-2xl border-4 border-v2-surface shadow-2xl sm:-mt-32 sm:mr-0 sm:w-[62%]">
              <Image
                src="/images/team-messe.jpg"
                alt="Drei Mitarbeitende von REGLER in hellblauen Poloshirts auf einer Kältetechnik-Fachmesse"
                fill
                sizes="(max-width: 1024px) 80vw, 340px"
                className="object-cover"
              />
            </div>
            <p className="mt-4 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-v2-muted/70 sm:ml-[64%] sm:-mt-14">
              Team Regler auf der Fachmesse
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
