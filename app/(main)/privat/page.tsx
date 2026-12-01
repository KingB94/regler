import type { Metadata } from "next";
import PageHero from "@/components/v2/PageHero";
import PrivatLeistungen from "@/components/v2/PrivatLeistungen";
import Protocol from "@/components/v2/Protocol";
import Contact from "@/components/v2/Contact";
import { business, privatServices } from "@/data/business";

export const metadata: Metadata = {
  title: "Für Privatkunden",
  description: `Klimaanlage (Single- und Multi-Split), Wärmepumpe, Kühlraum und Wartung für Ihr Zuhause. ${business.name} aus ${business.address.city} bei Pfaffenhofen: erst vor Ort anschauen, dann ein Angebot.`,
  alternates: { canonical: "/privat" },
};

export default function PrivatPage() {
  return (
    <>
      <PageHero
        eyebrow="Privatkunden · Pfaffenhofen und Umgebung"
        title="Für Ihr Zuhause."
        accent="Ein Ansprechpartner."
        text="Ein Raum, eine Wohnung oder das ganze Haus: Wir kommen vorbei, schauen uns alles in Ruhe an und planen dann genau so viel Technik, wie Sie brauchen."
        img="/images/privat-einsatz-altbau.jpg"
        alt="REGLER-Transporter vor einem älteren Wohnhaus"
        imgPos="object-[50%_70%]"
        chips={privatServices.map((s) => s.eyebrow)}
      />
      <PrivatLeistungen />
      <Protocol />
      <Contact segment="Privat" />
    </>
  );
}
