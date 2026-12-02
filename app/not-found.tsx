import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { business } from "@/data/business";

export default function NotFound() {
  return (
    <div className="v2-root relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div className="v2-noise" aria-hidden />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-v2-ice/10 blur-[120px]" />

      <div className="relative">
        <p className="font-mono text-[0.66rem] uppercase tracking-[0.26em] text-v2-ember">
          Fehler 404
        </p>
        <h1 className="mt-6 font-v2-display text-4xl font-extrabold leading-[1] tracking-tighter text-v2-text sm:text-6xl">
          Hier ist es kalt.
          <span className="mt-1 block font-v2-serif text-[2.8rem] font-normal italic tracking-tight text-v2-ice sm:text-[4.4rem]">
            Und leer.
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-[0.98rem] leading-relaxed text-v2-muted">
          Die gesuchte Seite gibt es nicht (mehr). Zurück zur Startseite von{" "}
          {business.name} oder rufen Sie uns direkt an.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="v2-btn inline-flex items-center gap-2 rounded-full bg-v2-ice px-6 py-3.5 text-sm font-semibold text-v2-deep shadow-xl shadow-v2-ice/25"
          >
            Zur Startseite
            <ArrowUpRight size={16} strokeWidth={2.6} />
          </Link>
          <a
            href={business.phoneHref}
            className="v2-btn inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-v2-text"
          >
            <Phone size={15} strokeWidth={2.3} />
            {business.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}
