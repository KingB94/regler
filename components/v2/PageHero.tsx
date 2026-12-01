"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Phone } from "lucide-react";
import { gsap } from "gsap";
import { business } from "@/data/business";

type Props = {
  eyebrow: string;
  title: string;
  accent: string;
  text: string;
  img: string;
  alt: string;
  imgPos?: string;
  chips: string[];
};

export default function PageHero({
  eyebrow,
  title,
  accent,
  text,
  img,
  alt,
  imgPos = "object-center",
  chips,
}: Props) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".ph-img", { scale: 1.12, duration: 1.8, ease: "power3.out" });
      gsap.from(".ph-fade", {
        y: 32,
        opacity: 0,
        duration: 0.9,
        delay: 0.2,
        stagger: 0.1,
        ease: "power3.out",
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative flex min-h-[88dvh] flex-col justify-end overflow-hidden"
    >
      <Image
        src={img}
        alt={alt}
        fill
        priority
        sizes="100vw"
        className={`ph-img object-cover brightness-[0.58] ${imgPos}`}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-v2-deep/85 via-v2-deep/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-t from-v2-deep via-v2-deep/75 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-v2-deep/80 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-40 sm:px-10 lg:px-16">
        <p className="ph-fade font-mono text-[0.66rem] uppercase tracking-[0.26em] text-v2-ice/80">
          {eyebrow}
        </p>
        <h1 className="ph-fade mt-6 max-w-4xl font-v2-display text-[2.8rem] font-extrabold leading-[0.95] tracking-tighter text-white sm:text-7xl lg:text-[5.4rem]">
          {title}
          <span className="mt-1 block font-v2-serif text-[3rem] font-normal italic tracking-tight text-v2-ice sm:text-[4.6rem] lg:text-[5.8rem]">
            {accent}
          </span>
        </h1>
        <p className="ph-fade mt-7 max-w-xl text-[0.98rem] leading-relaxed text-white/75 sm:text-lg">
          {text}
        </p>

        <ul className="ph-fade mt-8 flex flex-wrap gap-2">
          {chips.map((c) => (
            <li
              key={c}
              className="rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 text-[0.78rem] font-medium text-white/85 backdrop-blur-md"
            >
              {c}
            </li>
          ))}
        </ul>

        <div className="ph-fade mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#kontakt"
            className="v2-btn inline-flex items-center gap-2 rounded-full bg-v2-ice px-6 py-3.5 text-sm font-semibold text-v2-deep shadow-xl shadow-v2-ice/25"
          >
            Vor-Ort-Termin anfragen
            <ArrowUpRight size={16} strokeWidth={2.6} />
          </a>
          <a
            href={business.phoneHref}
            className="v2-btn inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xl"
          >
            <Phone size={15} strokeWidth={2.3} />
            {business.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
