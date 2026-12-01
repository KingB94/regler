import Hero from "@/components/v2/Hero";
import Karriere from "@/components/v2/Karriere";
import Zielgruppen from "@/components/v2/Zielgruppen";
import Features from "@/components/v2/Features";
import Protocol from "@/components/v2/Protocol";
import Pillars from "@/components/v2/Pillars";
import TrustSignals from "@/components/v2/TrustSignals";
import Contact from "@/components/v2/Contact";

// Reihenfolge laut Kundengespräch: Slogan oben, direkt darunter die
// Stellenanzeige, dann die Weiche Privat / Gewerbe.
export default function Home() {
  return (
    <>
      <Hero />
      <Karriere />
      <Zielgruppen />
      <Features />
      <Protocol />
      <Pillars />
      <TrustSignals />
      <Contact />
    </>
  );
}
