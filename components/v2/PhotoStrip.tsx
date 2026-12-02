import Image from "next/image";
import type { Photo } from "@/data/business";

type Props = {
  eyebrow: string;
  title: string;
  accent: string;
  photos: Photo[];
};

// Erstes Foto groß, die übrigen im Raster daneben.
export default function PhotoStrip({ eyebrow, title, accent, photos }: Props) {
  const [lead, ...rest] = photos;

  return (
    <section className="border-t border-v2-line/60 bg-v2-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <p className="font-mono text-[0.66rem] uppercase tracking-[0.24em] text-v2-ice/70">
          {eyebrow}
        </p>
        <h2 className="mt-5 max-w-3xl font-v2-display text-3xl font-extrabold leading-[1.05] tracking-tighter text-v2-text sm:text-5xl">
          {title}{" "}
          <span className="font-v2-serif font-normal italic text-v2-ice">
            {accent}
          </span>
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          {lead && (
            <figure className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-v2-line/70 sm:col-span-2 lg:row-span-2 lg:aspect-auto">
              <Image
                src={lead.src}
                alt={lead.alt}
                fill
                sizes="(max-width: 1024px) 92vw, 620px"
                className={`object-cover transition-transform duration-[1.2s] group-hover:scale-[1.03] ${lead.pos ?? ""}`}
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-v2-deep/90 to-transparent p-5 pt-16 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-white/80">
                {lead.caption}
              </figcaption>
            </figure>
          )}
          {rest.map((p) => (
            <figure
              key={p.src}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-v2-line/70"
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 300px"
                className={`object-cover transition-transform duration-[1.2s] group-hover:scale-[1.04] ${p.pos ?? ""}`}
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-v2-deep/90 to-transparent p-4 pt-12 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-white/80">
                {p.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
