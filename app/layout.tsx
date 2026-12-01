import type { Metadata } from "next";
import "./globals.css";
import { business, award } from "@/data/business";
import VersionSwitcher from "@/components/VersionSwitcher";
import SmoothAnchors from "@/components/SmoothAnchors";

export const metadata: Metadata = {
  metadataBase: new URL("https://regler-kaeltetechnik.vercel.app"),
  title: {
    default: `${business.name} – ${business.claim} | Kälte, Klima, Wärmepumpen`,
    template: `%s – ${business.name}`,
  },
  description:
    "Drei Welten, ein Regler: Kälte, Klima und Wärmepumpen für Privatkunden und Gewerbe aus Hettenshausen bei Pfaffenhofen. Immer erst vor Ort anschauen, dann ein Angebot. Ausgezeichnet mit dem Deutschen Kältepreis 2016.",
  keywords: [
    "Kältetechnik Hettenshausen",
    "Klimaanlage Pfaffenhofen",
    "Wärmepumpe Pfaffenhofen",
    "Kühlzelle Kühlraum",
    "Ausbildung Mechatroniker Kältetechnik",
    "Klimatechnik Pfaffenhofen",
    "Wärmepumpen Bayern",
    "Kälteanlagen Gewerbe",
    "Kältetechnik Ingolstadt",
    "REGLER Kälte Klima",
  ],
  openGraph: {
    title: `${business.name} – ${business.legalSuffix}`,
    description:
      "Drei Welten, ein Regler: Kälte, Klima und Wärmepumpen für Privat und Gewerbe. Ausgezeichnet mit dem Deutschen Kältepreis 2016.",
    url: "https://regler-kaeltetechnik.vercel.app",
    siteName: business.name,
    locale: "de_DE",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    name: `${business.name} ${business.legalSuffix}`,
    image: "https://regler-kaeltetechnik.vercel.app/images/gewerbe-kranhub.jpg",
    logo: "https://regler-kaeltetechnik.vercel.app/images/regler-wortmarke.png",
    slogan: business.claim,
    telephone: business.phoneDisplay,
    email: business.email,
    founder: { "@type": "Person", name: business.owner, jobTitle: business.ownerRole },
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      postalCode: business.address.zip,
      addressLocality: business.address.city,
      addressCountry: "DE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.geo.lat,
      longitude: business.geo.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    award: award.title,
  };

  return (
    <html lang="de" className="h-full">
      <body className="min-h-full">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <VersionSwitcher />
        <SmoothAnchors />
      </body>
    </html>
  );
}
