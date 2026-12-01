"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check } from "lucide-react";
import { privatServices } from "@/data/business";

gsap.registerPlugin(ScrollTrigger);

export default function PrivatLeistungen() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".pl-row").forEach((row) => {
        gsap.from(row.querySelectorAll(".pl-reveal"), {
          scrollTrigger: { trigger: row, start: "top 78%", once: true },
          y: 36,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="leistungen"
      ref={root}
      className="border-t border-v2-line/60 bg-v2-deep py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="max-w-2xl">
          <p className="font-mono text-[0.66rem] uppercase tracking-[0.24em] text-v2-ice/70">
            Für Privatkunden
          </p>
          <h2 className="mt-5 font-v2-display text-3xl font-extrabold leading-[1.05] tracking-tighter text-v2-text sm:text-5xl lg:text-6xl">
            Vier Dinge,{" "}
            <span className="font-v2-serif font-normal italic text-v2-ice">
              die wir zuhause machen
            </span>
          </h2>
        </div>

        <div className="mt-16 space-y-20 sm:space-y-28">
          {privatServices.map((s, i) => (
            <article
              key={s.title}
              className="pl-row grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-16"
            >
              <div
                className={`pl-reveal relative aspect-[4/3] overflow-hidden rounded-3xl border border-v2-line/70 lg:col-span-6 ${
                  i % 2 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={s.img}
                  alt={s.alt}
                  fill
                  sizes="(max-width: 1024px) 92vw, 580px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-v2-deep/40 via-transparent to-transparent" />
              </div>

              <div className="lg:col-span-6">
                <div className="pl-reveal flex items-center gap-4">
                  <span className="font-v2-display text-5xl font-extrabold tracking-tighter text-v2-line">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-v2-ice/80">
                    {s.eyebrow}
                  </span>
                </div>
                <h3 className="pl-reveal mt-5 font-v2-display text-2xl font-bold leading-tight tracking-tight text-v2-text sm:text-4xl">
                  {s.title}
                </h3>
                <p className="pl-reveal mt-5 max-w-lg text-[0.95rem] leading-relaxed text-v2-muted sm:text-base">
                  {s.description}
                </p>
                <ul className="pl-reveal mt-7 space-y-3 border-t border-v2-line/60 pt-6">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-3">
                      <Check
                        size={14}
                        strokeWidth={3}
                        className="mt-1 shrink-0 text-v2-ice"
                      />
                      <span className="text-[0.92rem] leading-snug text-v2-text/80">
                        {p}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
