import type { Metadata } from "next";
import PageHero from "@/components/v2/PageHero";
import ServicesGrid from "@/components/v2/ServicesGrid";
import PhotoStrip from "@/components/v2/PhotoStrip";
import Zeitraffer from "@/components/v2/Zeitraffer";
import Protocol from "@/components/v2/Protocol";
import TrustSignals from "@/components/v2/TrustSignals";
import Contact from "@/components/v2/Contact";
import { business, gewerbePhotos, services } from "@/data/business";

export const metadata: Metadata = {
  title: "Für Gewerbe & Industrie",
  description: `Kältetechnik, Klimatechnik, Wärmepumpen, Kaltwasser- und Soleanlagen, Wärmerückgewinnung und Wartung für Betriebe. ${business.name} aus ${business.address.city}, ausgezeichnet mit dem Deutschen Kältepreis 2016.`,
  alternates: { canonical: "/gewerbe" },
};

export default function GewerbePage() {
  return (
    <>
      <PageHero
        eyebrow="Gewerbe & Industrie · Oberbayern"
        title="Für Ihren Betrieb."
        accent="Drei Welten, ein Regler."
        text="Kühltheke im Café, Kühlräume in der Metzgerei, Klima in der Hochschule, Prozesskühlung in der Industrie. Wir planen so, dass möglichst wenig Geräte möglichst viel leisten."
        img="/images/gewerbe-kranhub.jpg"
        alt="Autokran hebt Verflüssiger auf ein Gebäude in der Innenstadt, davor der REGLER-Transporter"
        imgPos="object-[50%_55%]"
        chips={services.map((s) => s.title)}
      />
      <ServicesGrid />
      <PhotoStrip
        eyebrow="Aus der Praxis"
        title="Anlagen, die wir"
        accent="gebaut und betreut haben"
        photos={gewerbePhotos}
      />
      <Zeitraffer />
      <Protocol />
      <TrustSignals />
      <Contact segment="Gewerbe" />
    </>
  );
}
