export type Lang = "bs" | "en";

const bs = {
  nav: {
    label: "Glavni meni",
    projects: "Projekti",
    services: "Usluge",
    about: "Ko smo",
    contact: "Kontakt",
    language: "Jezik",
    night: "Noćni",
    day: "Dnevni",
    toNight: "Prebaci na noćni prikaz",
    toDay: "Prebaci na dnevni prikaz",
  },
  hero: {
    title: "Od sistemskog rješenja do aplikacije",
    desc: "NG Consulting iz Travnika projektuje telekomunikacijske mreže i pravi softver za praćenje, planiranje i nadzor TK sistema, IoT sisteme,\u00a0\nkontrolu dronova i nastavni proces.",
    ctaPrimary: "Pogledaj projekte",
    ctaSecondary: "Javi se",
  },
  projects: {
    teaching: "Dronovi i nastava",
    business: "Uređaji, proizvodnja i poslovanje",
  },
  services: {
    title: "Šta radimo za klijente",
    items: [
      {
        t: "Telekomunikacije",
        d: "Planiranje radio-mreže (DMR, LoRaWAN, NB-IoT), projektovanje FTTH, VoIP i računarskih mreža. Projektovanje, izvedba i stručni nadzor.",
      },
      {
        t: "Internet stvari",
        d: "Upravljanje senzorima, prenosom podataka i platforma na kojoj se mjerenja prate i alarmi šalju odgovarajućim licima. Prediktivna analiza ponašanja sistema.",
      },
      {
        t: "Dronovi",
        d: "Snimanje i pregled infrastrukture, mapiranje terena i prepoznavanje oštećenja na snimcima. Automatizacija leta.\u00a0",
      },
      {
        t: "Softver i vještačka inteligencija",
        d: "Web i mobilne aplikacije po mjeri, modeli za predviđanje i pretraga vlastitih dokumenata.",
      },
    ],
  },
  about: {
    title: "Ko smo",
    name: "van. prof. dr. Nermin Goran",
    role: "Doktor tehničkih nauka, diplomirani inženjer elektrotehnike. Vanredni profesor na Univerzitetu u Sarajevu i Univerzitetu u Zenici.",
    p1: "U informacijsko-komunikacijskom sektoru radi više od 25 godina. Bavio se razvojem optičkih i bežičnih mreža, planiranjem, nadziranjem i konsaltingom. Nadzirao je preko 50 projekata pristupnih mreža. Trenutno radi na prediktivnim AI modelima, GENAI i upotrebnom algoritama kod planiranja IoT i TK sistema.",
    p2: "U Sarajevu predaje multimedijske komunikaicje i upravljanje kvalitetom komunikacijskih usluga, dok u Zenici algoritme, softversko inženjerstvo, kontrolu kvaliteta softvera, IoT i vještačku inteligenciju. Objavio je više od 40 radova i autor je udžbenika „Kontrola kvaliteta komunikacijskih usluga“ (Sarajevo, 2022).",
  },
  contact: {
    title: "Opišite nam šta vam treba",
    desc: "Prvi razgovor traje do 30 minuta, besplatan je i ne obavezuje vas ni na šta.",
    name: "Ime i prezime",
    email: "Email",
    company: "Firma (nije obavezno)",
    message: "Poruka",
    send: "Pošalji poruku",
    sending: "Slanje...",
    thanks: "Hvala vam!",
    thanksDesc: "Poruka je poslana. Javit ćemo vam se uskoro.",
    newMessage: "Pošalji novu poruku",
    phone: "Telefon",
    location: "Mjesto",
    locationVal: "Travnik, Bosna i Hercegovina",
    errTitle: "Poruka nije poslana",
    errRequired: "Upišite ime, email i poruku.",
    errEmail: "Provjerite email adresu.",
    errGeneric: "Pokušajte ponovo ili nas nazovite.",
  },
  footer: {
    rights: "© 2026 NG Consulting, Travnik",
    maps: "Karte na snimcima",
    top: "Nazad na vrh",
  },
  notFound: {
    title: "Ova stranica ne postoji",
    home: "Idi na početnu",
  },
};

export type Dict = typeof bs;

const en: Dict = {
  nav: {
    label: "Main menu",
    projects: "Projects",
    services: "Services",
    about: "About",
    contact: "Contact",
    language: "Language",
    night: "Dark",
    day: "Light",
    toNight: "Switch to dark mode",
    toDay: "Switch to light mode",
  },
  hero: {
    title: "From system solutions to apps",
    desc: "NG Consulting from Travnik designs telecommunications networks and builds software for tracking, planning and supervising telecommunications systems, IoT systems,\u00a0\ndrone control and teaching.",
    ctaPrimary: "See the projects",
    ctaSecondary: "Get in touch",
  },
  projects: {
    teaching: "Drones and teaching",
    business: "Devices, production and business",
  },
  services: {
    title: "What we do for clients",
    items: [
      {
        t: "Telecommunications",
        d: "Radio network planning (DMR, LoRaWAN, NB-IoT), and design of FTTH, VoIP and computer networks. Design, implementation and expert supervision.",
      },
      {
        t: "Internet of Things",
        d: "Management of sensors and data transmission, with a platform for monitoring measurements and sending alarms to the appropriate people. Predictive analysis of system behavior.",
      },
      {
        t: "Drones",
        d: "Filming and inspecting infrastructure, mapping terrain and identifying damage in imagery. Flight automation.\u00a0",
      },
      {
        t: "Software and artificial intelligence",
        d: "Custom web and mobile apps, prediction models and search over your own documents.",
      },
    ],
  },
  about: {
    title: "About",
    name: "Assoc. Prof. Nermin Goran, PhD",
    role: "Doctor of technical sciences and graduate electrical engineer. Associate professor at the University of Sarajevo and the University of Zenica.",
    p1: "He has worked in the information and communication technology sector for more than 25 years. His work has included the development of fiber-optic and wireless networks, planning, supervision and consulting. He has supervised over 50 access network projects. He is currently working on predictive AI models, generative AI and the use of algorithms in planning IoT and telecommunications systems.",
    p2: "In Sarajevo, he teaches multimedia communications and communication service quality management. In Zenica, he teaches algorithms, software engineering, software quality control, IoT and artificial intelligence. He has published more than 40 papers and is the author of the textbook “Kontrola kvaliteta komunikacijskih usluga” (Communication Service Quality Control, Sarajevo, 2022).",
  },
  contact: {
    title: "Tell us what you need",
    desc: "The first call takes up to 30 minutes. It is free and there is no obligation.",
    name: "Full name",
    email: "Email",
    company: "Company (optional)",
    message: "Message",
    send: "Send message",
    sending: "Sending...",
    thanks: "Thank you!",
    thanksDesc: "Your message has been sent. We will reply soon.",
    newMessage: "Send another message",
    phone: "Phone",
    location: "Location",
    locationVal: "Travnik, Bosnia and Herzegovina",
    errTitle: "Message not sent",
    errRequired: "Enter your name, email and message.",
    errEmail: "Check the email address.",
    errGeneric: "Try again or give us a call.",
  },
  footer: {
    rights: "© 2026 NG Consulting, Travnik",
    maps: "Maps in screenshots",
    top: "Back to top",
  },
  notFound: {
    title: "This page does not exist",
    home: "Go to the home page",
  },
};

export const translations: Record<Lang, Dict> = { bs, en };
