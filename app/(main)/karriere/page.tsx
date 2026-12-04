import type { Metadata } from "next";
import Karriere from "@/components/v2/Karriere";
import { business, jobs, siteUrl } from "@/data/business";

const base = siteUrl;

export const metadata: Metadata = {
  title: "Stellenanzeigen: Meister und Geselle Kältetechnik",
  description: `${business.name} sucht: ${jobs.positions
    .map((p) => p.seoTitle)
    .join(" und ")}. ${jobs.perks.map((p) => `${p.title} ${p.detail}`).join(", ")}.`,
  alternates: { canonical: "/karriere" },
};

// Google-Stellenmarkup. Nur Angaben aus der Anzeige des Kunden:
// kein employmentType und kein Gehalt, solange diese nicht feststehen.
const jobPostingLd = jobs.positions.map((p) => ({
  "@context": "https://schema.org",
  "@type": "JobPosting",
  title: p.seoTitle,
  description: [
    `<p>${jobs.intro}</p>`,
    `<p>${p.note}</p>`,
    "<ul>",
    ...jobs.perks.map((perk) => `<li>${perk.title} ${perk.detail}</li>`),
    "</ul>",
    `<p>${jobs.cta} Per E-Mail an ${business.email} oder telefonisch unter ${business.phoneDisplay}.</p>`,
  ].join(""),
  datePosted: jobs.datePosted,
  directApply: false,
  url: `${base}/karriere#${p.slug}`,
  hiringOrganization: {
    "@type": "Organization",
    name: `${business.name} ${business.legalSuffix}`,
    sameAs: base,
    logo: `${base}/images/regler-wortmarke.png`,
  },
  jobLocation: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      postalCode: business.address.zip,
      addressLocality: business.address.city,
      addressRegion: "Bayern",
      addressCountry: "DE",
    },
  },
}));

export default function KarrierePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingLd) }}
      />
      <Karriere asPage />
    </>
  );
}
