"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { privatServices, services } from "@/data/business";

gsap.registerPlugin(ScrollTrigger);

const groups = [
  {
    href: "/privat",
    eyebrow: "Privatkunden",
    title: "Für Ihr Zuhause",
    text: "Ein Raum, eine Wohnung oder das ganze Haus.",
    items: privatServices.map((s) => s.eyebrow),
    img: "/images/privat-klimaanlage-wohnraum.jpg",
    alt: "Klima-Innengerät über einem Fenster in einem Wohnraum",
    pos: "object-[70%_60%]",
    cta: "Mehr für Privatkunden",
  },
  {
    href: "/gewerbe",
    eyebrow: "Gewerbe & Industrie",
    title: "Für Ihren Betrieb",
    text: "Vom Café über die Metzgerei bis zur Hochschule.",
    items: services.map((s) => s.title),
    img: "/images/gewerbe-kranhub.jpg",
    alt: "Autokran hebt Verflüssiger auf ein Gebäude, davor der REGLER-Transporter",
    pos: "object-[50%_45%]",
    cta: "Mehr für Gewerbekunden",
  },
];

export default function Zielgruppen() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".group-card", {
        scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
        y: 48,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="leistungen"
      ref={root}
      className="relative border-t border-v2-line/60 bg-v2-deep py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.24em] text-v2-ice/70">
              Leistungen
            </p>
            <h2 className="mt-5 font-v2-display text-3xl font-extrabold leading-[1.05] tracking-tighter text-v2-text sm:text-5xl lg:text-6xl">
              Zuhause oder{" "}
              <span className="font-v2-serif font-normal italic text-v2-ice">
                im Betrieb?
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-[0.92rem] leading-relaxed text-v2-muted">
            Wer zuhause eine Klimaanlage möchte, braucht andere Antworten als
            ein Betrieb mit Kühlräumen. Wählen Sie, was zu Ihnen passt.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {groups.map((g) => (
            <Link
              key={g.href}
              href={g.href}
              className="group-card group flex flex-col overflow-hidden rounded-3xl border border-v2-line/70 bg-v2-surface transition-colors duration-500 hover:border-v2-ice/40"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={g.img}
                  alt={g.alt}
                  fill
                  sizes="(max-width: 1024px) 95vw, 600px"
                  className={`object-cover brightness-[0.85] transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] ${g.pos}`}
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-v2-surface to-transparent" />
              </div>

              <div className="relative -mt-6 flex flex-1 flex-col p-7 sm:p-10 sm:pt-6">
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-v2-ice/80">
                  {g.eyebrow}
                </p>
                <h3 className="mt-3 font-v2-display text-3xl font-extrabold tracking-tighter text-v2-text sm:text-5xl">
                  {g.title}
                </h3>
                <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-v2-muted">
                  {g.text}
                </p>

                <ul className="mt-7 flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-v2-line bg-white/4 px-3.5 py-1.5 text-[0.78rem] font-medium text-v2-text/80"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-semibold text-v2-ice">
                  {g.cta}
                  <ArrowUpRight
                    size={16}
                    strokeWidth={2.6}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
