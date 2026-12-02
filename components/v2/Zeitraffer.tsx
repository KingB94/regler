"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";

// Zeitraffer eines Kranhubs (Video vom Kunden, 9:40 Min. auf 14,5 Sek.,
// stabilisiert). Lädt erst, wenn der Abschnitt ins Bild kommt, und läuft
// nur, solange er sichtbar ist. Bei „Bewegung reduzieren“ startet das
// Video nicht von selbst, sondern per Tipp.
export default function Zeitraffer() {
  const video = useRef<HTMLVideoElement>(null);
  const [reduced, setReduced] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    setReduced(prefersReduced);
    if (prefersReduced) return;

    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 },
    );
    obs.observe(v);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="relative overflow-hidden border-t border-v2-line/60 bg-v2-deep py-24 sm:py-32">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-v2-ice/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-16">
        <div className="lg:col-span-6">
          <p className="font-mono text-[0.66rem] uppercase tracking-[0.24em] text-v2-ice/70">
            Einsatz im Zeitraffer
          </p>
          <h2 className="mt-5 font-v2-display text-3xl font-extrabold leading-[1.05] tracking-tighter text-v2-text sm:text-5xl">
            Fast zehn Minuten Kranhub{" "}
            <span className="font-v2-serif font-normal italic text-v2-ice">
              in 15 Sekunden
            </span>
          </h2>
          <p className="mt-6 max-w-md text-[0.98rem] leading-relaxed text-v2-muted sm:text-lg">
            Verflüssiger per Autokran aufs Dach, mitten in der Innenstadt. Die
            Aufnahme von der Baustelle läuft hier rund 40-mal so schnell.
          </p>
        </div>

        <div className="lg:col-span-6">
          <figure className="relative mx-auto aspect-[9/16] w-full max-w-[340px] overflow-hidden rounded-3xl border border-v2-line/70 shadow-2xl shadow-black/40">
            <video
              ref={video}
              src="/videos/kranhub-zeitraffer.mp4"
              poster="/images/kranhub-zeitraffer-poster.jpg"
              muted
              loop
              playsInline
              preload="none"
              controls={reduced && playing}
              onPlay={() => setPlaying(true)}
              aria-label="Zeitraffer: Ein Autokran hebt Kälte-Außengeräte auf ein Gebäude in der Innenstadt, daneben der REGLER-Transporter"
              className="h-full w-full object-cover"
            />
            {reduced && !playing && (
              <button
                type="button"
                onClick={() => video.current?.play()}
                className="absolute inset-0 flex items-center justify-center bg-v2-deep/30"
                aria-label="Zeitraffer abspielen"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-v2-ice text-v2-deep shadow-xl">
                  <Play size={24} strokeWidth={2.4} className="ml-1" />
                </span>
              </button>
            )}
            <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-v2-deep/90 to-transparent p-4 pt-12 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-white/80">
              Zeitraffer · ca. 40-fach
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
