// ---------------------------------------------------------------
// Alle Inhalte der Website an einem Ort.
// Ändern Sie Texte, Zahlen und Öffnungszeiten einfach hier —
// der Rest der Seite aktualisiert sich automatisch.
//
// WICHTIG: Bitte prüfen Sie vor dem Live-Schalten insbesondere
// die mit "// TODO" markierten Werte.
// ---------------------------------------------------------------

export const business = {
  name: "REGLER",
  legalSuffix: "Klima & Kältetechnik GmbH & Co. KG",
  // Slogan laut Kundengespräch (Dezember 2026)
  claim: "Drei Welten, ein Regler",
  worlds: ["Kälte", "Klima", "Wärmepumpen"],
  phoneDisplay: "08441 871747",
  phoneHref: "tel:+498441871747",
  // Bestätigt durch das Firmenbanner des Kunden.
  email: "info@regler-kaeltetechnik.de",
  address: {
    street: "Hauptstraße 1",
    zip: "85276",
    city: "Hettenshausen",
    full: "Hauptstraße 1, 85276 Hettenshausen",
  },
  geo: {
    lat: 48.49407,
    lng: 11.5048,
  },
  owner: "Martin Regler",
  ownerRole: "Kälteanlagenbaumeister",
  legalForm: "GmbH & Co. KG",
  registerNote: "Amtsgericht Ingolstadt, HRA 3631",
  // TODO: Bitte tatsächliche Öffnungszeiten bestätigen/anpassen.
  hours: [
    { days: "Montag – Freitag", time: "08:00 – 12:00 Uhr" },
    { days: "Montag – Freitag", time: "13:00 – 18:00 Uhr" },
    { days: "Samstag / Sonntag", time: "geschlossen" },
  ],
  googleMapsUrl:
    "https://www.google.com/maps/place/Regler+Klima+%26+K%C3%A4ltetechnik+GmbH+%26+Co.KG/@48.49407,11.5041563,19z",
} as const;

export const award = {
  title: "2. Platz — Deutscher Kältepreis 2016",
  category:
    "Kategorie „Maßnahmen zur Emissionsminderung durch Teilsanierung von Kälte- oder Klimaanlagen“",
  issuer:
    "Bundesministerium für Umwelt, Naturschutz, Bau und Reaktorsicherheit (BMUB), im Rahmen der Nationalen Klimaschutzinitiative",
  date: "verliehen am 11. April 2016 im Rahmen der Berliner Energietage",
  description:
    "Ausgezeichnet für eine Kälteanlage mit Wärmerückgewinnung und Abwärmespeicherung in einer Metzgerei — realisiert gemeinsam mit Robert Schiessl. Die Lösung machte eine Gasheizung überflüssig und senkte die Emissionen des Betriebs um rund 60 Prozent.",
};

export type Service = {
  title: string;
  description: string;
  icon: "heatpump" | "climate" | "cooling" | "water" | "recovery" | "service";
};

export const services: Service[] = [
  {
    title: "Wärmepumpen",
    description:
      "Planung und Installation hocheffizienter Wärmepumpen für Wohn- und Gewerbeobjekte.",
    icon: "heatpump",
  },
  {
    title: "Klimatechnik",
    description:
      "Klimaanlagen für Handwerk, Gewerbe und Industrie — von der Planung bis zur laufenden Wartung.",
    icon: "climate",
  },
  {
    title: "Kältetechnik",
    description:
      "Gewerbliche und industrielle Kälteanlagen, u. a. für Lebensmittelhandel und Handwerksbetriebe.",
    icon: "cooling",
  },
  {
    title: "Kaltwasser- & Soleanlagen",
    description:
      "Spezialanlagen für industrielle Kühlprozesse und Prozesskühlung nach Maß.",
    icon: "water",
  },
  {
    title: "Wärmerückgewinnung",
    description:
      "Ausgezeichnete Konzepte zur Abwärmenutzung, die fossile Heizsysteme ersetzen können.",
    icon: "recovery",
  },
  {
    title: "Wartung & Kundendienst",
    description:
      "Regelmäßige Wartung, Störungsbehebung und Instandhaltung bestehender Anlagen.",
    icon: "service",
  },
];

export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  span?: "wide" | "tall" | "normal";
};

export const gallery: GalleryItem[] = [
  {
    src: "/images/maschinenraum-1.jpg",
    alt: "Blick in einen Maschinenraum mit mehreren Rohrleitungen und Manometern",
    caption: "Maschinenraum einer betreuten Anlage",
    span: "wide",
  },
  {
    src: "/images/rohrleitungen-ventile.jpg",
    alt: "Nahaufnahme dreier Rohrleitungen mit Manometern und grünen Absperrventilen",
    caption: "Präzise Rohrleitungstechnik im Detail",
    span: "tall",
  },
  {
    src: "/images/kompressoren.jpg",
    alt: "Kompressorenaggregat mit REGLER-Kennzeichnung im Kälteanlagenraum",
    caption: "Kälteanlage mit REGLER-Kennzeichnung",
  },
  {
    src: "/images/maschinenraum-2.jpg",
    alt: "Reihe von Rohrleitungen mit Reglern und Manometern in einem Technikraum",
    caption: "Technikraum einer Kälte- und Klimaanlage",
  },
];

// ---------------------------------------------------------------
// Privat & Gewerbe
//
// Die Website trennt seit Dezember 2026 zwischen Privatkunden und
// Gewerbe. Gewerbe nutzt die sechs Bereiche aus `services` (oben),
// Privat bekommt eine eigene, kürzere Liste mit eigenen Fotos.
// ---------------------------------------------------------------

export type DetailService = {
  title: string;
  eyebrow: string;
  description: string;
  points: string[];
  img: string;
  alt: string;
};

export const privatServices: DetailService[] = [
  {
    eyebrow: "Klimaanlage",
    title: "Kühle Räume, ohne Zugluft und Brummen",
    description:
      "Ob Schlafzimmer unterm Dach oder die ganze Wohnung: Wir schauen uns die Räume an und planen nur so viele Geräte, wie Sie wirklich brauchen.",
    points: [
      "Single-Split: ein Außengerät für einen Raum",
      "Multi-Split: ein Außengerät für mehrere Räume",
      "Montage, Inbetriebnahme und Einweisung",
    ],
    img: "/images/privat-klimaanlage-wohnraum.jpg",
    alt: "Weißes Klima-Innengerät über einem Fenster in einem holzvertäfelten Wohnraum",
  },
  {
    eyebrow: "Wärmepumpe",
    title: "Heizen mit Umweltwärme",
    description:
      "Im Neubau oder als Ersatz für die alte Heizung. Ausgelegt auf Ihr Haus und darauf, was die Anlage später im Betrieb kostet, nicht nur in der Anschaffung.",
    points: [
      "Auslegung nach Besichtigung vor Ort",
      "Neubau und Bestand",
      "Einregelung in den ersten Betriebswochen",
    ],
    img: "/images/privat-aussengeraet-neubau.jpg",
    alt: "Außengerät mit zwei Ventilatoren an der weißen Fassade eines Neubaus",
  },
  {
    eyebrow: "Kühlraum & Kühlzelle",
    title: "Eigene Kühlung für Vorräte, Getränke oder Wild",
    description:
      "Eine Kühlzelle im Keller, in der Garage oder im Nebengebäude. Wir bauen sie nach Maß und stimmen die Kältetechnik auf das ab, was darin gelagert wird.",
    points: ["Kühlzellen nach Maß", "Kühlräume im Bestand nachrüsten"],
    img: "/images/privat-aussengeraet-garten.jpg",
    alt: "Außengerät seitlich an einem Wohnhaus zwischen Hauswand und Hecke",
  },
  {
    eyebrow: "Wartung & Kundendienst",
    title: "Damit die Anlage lange sparsam läuft",
    description:
      "Auch eine kleine Klimaanlage oder Wärmepumpe braucht Pflege. Wir reinigen, prüfen und kommen, wenn etwas nicht stimmt.",
    points: [
      "Regelmäßige Wartung",
      "Kundendienst bei Störungen",
      "Auch für Geräte, die wir nicht selbst eingebaut haben",
    ],
    img: "/images/privat-split-aussengeraet.jpg",
    alt: "Klima-Außengerät an einer Hauswand unter einem Fenster mit grünem Fensterladen",
  },
];

export type Photo = {
  src: string;
  alt: string;
  caption: string;
  // Bildausschnitt, z. B. für Hochformat-Fotos im Querformat-Rahmen
  pos?: string;
};

export const gewerbePhotos: Photo[] = [
  {
    src: "/images/gewerbe-kran-verfluessiger.jpg",
    alt: "Autokran hebt Verflüssiger hoch über die Straße auf ein eingerüstetes Gebäude, davor der REGLER-Transporter",
    caption: "Verflüssiger per Kran aufs Dach",
    pos: "object-[50%_58%]",
  },
  {
    src: "/images/gewerbe-kuehltheke.jpg",
    alt: "Lange gekühlte Verkaufstheke in einem Café",
    caption: "Kühltheke im Café",
  },
  {
    src: "/images/gewerbe-verdichter.jpg",
    alt: "Grüne Hubkolbenverdichter mit Kupferverrohrung in einer Kälteanlage",
    caption: "Verdichter einer Verbundanlage",
  },
  {
    src: "/images/gewerbe-regelung-waermerueckgewinnung.jpg",
    alt: "Bildschirm einer Anlagenregelung mit Speicher, Temperaturen und Enthitzer",
    caption: "Regelung mit Wärmerückgewinnung",
  },
  {
    src: "/images/gewerbe-baustelle-innenstadt.jpg",
    alt: "REGLER-Transporter mit Anhänger und Material vor einer eingerüsteten Baustelle",
    caption: "Anlieferung auf der Baustelle",
  },
];

// ---------------------------------------------------------------
// Vor-Ort-Prinzip (O-Ton aus dem Kundengespräch)
// ---------------------------------------------------------------

export const vorOrt = {
  quote: "Möglichst wenig Geräte, möglichst viel erreichen.",
  principles: [
    "Minimaler Geräteaufwand",
    "Maximale Effizienz",
    "Weniger Investitionskosten",
    "Betriebskosten über den ganzen Lebenszyklus",
    "Anlagenoptimierung im Bestand",
  ],
};

// ---------------------------------------------------------------
// Stellenanzeige
//
// Inhalte aus der Instagram-Anzeige des Kunden (Marketingplan,
// Folie 1, Dezember 2026). Die Anzeige verlinkt auf /karriere.
// Intro und Zitat stammen aus Woche 3 des Marketingplans
// („Unsere Auftragslage ist überirdisch“, „Menschen, auf die man
// sich verlassen kann“).
// Arbeitszeitmodell (Voll-/Teilzeit) und Gehaltsangabe stehen nicht
// in der Anzeige und fehlen deshalb auch im JobPosting-Markup.
// ---------------------------------------------------------------

export const jobs = {
  intro:
    "Unsere Auftragslage ist überirdisch. Deshalb brauchen wir Dich: für Kälte, Klima und Wärme in unserem Familienunternehmen in Hettenshausen bei Pfaffenhofen.",
  quote:
    "Technik braucht Menschen, die sie verstehen, installieren und zum Laufen bringen.",
  datePosted: "2026-12-02",
  positions: [
    {
      title: "Mechatronik-Meister für Kältetechnik",
      suffix: "(Mensch)",
      label: "Hettenshausen · Meister",
    },
  ],
  perks: [
    { title: "Attraktive Vergütung", detail: "auf Industrieniveau" },
    { title: "Eigenverantwortliches Arbeiten", detail: "mit moderner Technik" },
    { title: "Geregelte Arbeitszeiten", detail: "ohne Bereitschaft" },
    { title: "Sicherer Arbeitsplatz", detail: "in einem Familienunternehmen" },
  ],
  cta: "Bewirb Dich jetzt!",
};
