import type { LucideIcon } from "lucide-react";
import { BookOpen, Factory, Gamepad2, ListChecks, Radio, ReceiptText, ScanLine } from "lucide-react";
import type { Lang } from "@/i18n/translations";
import rapidtrack from "@/assets/screens/rapidtrack.webp";
import rapidrf from "@/assets/screens/rapidrf.webp";
import rapidgeo from "@/assets/screens/rapidgeo.webp";
import fpv from "@/assets/screens/fpv-konfigurator.webp";

type Text = Record<Lang, string>;

export type FeaturedLink = {
  /** Prefiks ispred adrese, npr. "Probaj demo" */
  label: Text;
  /** Adresa bez https://. Bez nje link vodi na kontakt formu. */
  host?: string;
};

export type FeaturedProject = {
  name: string;
  image: string;
  imageAlt: Text;
  desc: Text;
  links: FeaturedLink[];
  /** RapidTrack je jedini projekat sa zelenom bojom */
  green?: boolean;
};

export type ListedProject = {
  name: string;
  nameEn?: string;
  icon: LucideIcon;
  desc: Text;
  host: string;
};

export const featured: FeaturedProject[] = [
  {
    name: "RapidTrack",
    image: rapidtrack,
    imageAlt: {
      bs: "RapidTrack na telefonu: položaj, baterija i putanja praćenog psa na karti",
      en: "RapidTrack on a phone: position, battery and route of a tracked dog on a map",
    },
    desc: {
      bs: "Praćenje životinja preko GPS ogrlica za općine, lovačka društva i vlasnike.",
      en: "Animal tracking with GPS collars for municipalities, hunting clubs and pet owners.",
    },
    links: [
      { label: { bs: "Probaj demo", en: "Try the demo" }, host: "rt.gnnvision.com" },
      { label: { bs: "Prijava", en: "Sign in" }, host: "track.gnnvision.com" },
    ],
    green: true,
  },
  {
    name: "RapidRF",
    image: rapidrf,
    imageAlt: {
      bs: "RapidRF na telefonu: radio-veza između dvije tačke na karti",
      en: "RapidRF on a phone: a radio link between two points on a map",
    },
    desc: {
      bs: "Planiranje radio-mreža: PTP veze, planiranje DMR-a, LoRaWAN i celularnih mreža. NMS sistemi.",
      en: "Radio network planning: PTP links, DMR, LoRaWAN and cellular network planning. NMS systems.",
    },
    links: [{ label: { bs: "Pristup na upit", en: "Access on request" } }],
  },
  {
    name: "RapidGeo",
    image: rapidgeo,
    imageAlt: {
      bs: "RapidGeo na telefonu: početni ekran s natpisom Pretvorite snimke drona u odluke",
      en: "RapidGeo on a phone: the start screen with the heading Turn drone footage into decisions",
    },
    desc: {
      bs: "Kompletan centar za kontrolu i nadzor sistema za dojavu. Praćenje misija dronom, odluke i analiza.",
      en: "A complete center for controlling and monitoring alert systems. Drone mission tracking, decisions and analysis.",
    },
    links: [{ label: { bs: "Probaj demo", en: "Try the demo" }, host: "rapidgeo.gnnvision.com" }],
  },
];

export const cnt = {
  name: "CNT DrONE1",
  image: fpv,
  imageAlt: {
    bs: "FPV konfigurator na stranici CNT DrONE1: izbor dijelova i provjera kompatibilnosti",
    en: "The FPV configurator on the CNT DrONE1 site: choosing parts and checking that they fit",
  } as Text,
  desc: {
    bs: "Centar za napredne tehnologije u Travniku: radionice, robotika i konfigurator za sklapanje FPV dronova.",
    en: "Center for advanced technologies in Travnik: workshops, robotics and a configurator for building FPV drones.",
  } as Text,
  host: "cntdrone1.org",
};

export const teaching: ListedProject[] = [
  {
    name: "DrONE1 simulator",
    icon: Gamepad2,
    desc: {
      bs: "Vježbanje letenja kvadkopterom u pregledniku, tastaturom ili džojstikom.",
      en: "Practice flying a quadcopter in the browser, with a keyboard or joystick.",
    },
    host: "drone1.gnnvision.com",
  },
  {
    name: "Nastava",
    nameEn: "Teaching",
    icon: BookOpen,
    desc: {
      bs: "Materijali za studente, predmet po predmet. Ulaz s korisničkim imenom.",
      en: "Course materials for students, subject by subject. Access with a username.",
    },
    host: "nastava.gnnvision.com",
  },
  {
    name: "Kviz platforma",
    nameEn: "Quiz platform",
    icon: ListChecks,
    desc: {
      bs: "Student unese šestocifreni kod i radi test. Radi i bez interneta.",
      en: "Students enter a six-digit code and take a test. It also works offline.",
    },
    host: "kviz.gnnvision.com",
  },
];

export const business: ListedProject[] = [
  {
    name: "Smart3C",
    icon: Radio,
    desc: {
      bs: "IoT platforma: uređaji, mjerenja i alarmi na jednom mjestu.",
      en: "IoT platform: devices, measurements and alarms in one place.",
    },
    host: "iot.gnncompany.org",
  },
  {
    name: "Smart Machine",
    icon: Factory,
    desc: {
      bs: "Održavanje mašina i praćenje potrošnje energije.",
      en: "Machine maintenance and energy monitoring.",
    },
    host: "tamex.gnncompany.org",
  },
  {
    name: "VisionBoard",
    icon: ScanLine,
    desc: {
      bs: "Mjerenje dasaka i razvrstavanje paleta kamerom, na proizvodnoj liniji.",
      en: "Measuring boards and sorting pallets by camera, on the production line.",
    },
    host: "jetson.gnncompany.org",
  },
  {
    name: "Invoicing PRO",
    icon: ReceiptText,
    desc: {
      bs: "Fakture, uplate i knjigovodstvo za firme u BiH.",
      en: "Invoices, payments and bookkeeping for companies in Bosnia and Herzegovina.",
    },
    host: "fin.gnncompany.org",
  },
];
