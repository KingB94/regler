"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { gsap } from "gsap";
import { business } from "@/data/business";

// Drei Welten, drei Bildbahnen: Kälte, Klima, Wärmepumpen.
const worlds = [
  {
    n: "01",
    name: "Kälte",
    src: "/images/gewerbe-kuehltheke.jpg",
    pos: "object-[22%_50%]",
  },
  {
    n: "02",
    name: "Klima",
    src: "/images/privat-klimaanlage-wohnraum.jpg",
    pos: "object-[74%_50%]",
  },
  {
    n: "03",
    name: "Wärmepumpen",
    src: "/images/privat-aussengeraet-neubau.jpg",
    pos: "object-[72%_50%]",
  },
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".hero-panel", {
        clipPath: "inset(100% 0% 0% 0%)",
        duration: 1.3,
        stagger: 0.14,
        ease: "power3.inOut",
      });
      gsap.from(".hero-line-1", {
        y: 44,
        opacity: 0,
        duration: 1,
        delay: 0.55,
        ease: "power3.out",
      });
      gsap.from(".hero-line-2", {
        y: 60,
        opacity: 0,
        duration: 1.2,
        delay: 0.75,
        ease: "power3.out",
      });
      gsap.from(".hero-fade", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        delay: 1,
        stagger: 0.1,
        ease: "power3.out",
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="start"
      ref={root}
      className="relative flex min-h-[100dvh] flex-col justify-end overflow-hidden"
    >
      {/* Drei Bildbahnen */}
      <div className="absolute inset-0 grid grid-cols-3 gap-px bg-v2-line/40">
        {worlds.map((w, i) => (
          <div key={w.name} className="hero-panel relative overflow-hidden">
            <Image
              src={w.src}
              alt=""
              fill
              priority={i === 0}
              sizes="34vw"
              className={`object-cover brightness-[0.62] saturate-[0.85] ${w.pos}`}
            />
            <div className="absolute inset-x-0 top-24 z-10 px-2 sm:top-28 sm:px-6 lg:px-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-v2-deep/55 px-2.5 py-1 backdrop-blur-md sm:px-3.5 sm:py-1.5">
                <span className="hidden font-mono text-[0.6rem] tabular-nums text-v2-ice sm:inline">
                  {w.n}
                </span>
                <span className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-white sm:text-[0.66rem] sm:tracking-[0.22em]">
                  {w.name}
                </span>
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-v2-deep/85 via-v2-deep/35 to-v2-deep/10" />
      <div className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-v2-deep via-v2-deep/80 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-v2-deep/80 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-48 sm:px-10 lg:px-16 lg:pb-24">
        <p className="hero-fade mb-7 font-mono text-[0.66rem] uppercase tracking-[0.26em] text-v2-ice/80">
          Kältemeisterfachbetrieb · {business.address.city} bei Pfaffenhofen
        </p>

        <h1 className="font-v2-display text-[3.4rem] font-extrabold leading-[0.92] tracking-tighter text-white sm:text-8xl lg:text-[7.4rem]">
          <span className="hero-line-1 block">Drei Welten.</span>
          <span className="hero-line-2 mt-1 block font-v2-serif text-[3.7rem] font-normal italic tracking-tight text-v2-ice sm:mt-2 sm:text-[6.4rem] lg:text-[8.2rem]">
            Ein Regler.
          </span>
        </h1>

        <p className="hero-fade mt-8 max-w-xl text-[0.98rem] leading-relaxed text-white/75 sm:text-lg">
          Kälte, Klima und Wärmepumpen aus einer Hand. Für Ihr Zuhause genauso
          wie für Ihren Betrieb, und immer erst nach einem Termin bei Ihnen vor
          Ort.
        </p>

        <div className="hero-fade mt-10 flex flex-wrap items-center gap-3">
          <Link
            href="/privat"
            className="v2-btn inline-flex items-center gap-2 rounded-full bg-v2-ice px-6 py-3.5 text-sm font-semibold text-v2-deep shadow-xl shadow-v2-ice/25"
          >
            Für Ihr Zuhause
            <ArrowUpRight size={16} strokeWidth={2.6} />
          </Link>
          <Link
            href="/gewerbe"
            className="v2-btn inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xl"
          >
            Für Ihren Betrieb
            <ArrowUpRight size={16} strokeWidth={2.6} />
          </Link>
          <a
            href={business.phoneHref}
            className="inline-flex items-center gap-2 px-3 py-3.5 text-sm font-semibold text-white/80 transition-colors hover:text-v2-ice"
          >
            <Phone size={15} strokeWidth={2.3} />
            {business.phoneDisplay}
          </a>
        </div>

        <div className="hero-fade mt-14 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-white/10 pt-7">
          <div className="flex items-center gap-2.5">
            <span className="v2-ring-pulse h-1.5 w-1.5 rounded-full bg-v2-ice" />
            <span className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-white/60">
              2. Platz Deutscher Kältepreis 2016
            </span>
          </div>
          <a
            href="#karriere"
            className="group flex items-center gap-2.5 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-v2-ember transition-colors hover:text-white"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-v2-ember" />
            Wir suchen Verstärkung
            <ArrowUpRight
              size={13}
              strokeWidth={2.4}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
